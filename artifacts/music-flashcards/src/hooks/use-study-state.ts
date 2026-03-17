import { useState, useEffect, useRef, useCallback } from "react";
import { useAppAuth } from "@/contexts/AuthContext";
import { supabase } from "@/lib/supabase";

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

async function fetchSupabaseProgress(): Promise<Record<
  string,
  DeckProgress
> | null> {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return null;
    const { data, error } = await supabase
      .from("progress")
      .select("piece_el_key, status")
      .eq("user_id", user.id);
    if (error || !data) return null;
    const result: Record<string, DeckProgress> = {};
    data.forEach((row: any) => {
      const [deckId, cardId] = row.piece_el_key.split("__");
      if (!result[deckId]) {
        result[deckId] = {
          deckId,
          cards: {},
          lastStudied: new Date().toISOString(),
        };
      }
      result[deckId].cards[cardId] = {
        cardId,
        rating: row.status as CardRating,
        lastStudied: new Date().toISOString(),
        history: [row.status as CardRating],
      };
    });
    return result;
  } catch {
    return null;
  }
}

async function upsertSingleProgress(
  userId: string,
  deckId: string,
  cardId: string,
  rating: CardRating,
): Promise<void> {
  try {
    await supabase.from("progress").upsert(
      {
        user_id: userId,
        piece_el_key: `${deckId}__${cardId}`,
        status: rating,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id,piece_el_key" },
    );
  } catch {}
}

async function saveSupabaseProgress(
  progress: Record<string, DeckProgress>,
): Promise<void> {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;
    const rows = [];
    for (const deckId of Object.keys(progress)) {
      for (const cardId of Object.keys(progress[deckId].cards)) {
        rows.push({
          user_id: user.id,
          piece_el_key: `${deckId}__${cardId}`,
          status: progress[deckId].cards[cardId].rating,
          updated_at: new Date().toISOString(),
        });
      }
    }
    if (rows.length === 0) return;
    await supabase
      .from("progress")
      .upsert(rows, { onConflict: "user_id,piece_el_key" });
  } catch {}
}

function mergeProgress(
  local: Record<string, DeckProgress>,
  server: Record<string, DeckProgress>,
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
  const userIdRef = useRef<string | null>(null);
  const saveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (authLoading) return;

    let localRaw: string | null = null;
    try {
      localRaw = localStorage.getItem(STORAGE_KEY);
    } catch {}
    const local: Record<string, DeckProgress> = localRaw
      ? JSON.parse(localRaw)
      : {};

    if (isAuthenticated) {
      supabase.auth.getUser().then(({ data: { user } }) => {
        if (user) userIdRef.current = user.id;
      });
      fetchSupabaseProgress().then((server) => {
        if (server && Object.keys(server).length > 0) {
          const merged = mergeProgress(local, server);
          setProgress(merged);
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
          } catch {}
        } else {
          setProgress(local);
          if (Object.keys(local).length > 0) {
            saveSupabaseProgress(local);
          }
        }
        setSynced(true);
      });
    } else {
      userIdRef.current = null;
      setProgress(local);
      setSynced(true);
    }
  }, [isAuthenticated, authLoading]);

  const rateCard = useCallback(
    (deckId: string, cardId: string, rating: CardRating) => {
      setProgress((prev) => {
        const next = { ...prev };
        if (!next[deckId]) {
          next[deckId] = {
            deckId,
            cards: {},
            lastStudied: new Date().toISOString(),
          };
        }
        next[deckId].lastStudied = new Date().toISOString();
        const existing = next[deckId].cards[cardId];
        next[deckId].cards[cardId] = {
          cardId,
          rating,
          lastStudied: new Date().toISOString(),
          history: [...(existing?.history ?? []), rating],
        };

        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {}

        if (isAuthenticated) {
          if (userIdRef.current) {
            upsertSingleProgress(userIdRef.current, deckId, cardId, rating);
          } else {
            supabase.auth.getUser().then(({ data: { user } }) => {
              if (user) {
                userIdRef.current = user.id;
                upsertSingleProgress(user.id, deckId, cardId, rating);
              }
            });
          }
        }

        return next;
      });
    },
    [isAuthenticated],
  );

  const save = useCallback(
    (next: Record<string, DeckProgress>) => {
      setProgress(next);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {}
      if (isAuthenticated) {
        if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
        saveTimeoutRef.current = setTimeout(() => {
          saveSupabaseProgress(next);
        }, 2000);
      }
    },
    [isAuthenticated],
  );

  const getCardRating = (deckId: string, cardId: string): CardRating => {
    return progress[deckId]?.cards[cardId]?.rating ?? "unseen";
  };

  const getDeckStats = (deckId: string, totalCards: number) => {
    const deck = progress[deckId];
    if (!deck)
      return { confident: 0, nearly: 0, notyet: 0, unseen: totalCards };

    let confident = 0,
      nearly = 0,
      notyet = 0;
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
