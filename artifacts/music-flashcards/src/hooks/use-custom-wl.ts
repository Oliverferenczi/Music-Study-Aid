import { useState, useEffect, useRef, useCallback } from "react";
import { useAppAuth } from "@/contexts/AuthContext";
import { supabase } from "@/lib/supabase";
import type { Deck } from "@/data/flashcardData";

export const CUSTOM_WL_KEY = "wl-custom-data";
export const CUSTOM_WL_EVENT = "wl-custom-updated";

export interface CustomComposer {
  id: string;
  name: string;
  category: string;
}

export interface CustomTags {
  relatesTo: string[];
  period: string[];
}

export interface CustomWLStorage {
  composers: CustomComposer[];
  pieces: Deck[];
  deletedComposers: string[];
  renamedComposers: Record<string, string>;
  deletedPieces: string[];
  renamedPieces: Record<string, string>;
  customTags: CustomTags;
}

const EMPTY_STORAGE: CustomWLStorage = {
  composers: [],
  pieces: [],
  deletedComposers: [],
  renamedComposers: {},
  deletedPieces: [],
  renamedPieces: {},
  customTags: { relatesTo: [], period: [] },
};

export function readCustomWLStorage(): CustomWLStorage {
  try {
    const raw = localStorage.getItem(CUSTOM_WL_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        composers: parsed.composers ?? [],
        pieces: parsed.pieces ?? [],
        deletedComposers: parsed.deletedComposers ?? [],
        renamedComposers: parsed.renamedComposers ?? {},
        deletedPieces: parsed.deletedPieces ?? [],
        renamedPieces: parsed.renamedPieces ?? {},
        customTags: {
          relatesTo: parsed.customTags?.relatesTo ?? [],
          period: parsed.customTags?.period ?? [],
        },
      };
    }
  } catch {}
  return { ...EMPTY_STORAGE };
}

export function writeCustomWLStorage(data: CustomWLStorage) {
  localStorage.setItem(CUSTOM_WL_KEY, JSON.stringify(data));
  window.dispatchEvent(new Event(CUSTOM_WL_EVENT));
}

async function fetchSupabaseCustomWL(): Promise<CustomWLStorage | null> {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return null;
    const { data, error } = await supabase
      .from("edits")
      .select("edit_key, content")
      .eq("user_id", user.id)
      .eq("edit_key", "custom-wl-data");
    if (error || !data || data.length === 0) return null;
    const parsed = JSON.parse(data[0].content);
    return {
      composers: parsed.composers ?? [],
      pieces: parsed.pieces ?? [],
      deletedComposers: parsed.deletedComposers ?? [],
      renamedComposers: parsed.renamedComposers ?? {},
      deletedPieces: parsed.deletedPieces ?? [],
      renamedPieces: parsed.renamedPieces ?? {},
      customTags: {
        relatesTo: parsed.customTags?.relatesTo ?? [],
        period: parsed.customTags?.period ?? [],
      },
    };
  } catch {
    return null;
  }
}

async function saveSupabaseCustomWL(data: CustomWLStorage): Promise<void> {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;
    await supabase.from("edits").upsert(
      {
        user_id: user.id,
        edit_key: "custom-wl-data",
        content: JSON.stringify(data),
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id,edit_key" },
    );
  } catch {}
}

function composerKey(name: string, category: string): string {
  return `${name}::${category}`;
}

export function useCustomWL() {
  const { isAuthenticated, isLoading: authLoading } = useAppAuth();
  const [stored, setStored] = useState<CustomWLStorage>(() =>
    readCustomWLStorage(),
  );
  const saveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handler = () => setStored(readCustomWLStorage());
    window.addEventListener(CUSTOM_WL_EVENT, handler);
    return () => window.removeEventListener(CUSTOM_WL_EVENT, handler);
  }, []);

  useEffect(() => {
    if (authLoading) return;

    if (!isAuthenticated) {
      writeCustomWLStorage({ ...EMPTY_STORAGE });
      setStored({ ...EMPTY_STORAGE });
      return;
    }

    fetchSupabaseCustomWL().then((server) => {
      if (server) {
        writeCustomWLStorage(server);
        setStored(server);
      }
    });
  }, [isAuthenticated, authLoading]);

  const persist = useCallback(
    (next: CustomWLStorage) => {
      writeCustomWLStorage(next);
      setStored(next);
      if (isAuthenticated) {
        if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
        saveTimeoutRef.current = setTimeout(
          () => saveSupabaseCustomWL(next),
          1500,
        );
      }
    },
    [isAuthenticated],
  );

  const addComposer = useCallback(
    (name: string, category: string): CustomComposer => {
      const current = readCustomWLStorage();
      const newComp: CustomComposer = {
        id: `custom-comp-${Date.now()}`,
        name: name.trim(),
        category,
      };
      persist({ ...current, composers: [...current.composers, newComp] });
      return newComp;
    },
    [persist],
  );

  const deleteComposer = useCallback(
    (originalName: string, category: string) => {
      const current = readCustomWLStorage();
      const customComp = current.composers.find(
        (c) => c.name === originalName && c.category === category,
      );

      if (customComp) {
        persist({
          ...current,
          composers: current.composers.filter((c) => c.id !== customComp.id),
          pieces: current.pieces.filter(
            (p) => !(p.composer === originalName && p.category === category),
          ),
        });
      } else {
        const key = composerKey(originalName, category);
        persist({
          ...current,
          deletedComposers: current.deletedComposers.includes(key)
            ? current.deletedComposers
            : [...current.deletedComposers, key],
        });
      }
    },
    [persist],
  );

  const renameComposer = useCallback(
    (originalName: string, category: string, newName: string) => {
      const current = readCustomWLStorage();
      const trimmed = newName.trim();
      const customComp = current.composers.find(
        (c) => c.name === originalName && c.category === category,
      );

      if (customComp) {
        persist({
          ...current,
          composers: current.composers.map((c) =>
            c.id === customComp.id ? { ...c, name: trimmed } : c,
          ),
          pieces: current.pieces.map((p) =>
            p.composer === originalName && p.category === category
              ? {
                  ...p,
                  composer: trimmed,
                  title: p.title.startsWith(`${originalName} – `)
                    ? `${trimmed} – ${p.title.slice(originalName.length + 3)}`
                    : p.title,
                }
              : p,
          ),
        });
      } else {
        const key = composerKey(originalName, category);
        persist({
          ...current,
          renamedComposers: { ...current.renamedComposers, [key]: trimmed },
        });
      }
    },
    [persist],
  );

  const addPiece = useCallback(
    (composerName: string, category: string, title: string, relatesTo?: string, period?: string): Deck => {
      const current = readCustomWLStorage();
      const id = `custom-wl-${Date.now()}`;
      const deck: Deck = {
        id,
        title: `${composerName} – ${title.trim()}`,
        composer: composerName,
        category,
        type: "Wider Listening",
        elements: [{ element: "Key Features", letter: "WL", features: [] }],
        relatesTo: relatesTo?.trim() || undefined,
        period: period?.trim() || undefined,
      };
      // Auto-register any brand-new tag values into customTags
      const existingRelatesTo = current.customTags?.relatesTo ?? [];
      const existingPeriods = current.customTags?.period ?? [];
      const newCustomTags: CustomTags = {
        relatesTo: [...existingRelatesTo],
        period: [...existingPeriods],
      };
      if (relatesTo?.trim() && !newCustomTags.relatesTo.includes(relatesTo.trim())) {
        newCustomTags.relatesTo.push(relatesTo.trim());
      }
      if (period?.trim() && !newCustomTags.period.includes(period.trim())) {
        newCustomTags.period.push(period.trim());
      }
      persist({ ...current, pieces: [...current.pieces, deck], customTags: newCustomTags });
      return deck;
    },
    [persist],
  );

  const deletePiece = useCallback(
    (deckId: string) => {
      const current = readCustomWLStorage();
      if (deckId.startsWith("custom-wl-")) {
        persist({
          ...current,
          pieces: current.pieces.filter((p) => p.id !== deckId),
        });
      } else {
        persist({
          ...current,
          deletedPieces: current.deletedPieces.includes(deckId)
            ? current.deletedPieces
            : [...current.deletedPieces, deckId],
        });
      }
    },
    [persist],
  );

  const renamePiece = useCallback(
    (deckId: string, newShortTitle: string) => {
      const current = readCustomWLStorage();
      const trimmed = newShortTitle.trim();
      if (deckId.startsWith("custom-wl-")) {
        persist({
          ...current,
          pieces: current.pieces.map((p) =>
            p.id === deckId
              ? { ...p, title: `${p.composer} – ${trimmed}` }
              : p,
          ),
        });
      } else {
        persist({
          ...current,
          renamedPieces: { ...current.renamedPieces, [deckId]: trimmed },
        });
      }
    },
    [persist],
  );

  const isCustomPiece = (id: string) => id.startsWith("custom-wl-");

  const isCustomComposer = (name: string, category: string) =>
    stored.composers.some((c) => c.name === name && c.category === category);

  return {
    customComposers: stored.composers,
    customPieces: stored.pieces,
    customTags: stored.customTags ?? { relatesTo: [], period: [] },
    deletedComposerKeys: new Set(stored.deletedComposers),
    renamedComposerMap: stored.renamedComposers,
    deletedPieceIds: new Set(stored.deletedPieces),
    renamedPieceMap: stored.renamedPieces,
    addComposer,
    deleteComposer,
    renameComposer,
    addPiece,
    deletePiece,
    renamePiece,
    isCustomPiece,
    isCustomComposer,
  };
}
