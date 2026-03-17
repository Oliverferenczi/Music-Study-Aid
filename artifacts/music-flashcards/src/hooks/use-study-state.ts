import { useState, useEffect, useRef, useCallback } from "react";
import { useAppAuth } from "@/contexts/AuthContext";

export type CardRating = "confident" | "nearly" | "notyet" | "unseen";

export interface CardProgress {
  cardId: string;
  rating: CardRating;
  lastStudied: string;
  history: CardRating[];
}

export interface DeckProgress {
  deckId: string;
  cards: Record<string, CardProgress>;
  lastStudied: string;
}

const STORAGE_KEY = "music-flashcards-progress-v2";

async function fetchServerProgress(): Promise<Record<string, DeckProgress> | null> {
  try {
    const res = await fetch("/api/progress", { credentials: "include" });
    if (!res.ok) return null;
    const data = await res.json() as { progress: Record<string, DeckProgress> };
    return data.progress ?? null;
  } catch {
    return null;
  }
}

async function saveServerProgress(progress: Record<string, DeckProgress>): Promise<void> {
  try {
    await fetch("/api/progress", {
      method: "PUT",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ progress }),
    });
  } catch {
  }
}

function mergeProgress(
  local: Record<string, DeckProgress>,
  server: Record<string, DeckProgress>
): Record<string, DeckProgress> {
  const merged: Record<string, DeckProgress> = { ...server };
  for (const deckId of Object.keys(local)) {
    const localDeck = local[deckId];
    const serverDeck = server[deckId];
    if (!serverDeck) {
      merged[deckId] = localDeck;
    } else {
      const localTime = new Date(localDeck.lastStudied).getTime();
      const serverTime = new Date(serverDeck.lastStudied).getTime();
      merged[deckId] = localTime > serverTime ? localDeck : serverDeck;
    }
  }
  return merged;
}

export function useStudyState() {
  const { isAuthenticated, isLoading: authLoading } = useAppAuth();
  const [progress, setProgress] = useState<Record<string, DeckProgress>>({});
  const [synced, setSynced] = useState(false);
  const saveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (authLoading) return;

    let localRaw: string | null = null;
    try { localRaw = localStorage.getItem(STORAGE_KEY); } catch {}
    const local: Record<string, DeckProgress> = localRaw ? JSON.parse(localRaw) : {};

    if (isAuthenticated) {
      fetchServerProgress().then((server) => {
        if (server && Object.keys(server).length > 0) {
          const merged = mergeProgress(local, server);
          setProgress(merged);
          try { localStorage.setItem(STORAGE_KEY, JSON.stringify(merged)); } catch {}
        } else {
          setProgress(local);
          if (Object.keys(local).length > 0) {
            saveServerProgress(local);
          }
        }
        setSynced(true);
      });
    } else {
      setProgress(local);
      setSynced(true);
    }
  }, [isAuthenticated, authLoading]);

  const save = useCallback(
    (next: Record<string, DeckProgress>) => {
      setProgress(next);
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch {}
      if (isAuthenticated) {
        if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
        saveTimeoutRef.current = setTimeout(() => {
          saveServerProgress(next);
        }, 1000);
      }
    },
    [isAuthenticated]
  );

  const rateCard = (deckId: string, cardId: string, rating: CardRating) => {
    const next = { ...progress };
    if (!next[deckId]) {
      next[deckId] = { deckId, cards: {}, lastStudied: new Date().toISOString() };
    }
    next[deckId].lastStudied = new Date().toISOString();
    const existing = next[deckId].cards[cardId];
    next[deckId].cards[cardId] = {
      cardId,
      rating,
      lastStudied: new Date().toISOString(),
      history: [...(existing?.history ?? []), rating],
    };
    save(next);
  };

  const getCardRating = (deckId: string, cardId: string): CardRating => {
    return progress[deckId]?.cards[cardId]?.rating ?? "unseen";
  };

  const getDeckStats = (deckId: string, totalCards: number) => {
    const deck = progress[deckId];
    if (!deck) return { confident: 0, nearly: 0, notyet: 0, unseen: totalCards };

    let confident = 0, nearly = 0, notyet = 0;
    Object.values(deck.cards).forEach((c) => {
      if (c.rating === "confident") confident++;
      else if (c.rating === "nearly") nearly++;
      else if (c.rating === "notyet") notyet++;
    });

    return {
      confident,
      nearly,
      notyet,
      unseen: Math.max(0, totalCards - confident - nearly - notyet),
    };
  };

  const getDeckCompleteness = (deckId: string, totalCards: number): number => {
    if (totalCards === 0) return 0;
    const stats = getDeckStats(deckId, totalCards);
    const score = stats.confident * 1 + stats.nearly * 0.5;
    return Math.round((score / totalCards) * 100);
  };

  const resetAll = () => save({});

  return {
    progress,
    synced,
    isAuthenticated,
    rateCard,
    getCardRating,
    getDeckStats,
    getDeckCompleteness,
    resetAll,
  };
}
