import { useState } from "react";
import { useRoute, useLocation } from "wouter";
import { getDeckById, ELEMENT_COLORS } from "@/data/flashcardData";
import { ElementBadge } from "@/components/ElementBadge";
import { Play, ArrowLeft, Settings2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function DeckSetup() {
  const [, params] = useRoute("/decks/:id");
  const [, setLocation] = useLocation();
  const deck = getDeckById(params?.id || "");

  const [selectedElements, setSelectedElements] = useState<string[]>(
    deck ? deck.elements.map(e => e.element) : []
  );
  const [cardsPerElement, setCardsPerElement] = useState<number>(2);

  if (!deck) return <div className="text-center py-20 text-muted-foreground">Deck not found</div>;

  const toggleElement = (el: string) => {
    setSelectedElements(prev => 
      prev.includes(el) ? prev.filter(e => e !== el) : [...prev, el]
    );
  };

  const startStudy = () => {
    // We pass config via URL params to keep it simple and shareable
    const query = new URLSearchParams();
    query.set('elements', selectedElements.join(','));
    query.set('limit', cardsPerElement.toString());
    setLocation(`/study/${deck.id}?${query.toString()}`);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in duration-500">
      <button 
        onClick={() => setLocation(-1 as any)} 
        className="flex items-center text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-1" /> Back
      </button>

      <header className="glass-panel p-8 rounded-3xl text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent pointer-events-none" />
        <div className="relative z-10">
          <p className="text-sm font-bold text-primary uppercase tracking-widest mb-3">{deck.composer}</p>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">{deck.title}</h1>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">Configure your study session. Choose which musical elements to focus on.</p>
        </div>
      </header>

      <div className="grid gap-8 md:grid-cols-2">
        <section className="glass-panel p-6 rounded-3xl space-y-6">
          <div className="flex items-center gap-3 border-b border-white/10 pb-4">
            <Settings2 className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-display font-bold">Study Settings</h2>
          </div>
          
          <div className="space-y-4">
            <label className="block text-sm font-medium text-foreground">Features to recall per element</label>
            <div className="flex gap-3">
              {[1, 2, 3, 4].map(num => (
                <button
                  key={num}
                  onClick={() => setCardsPerElement(num)}
                  className={cn(
                    "flex-1 py-3 rounded-xl font-bold transition-all duration-200 border",
                    cardsPerElement === num 
                      ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/20" 
                      : "bg-black/20 text-muted-foreground border-white/10 hover:bg-white/5 hover:text-foreground"
                  )}
                >
                  {num}
                </button>
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              How many specific features you need to name for a flashcard to be marked correct.
            </p>
          </div>
        </section>

        <section className="glass-panel p-6 rounded-3xl space-y-6">
           <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <h2 className="text-xl font-display font-bold">Elements</h2>
            <button 
              onClick={() => setSelectedElements(deck.elements.map(e => e.element))}
              className="text-xs font-medium text-primary hover:underline"
            >
              Select All
            </button>
          </div>
          
          <div className="flex flex-wrap gap-3">
            {deck.elements.map(el => {
              const isSelected = selectedElements.includes(el.element);
              const colors = ELEMENT_COLORS[el.letter];
              
              return (
                <button
                  key={el.element}
                  onClick={() => toggleElement(el.element)}
                  className="px-4 py-2 rounded-xl text-sm font-bold border transition-all duration-200 flex items-center gap-2"
                  style={isSelected && colors ? {
                    backgroundColor: colors.bg,
                    color: colors.text,
                    borderColor: colors.border,
                  } : {
                    backgroundColor: "rgba(0,0,0,0.2)",
                    color: "#6b7280",
                    borderColor: "rgba(255,255,255,0.05)",
                  }}
                >
                  <span style={{ opacity: isSelected ? 1 : 0.6 }}>{el.letter}</span>
                  {el.element}
                  <span className="ml-1 text-[10px] py-0.5 px-1.5 rounded-md bg-black/20">{el.features.length}</span>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      <div className="flex justify-center pt-4">
        <Button 
          size="lg" 
          onClick={startStudy}
          disabled={selectedElements.length === 0}
          className="rounded-2xl px-12 py-8 text-xl font-bold bg-gradient-to-r from-primary to-accent hover:opacity-90 shadow-xl shadow-primary/25 hover:-translate-y-1 transition-all"
        >
          <Play className="w-6 h-6 mr-3 fill-current" />
          Start Session
        </Button>
      </div>
    </div>
  );
}
