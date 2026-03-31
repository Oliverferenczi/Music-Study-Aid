import { useState, useEffect } from "react";
import { useAppAuth } from "@/contexts/AuthContext";
import { flashcardData, type Deck, type Feature } from "@/data/flashcardData";
import {
  readCustomWLStorage,
  writeCustomWLStorage,
  CUSTOM_WL_EVENT,
} from "./use-custom-wl";
import {
  getComposerContext,
  readComposerContextStorage,
  writeComposerContextStorage,
  COMPOSER_CTX_EVENT,
} from "./use-composer-context";
import { supabase } from "@/lib/supabase";

const EDITS_KEY = "music-flashcards-edits";

type DeckEdits = {
  [deckId: string]: Deck;
};

function isCustomId(id: string) {
  return id.startsWith("custom-wl-");
}

function injectComposerContext(deck: Deck): Deck {
  if (deck.type !== "Set Work") return deck;
  const sharedContext = getComposerContext(deck.composer);
  if (!sharedContext.length) return deck;
  return {
    ...deck,
    elements: deck.elements.map((el) =>
      el.letter === "C" ? { ...el, features: sharedContext } : el,
    ),
  };
}

function saveCustomDeck(deck: Deck) {
  const current = readCustomWLStorage();
  const updated = {
    ...current,
    pieces: current.pieces.map((p) => (p.id === deck.id ? deck : p)),
  };
  writeCustomWLStorage(updated);
}

export function useEditableData() {
  const { isAuthenticated, isLoading: authLoading } = useAppAuth();
  const [edits, setEdits] = useState<DeckEdits>({});
  const [_customDecks, setCustomDecks] = useState<Deck[]>(
    () => readCustomWLStorage().pieces,
  );
  const [_composerCtx, setComposerCtx] = useState(() =>
    readComposerContextStorage(),
  );

  useEffect(() => {
    try {
      const stored = localStorage.getItem(EDITS_KEY);
      if (stored) setEdits(JSON.parse(stored));
    } catch {}
  }, []);

  // Sync with Supabase on auth state change
  useEffect(() => {
    if (authLoading) return;

    if (!isAuthenticated) {
      // Logged out — clear so next user starts clean
      setEdits({});
      try { localStorage.removeItem(EDITS_KEY); } catch {}
      return;
    }

    // Logged in — fetch from Supabase (source of truth)
    (async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return;
        const { data, error } = await supabase
          .from("edits")
          .select("content")
          .eq("user_id", user.id)
          .eq("edit_key", "deck-edits")
          .maybeSingle();
        if (!error && data?.content) {
          const loaded: DeckEdits = JSON.parse(data.content);
          setEdits(loaded);
          try { localStorage.setItem(EDITS_KEY, JSON.stringify(loaded)); } catch {}
        }
      } catch {}
    })();
  }, [isAuthenticated, authLoading]);

  useEffect(() => {
    const handler = () => setCustomDecks(readCustomWLStorage().pieces);
    window.addEventListener(CUSTOM_WL_EVENT, handler);
    return () => window.removeEventListener(CUSTOM_WL_EVENT, handler);
  }, []);

  useEffect(() => {
    const handler = () => setComposerCtx(readComposerContextStorage());
    window.addEventListener(COMPOSER_CTX_EVENT, handler);
    return () => window.removeEventListener(COMPOSER_CTX_EVENT, handler);
  }, []);

  const saveEdits = async (newEdits: DeckEdits) => {
    setEdits(newEdits);
    localStorage.setItem(EDITS_KEY, JSON.stringify(newEdits));
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;
      await supabase.from("edits").upsert(
        {
          user_id: user.id,
          edit_key: "deck-edits",
          content: JSON.stringify(newEdits),
          updated_at: new Date().toISOString(),
        },
        { onConflict: "user_id,edit_key" },
      );
    } catch {}
  };

  const getDeck = (id: string): Deck | undefined => {
    if (isCustomId(id)) {
      return readCustomWLStorage().pieces.find((p) => p.id === id);
    }
    const base = edits[id] ?? flashcardData.find((d) => d.id === id);
    if (!base) return undefined;
    return injectComposerContext(base);
  };

  const getAllDecks = (): Deck[] => {
    const storage = readCustomWLStorage();
    const deletedPieceSet = new Set(storage.deletedPieces ?? []);
    const deletedComposerSet = new Set(storage.deletedComposers ?? []);
    const renamedPieces = storage.renamedPieces ?? {};
    const renamedComposers = storage.renamedComposers ?? {};

    const applyWLOverrides = (d: Deck): Deck => {
      const cKey = `${d.composer}::${d.category}`;
      const newComposer = renamedComposers[cKey];
      const newShortTitle = renamedPieces[d.id];
      if (!newComposer && !newShortTitle) return d;
      const composer = newComposer ?? d.composer;
      const title = newShortTitle
        ? `${composer} – ${newShortTitle}`
        : d.title.startsWith(`${d.composer} – `)
        ? `${composer} – ${d.title.slice(d.composer.length + 3)}`
        : d.title;
      return { ...d, composer, title };
    };

    const baseDecks = flashcardData
      .filter((d) => {
        if (deletedPieceSet.has(d.id)) return false;
        if (d.type === "Wider Listening") {
          const cKey = `${d.composer}::${d.category}`;
          if (deletedComposerSet.has(cKey)) return false;
        }
        return true;
      })
      .map((d) => {
        const withEdits = injectComposerContext(edits[d.id] ?? d);
        return d.type === "Wider Listening" ? applyWLOverrides(withEdits) : withEdits;
      });

    const customDecks = (storage.pieces ?? []).filter(
      (d) => !flashcardData.some((b) => b.id === d.id),
    );

    return [...baseDecks, ...customDecks];
  };

  const updateFeatureText = (
    deckId: string,
    elementLetter: string,
    featureId: string,
    text: string,
    effect?: string,
    widerListening?: string,
  ) => {
    if (isCustomId(deckId)) {
      const base = readCustomWLStorage().pieces.find((p) => p.id === deckId);
      if (!base) return;
      const updated: Deck = {
        ...base,
        elements: base.elements.map((el) => ({
          ...el,
          features: el.features.map((f) =>
            f.id === featureId
              ? {
                  ...f,
                  text,
                  effect,
                  widerListening: widerListening || undefined,
                }
              : f,
          ),
        })),
      };
      saveCustomDeck(updated);
      setCustomDecks(readCustomWLStorage().pieces);
      return;
    }

    if (elementLetter === "C") {
      const deck = edits[deckId] ?? flashcardData.find((d) => d.id === deckId);
      if (!deck) return;
      const ctx = readComposerContextStorage();
      const existing = getComposerContext(deck.composer);
      const updated = existing.map((f) =>
        f.id === featureId
          ? { ...f, text, effect, widerListening: widerListening || undefined }
          : f,
      );
      writeComposerContextStorage({ ...ctx, [deck.composer]: updated });
      setComposerCtx(readComposerContextStorage());
      return;
    }

    const base = edits[deckId] ?? flashcardData.find((d) => d.id === deckId);
    if (!base) return;
    const updated: Deck = {
      ...base,
      elements: base.elements.map((el) => {
        if (el.letter !== elementLetter) return el;
        return {
          ...el,
          features: el.features.map((f) =>
            f.id === featureId
              ? {
                  ...f,
                  text,
                  effect,
                  widerListening: widerListening || undefined,
                }
              : f,
          ),
        };
      }),
    };
    saveEdits({ ...edits, [deckId]: updated });
  };

  const addFeature = (deckId: string, elementLetter: string) => {
    const newId = `custom-${Date.now()}`;

    if (isCustomId(deckId)) {
      const base = readCustomWLStorage().pieces.find((p) => p.id === deckId);
      if (!base) return;
      const updated: Deck = {
        ...base,
        elements: base.elements.map((el) => {
          if (el.letter !== elementLetter) return el;
          return {
            ...el,
            features: [
              ...el.features,
              { id: newId, text: "New feature", effect: "" },
            ],
          };
        }),
      };
      saveCustomDeck(updated);
      setCustomDecks(readCustomWLStorage().pieces);
      return;
    }

    if (elementLetter === "C") {
      const deck = edits[deckId] ?? flashcardData.find((d) => d.id === deckId);
      if (!deck) return;
      const ctx = readComposerContextStorage();
      const existing = getComposerContext(deck.composer);
      const newFeature: Feature = {
        id: `ctx-${newId}`,
        text: "New context note",
        effect: "",
      };
      writeComposerContextStorage({
        ...ctx,
        [deck.composer]: [...existing, newFeature],
      });
      setComposerCtx(readComposerContextStorage());
      return;
    }

    const base = edits[deckId] ?? flashcardData.find((d) => d.id === deckId);
    if (!base) return;
    const updated: Deck = {
      ...base,
      elements: base.elements.map((el) => {
        if (el.letter !== elementLetter) return el;
        return {
          ...el,
          features: [
            ...el.features,
            { id: newId, text: "New feature", effect: "" },
          ],
        };
      }),
    };
    saveEdits({ ...edits, [deckId]: updated });
  };

  const deleteFeature = (
    deckId: string,
    elementLetter: string,
    featureId: string,
  ) => {
    if (isCustomId(deckId)) {
      const base = readCustomWLStorage().pieces.find((p) => p.id === deckId);
      if (!base) return;
      const updated: Deck = {
        ...base,
        elements: base.elements.map((el) => {
          if (el.letter !== elementLetter) return el;
          return {
            ...el,
            features: el.features.filter((f) => f.id !== featureId),
          };
        }),
      };
      saveCustomDeck(updated);
      setCustomDecks(readCustomWLStorage().pieces);
      return;
    }

    if (elementLetter === "C") {
      const deck = edits[deckId] ?? flashcardData.find((d) => d.id === deckId);
      if (!deck) return;
      const ctx = readComposerContextStorage();
      const existing = getComposerContext(deck.composer);
      writeComposerContextStorage({
        ...ctx,
        [deck.composer]: existing.filter((f) => f.id !== featureId),
      });
      setComposerCtx(readComposerContextStorage());
      return;
    }

    const base = edits[deckId] ?? flashcardData.find((d) => d.id === deckId);
    if (!base) return;
    const updated: Deck = {
      ...base,
      elements: base.elements.map((el) => {
        if (el.letter !== elementLetter) return el;
        return {
          ...el,
          features: el.features.filter((f) => f.id !== featureId),
        };
      }),
    };
    saveEdits({ ...edits, [deckId]: updated });
  };

  const resetDeck = (deckId: string) => {
    if (isCustomId(deckId)) return;
    const newEdits = { ...edits };
    delete newEdits[deckId];
    saveEdits(newEdits);
  };

  return {
    getDeck,
    getAllDecks,
    updateFeatureText,
    addFeature,
    deleteFeature,
    resetDeck,
  };
}
