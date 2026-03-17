import { useState, useEffect } from "react";
import { flashcardData, type Deck } from "@/data/flashcardData";

const EDITS_KEY = "music-flashcards-edits";

type DeckEdits = {
  [deckId: string]: Deck;
};

export function useEditableData() {
  const [edits, setEdits] = useState<DeckEdits>({});

  useEffect(() => {
    try {
      const stored = localStorage.getItem(EDITS_KEY);
      if (stored) setEdits(JSON.parse(stored));
    } catch {}
  }, []);

  const saveEdits = (newEdits: DeckEdits) => {
    setEdits(newEdits);
    localStorage.setItem(EDITS_KEY, JSON.stringify(newEdits));
  };

  // Returns a deck with user edits applied, or the original
  const getDeck = (id: string): Deck | undefined => {
    if (edits[id]) return edits[id];
    return flashcardData.find((d) => d.id === id);
  };

  const getAllDecks = (): Deck[] => {
    return flashcardData.map((d) => edits[d.id] ?? d);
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
            f.id === featureId ? { ...f, text, effect, widerListening: widerListening || undefined } : f
          ),
        };
      }),
    };

    saveEdits({ ...edits, [deckId]: updated });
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

    saveEdits({ ...edits, [deckId]: updated });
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

    saveEdits({ ...edits, [deckId]: updated });
  };

  const resetDeck = (deckId: string) => {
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
