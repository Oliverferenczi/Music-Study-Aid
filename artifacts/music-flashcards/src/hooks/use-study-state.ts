import { useState, useEffect } from 'react';

// Types for our local storage state
export interface CardProgress {
  cardId: string;
  masteryLevel: number; // 0 = new, 1 = familiar, 2 = learning, 3 = mastered
  nextReviewDate: string; // ISO date string
  history: ('correct' | 'partially_correct' | 'incorrect')[];
}

export interface DeckProgress {
  deckId: string;
  cards: Record<string, CardProgress>;
  lastStudied: string;
}

export interface DailyGoals {
  setWorksMinutes: number;
  widerListeningMinutes: number;
  setWorksProgress: number; // minutes studied today
  widerListeningProgress: number; // minutes studied today
  lastUpdated: string; // YYYY-MM-DD
}

const STORAGE_KEY = 'music-flashcards-progress';
const GOALS_KEY = 'music-flashcards-goals';

export function useStudyState() {
  const [progress, setProgress] = useState<Record<string, DeckProgress>>({});
  const [goals, setGoals] = useState<DailyGoals>({
    setWorksMinutes: 30,
    widerListeningMinutes: 15,
    setWorksProgress: 0,
    widerListeningProgress: 0,
    lastUpdated: new Date().toISOString().split('T')[0]
  });

  // Load state on mount
  useEffect(() => {
    const savedProgress = localStorage.getItem(STORAGE_KEY);
    if (savedProgress) {
      try {
        setProgress(JSON.parse(savedProgress));
      } catch (e) {
        console.error("Failed to parse progress", e);
      }
    }

    const savedGoals = localStorage.getItem(GOALS_KEY);
    if (savedGoals) {
      try {
        const parsedGoals = JSON.parse(savedGoals) as DailyGoals;
        const today = new Date().toISOString().split('T')[0];
        
        // Reset daily progress if it's a new day
        if (parsedGoals.lastUpdated !== today) {
          parsedGoals.setWorksProgress = 0;
          parsedGoals.widerListeningProgress = 0;
          parsedGoals.lastUpdated = today;
          localStorage.setItem(GOALS_KEY, JSON.stringify(parsedGoals));
        }
        setGoals(parsedGoals);
      } catch (e) {
        console.error("Failed to parse goals", e);
      }
    }
  }, []);

  const saveProgress = (newProgress: Record<string, DeckProgress>) => {
    setProgress(newProgress);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newProgress));
  };

  const saveGoals = (newGoals: DailyGoals) => {
    setGoals(newGoals);
    localStorage.setItem(GOALS_KEY, JSON.stringify(newGoals));
  };

  const updateCardResult = (deckId: string, cardId: string, result: 'correct' | 'partially_correct' | 'incorrect') => {
    const newProgress = { ...progress };
    
    if (!newProgress[deckId]) {
      newProgress[deckId] = { deckId, cards: {}, lastStudied: new Date().toISOString() };
    }
    
    newProgress[deckId].lastStudied = new Date().toISOString();
    
    if (!newProgress[deckId].cards[cardId]) {
      newProgress[deckId].cards[cardId] = {
        cardId,
        masteryLevel: 0,
        nextReviewDate: new Date().toISOString(),
        history: []
      };
    }
    
    const card = newProgress[deckId].cards[cardId];
    card.history.push(result);
    
    // Simple SM-2 inspired spacing
    if (result === 'correct') {
      card.masteryLevel = Math.min(3, card.masteryLevel + 1);
      const daysToAdd = card.masteryLevel === 1 ? 1 : card.masteryLevel === 2 ? 3 : 7;
      const nextDate = new Date();
      nextDate.setDate(nextDate.getDate() + daysToAdd);
      card.nextReviewDate = nextDate.toISOString();
    } else if (result === 'partially_correct') {
      card.masteryLevel = Math.max(0, card.masteryLevel - 1);
      // Review again today or tomorrow
    } else {
      card.masteryLevel = 0;
      // Review again today
    }
    
    saveProgress(newProgress);
  };

  const addStudyTime = (type: 'Set Work' | 'Wider Listening', minutes: number) => {
    const newGoals = { ...goals };
    if (type === 'Set Work') {
      newGoals.setWorksProgress += minutes;
    } else {
      newGoals.widerListeningProgress += minutes;
    }
    saveGoals(newGoals);
  };

  const getDeckStats = (deckId: string, totalCards: number) => {
    const deckProg = progress[deckId];
    if (!deckProg) return { mastered: 0, inProgress: 0, unseen: totalCards };
    
    let mastered = 0;
    let inProgress = 0;
    
    Object.values(deckProg.cards).forEach(card => {
      if (card.masteryLevel >= 3) mastered++;
      else if (card.masteryLevel > 0 || card.history.length > 0) inProgress++;
    });
    
    return {
      mastered,
      inProgress,
      unseen: Math.max(0, totalCards - mastered - inProgress)
    };
  };

  return {
    progress,
    goals,
    updateCardResult,
    addStudyTime,
    setGoals: saveGoals,
    getDeckStats
  };
}
