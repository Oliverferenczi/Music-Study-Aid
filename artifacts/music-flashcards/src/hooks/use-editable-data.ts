import { useState, useEffect } from "react";
import { flashcardData, type Deck } from "@/data/flashcardData";
import { readCustomWLStorage, writeCustomWLStorage, CUSTOM_WL_EVENT } from "./use-custom-wl";

const EDITS_KEY = "music-flashcards-edits";

type DeckEdits = {
  [deckId: string]: Deck;
};

function isCustomId(id: string) {
  return id.startsWith("custom-wl-");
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
  const [edits, setEdits] = useState<DeckEdits>({});
  const [customDecks, setCustomDecks] = useState<Deck[]>(
    () => readCustomWLStorage().pieces
  );

  useEffect(() => {
    try {
      const stored = localStorage.getItem(EDITS_KEY);
      if (stored) setEdits(JSON.parse(stored));
    } catch {}
  }, []);

  useEffect(() => {
    const handler = () => setCustomDecks(readCustomWLStorage().pieces);
    window.addEventListener(CUSTOM_WL_EVENT, handler);
    return () => window.removeEventListener(CUSTOM_WL_EVENT, handler);
  }, []);

  const saveEdits = (newEdits: DeckEdits) => {
    setEdits(newEdits);
    localStorage.setItem(EDITS_KEY, JSON.stringify(newEdits));
  };

  const getDeck = (id: string): Deck | undefined => {
    if (isCustomId(id)) {
      return readCustomWLStorage().pieces.find((p) => p.id === id);
    }
    if (edits[id]) return edits[id];
    return flashcardData.find((d) => d.id === id);
  };

  const getAllDecks = (): Deck[] => {
    const custom = readCustomWLStorage().pieces;
    return [
      ...flashcardData.map((d) => edits[d.id] ?? d),
      ...custom.filter((d) => !flashcardData.some((b) => b.id === d.id)),
    ];
  };

  const updateFeatureText = (
    deckId: string,
    elementLetter: string,
    featureId: string,
    text: string,
    effect?: string,
    widerListening?: string
  ) => {
    const base = getDeck(deckId);
    if (!base) return;

    const updated: Deck = {
      ...base,
      elements: base.elements.map((el) => {
        if (el.letter !== elementLetter) return el;
        return {
          ...el,
          features: el.features.map((f) =>
            f.id === featureId
              ? { ...f, text, effect, widerListening: widerListening || undefined }
              : f
          ),
        };
      }),
    };

    if (isCustomId(deckId)) {
      saveCustomDeck(updated);
      setCustomDecks(readCustomWLStorage().pieces);
    } else {
      saveEdits({ ...edits, [deckId]: updated });
    }
  };

  const addFeature = (deckId: string, elementLetter: string) => {
    const base = getDeck(deckId);
    if (!base) return;

    const newId = `custom-${Date.now()}`;
    const updated: Deck = {
      ...base,
      elements: base.elements.map((el) => {
        if (el.letter !== elementLetter) return el;
        return {
          ...el,
          features: [...el.features, { id: newId, text: "New feature", effect: "" }],
        };
      }),
    };

    if (isCustomId(deckId)) {
      saveCustomDeck(updated);
      setCustomDecks(readCustomWLStorage().pieces);
    } else {
      saveEdits({ ...edits, [deckId]: updated });
    }
  };

  const deleteFeature = (deckId: string, elementLetter: string, featureId: string) => {
    const base = getDeck(deckId);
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

    if (isCustomId(deckId)) {
      saveCustomDeck(updated);
      setCustomDecks(readCustomWLStorage().pieces);
    } else {
      saveEdits({ ...edits, [deckId]: updated });
    }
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
