import { useState, useEffect, useRef, useCallback } from "react";
import { useAppAuth } from "@/contexts/AuthContext";
import { supabase } from "@/lib/supabase";
import { flashcardData, type Feature } from "@/data/flashcardData";

export const COMPOSER_CTX_KEY = "composer-context-edits";
export const COMPOSER_CTX_EVENT = "composer-context-updated";

export type ComposerContextMap = Record<string, Feature[]>;

function buildBaseContexts(): ComposerContextMap {
  const seen = new Set<string>();
  const result: ComposerContextMap = {};
  for (const deck of flashcardData) {
    if (deck.type !== "Set Work" || seen.has(deck.composer)) continue;
    seen.add(deck.composer);
    const cEl = deck.elements.find((e) => e.letter === "C");
    if (cEl) result[deck.composer] = cEl.features;
  }
  return result;
}

export function readComposerContextStorage(): ComposerContextMap {
  try {
    const raw = localStorage.getItem(COMPOSER_CTX_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return {};
}

export function writeComposerContextStorage(data: ComposerContextMap) {
  localStorage.setItem(COMPOSER_CTX_KEY, JSON.stringify(data));
  window.dispatchEvent(new Event(COMPOSER_CTX_EVENT));
}

export function getComposerContext(composerName: string): Feature[] {
  const stored = readComposerContextStorage();
  if (stored[composerName]) return stored[composerName];
  const base = buildBaseContexts();
  return base[composerName] ?? [];
}

async function fetchSupabaseComposerCtx(): Promise<ComposerContextMap | null> {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return null;
    const { data, error } = await supabase
      .from("edits")
      .select("edit_key, content")
      .eq("user_id", user.id)
      .like("edit_key", "composer-ctx__%");
    if (error || !data) return null;
    const result: ComposerContextMap = {};
    data.forEach((row: any) => {
      const composerName = row.edit_key.replace("composer-ctx__", "");
      try {
        result[composerName] = JSON.parse(row.content);
      } catch {}
    });
    return result;
  } catch {
    return null;
  }
}

async function saveSupabaseComposerCtx(
  data: ComposerContextMap,
): Promise<void> {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;
    const rows = Object.entries(data).map(([composer, features]) => ({
      user_id: user.id,
      edit_key: `composer-ctx__${composer}`,
      content: JSON.stringify(features),
      updated_at: new Date().toISOString(),
    }));
    if (rows.length === 0) return;
    await supabase
      .from("edits")
      .upsert(rows, { onConflict: "user_id,edit_key" });
  } catch {}
}

export function useComposerContext() {
  const { isAuthenticated, isLoading: authLoading } = useAppAuth();
  const [_stored, setStored] = useState<ComposerContextMap>(() =>
    readComposerContextStorage(),
  );
  const saveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handler = () => setStored(readComposerContextStorage());
    window.addEventListener(COMPOSER_CTX_EVENT, handler);
    return () => window.removeEventListener(COMPOSER_CTX_EVENT, handler);
  }, []);

  useEffect(() => {
    if (authLoading) return;

    if (!isAuthenticated) {
      // Logged out — clear so next user starts clean
      writeComposerContextStorage({});
      setStored({});
      return;
    }

    // Logged in — Supabase is source of truth
    fetchSupabaseComposerCtx().then((server) => {
      if (server && Object.keys(server).length > 0) {
        writeComposerContextStorage(server);
        setStored(server);
      }
    });
  }, [isAuthenticated, authLoading]);

  const persist = useCallback(
    (next: ComposerContextMap) => {
      writeComposerContextStorage(next);
      setStored(next);
      if (isAuthenticated) {
        if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
        saveTimeoutRef.current = setTimeout(
          () => saveSupabaseComposerCtx(next),
          2000,
        );
      }
    },
    [isAuthenticated],
  );

  const getContext = useCallback((composerName: string): Feature[] => {
    return getComposerContext(composerName);
  }, []);

  const updateContextFeature = useCallback(
    (
      composerName: string,
      featureId: string,
      text: string,
      effect?: string,
      widerListening?: string,
    ) => {
      const current = readComposerContextStorage();
      const existing = getComposerContext(composerName);
      const updated = existing.map((f) =>
        f.id === featureId
          ? { ...f, text, effect, widerListening: widerListening || undefined }
          : f,
      );
      persist({ ...current, [composerName]: updated });
    },
    [persist],
  );

  const addContextFeature = useCallback(
    (composerName: string) => {
      const current = readComposerContextStorage();
      const existing = getComposerContext(composerName);
      const newFeature: Feature = {
        id: `ctx-${Date.now()}`,
        text: "New context note",
        effect: "",
      };
      persist({ ...current, [composerName]: [...existing, newFeature] });
    },
    [persist],
  );

  const deleteContextFeature = useCallback(
    (composerName: string, featureId: string) => {
      const current = readComposerContextStorage();
      const existing = getComposerContext(composerName);
      persist({
        ...current,
        [composerName]: existing.filter((f) => f.id !== featureId),
      });
    },
    [persist],
  );

  const resetContextToBase = useCallback(
    (composerName: string) => {
      const current = readComposerContextStorage();
      const { [composerName]: _, ...rest } = current;
      persist(rest);
    },
    [persist],
  );

  return {
    getContext,
    updateContextFeature,
    addContextFeature,
    deleteContextFeature,
    resetContextToBase,
  };
}
