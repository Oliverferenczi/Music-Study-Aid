import { useState, useEffect } from "react";

export type CardRating = "confident" | "nearly" | "notyet" | "unseen";

export interface CardProgress {
  cardId: string; // elementLetter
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

export function useStudyState() {
  const [progress, setProgress] = useState<Record<string, DeckProgress>>({});

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setProgress(JSON.parse(stored));
    } catch {}
  }, []);

  const save = (next: Record<string, DeckProgress>) => {
    setProgress(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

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

  // Returns {confident, nearly, notyet, unseen} counts for a deck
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

  // Completeness % for a deck (confident counts as 100%, nearly 50%)
  const getDeckCompleteness = (deckId: string, totalCards: number): number => {
    if (totalCards === 0) return 0;
    const stats = getDeckStats(deckId, totalCards);
    const score = stats.confident * 1 + stats.nearly * 0.5;
    return Math.round((score / totalCards) * 100);
  };

  const resetAll = () => save({});

  return {
    progress,
    rateCard,
    getCardRating,
    getDeckStats,
    getDeckCompleteness,
    resetAll,
  };
}
