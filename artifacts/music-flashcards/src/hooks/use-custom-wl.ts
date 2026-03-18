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

export interface CustomWLStorage {
  composers: CustomComposer[];
  pieces: Deck[];
}

export function readCustomWLStorage(): CustomWLStorage {
  try {
    const raw = localStorage.getItem(CUSTOM_WL_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return { composers: [], pieces: [] };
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
    return JSON.parse(data[0].content);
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

function mergeById<T extends { id: string }>(local: T[], server: T[]): T[] {
  const map = new Map<string, T>();
  server.forEach((item) => map.set(item.id, item));
  local.forEach((item) => {
    if (!map.has(item.id)) map.set(item.id, item);
  });
  return [...map.values()];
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
      // Logged out — clear so next user starts clean
      writeCustomWLStorage({ composers: [], pieces: [] });
      setStored({ composers: [], pieces: [] });
      return;
    }

    // Logged in — Supabase is source of truth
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
          2000,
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
    (composerId: string) => {
      const current = readCustomWLStorage();
      const comp = current.composers.find((c) => c.id === composerId);
      if (!comp) return;
      persist({
        composers: current.composers.filter((c) => c.id !== composerId),
        pieces: current.pieces.filter(
          (p) => !(p.composer === comp.name && p.category === comp.category),
        ),
      });
    },
    [persist],
  );

  const addPiece = useCallback(
    (composerName: string, category: string, title: string): Deck => {
      const current = readCustomWLStorage();
      const id = `custom-wl-${Date.now()}`;
      const deck: Deck = {
        id,
        title: `${composerName} – ${title.trim()}`,
        composer: composerName,
        category,
        type: "Wider Listening",
        elements: [{ element: "Key Features", letter: "WL", features: [] }],
      };
      persist({ ...current, pieces: [...current.pieces, deck] });
      return deck;
    },
    [persist],
  );

  const deletePiece = useCallback(
    (deckId: string) => {
      const current = readCustomWLStorage();
      persist({
        ...current,
        pieces: current.pieces.filter((p) => p.id !== deckId),
      });
    },
    [persist],
  );

  const renamePiece = useCallback(
    (deckId: string, newShortTitle: string) => {
      const current = readCustomWLStorage();
      persist({
        ...current,
        pieces: current.pieces.map((p) =>
          p.id === deckId
            ? { ...p, title: `${p.composer} – ${newShortTitle.trim()}` }
            : p,
        ),
      });
    },
    [persist],
  );

  const renameComposer = useCallback(
    (composerId: string, newName: string) => {
      const current = readCustomWLStorage();
      const comp = current.composers.find((c) => c.id === composerId);
      if (!comp) return;
      const oldName = comp.name;
      const trimmed = newName.trim();
      persist({
        composers: current.composers.map((c) =>
          c.id === composerId ? { ...c, name: trimmed } : c,
        ),
        pieces: current.pieces.map((p) =>
          p.composer === oldName && p.category === comp.category
            ? {
                ...p,
                composer: trimmed,
                title: p.title.startsWith(`${oldName} – `)
                  ? `${trimmed} – ${p.title.slice(oldName.length + 3)}`
                  : p.title,
              }
            : p,
        ),
      });
    },
    [persist],
  );

  const isCustomPiece = (id: string) => id.startsWith("custom-wl-");

  const isCustomComposer = (name: string, category: string) =>
    stored.composers.some((c) => c.name === name && c.category === category);

  return {
    customComposers: stored.composers,
    customPieces: stored.pieces,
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
