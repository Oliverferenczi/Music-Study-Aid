import { useState } from "react";
import { Link } from "wouter";
import { getDecksByCategory } from "@/data/flashcardData";
import { ChevronRight, PlayCircle, BarChart2 } from "lucide-react";
import { useStudyState } from "@/hooks/use-study-state";

export default function SetWorks() {
  const categories = getDecksByCategory("Set Work");
  const { getDeckStats } = useStudyState();

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <header>
        <h1 className="text-4xl font-display font-bold text-foreground">Set Works</h1>
        <p className="text-muted-foreground mt-2 text-lg">Master the DR T SMITH elements for your set works.</p>
      </header>

      <div className="space-y-12">
        {categories.map((cat) => (
          <section key={cat.category} className="space-y-4">
            <h2 className="text-2xl font-display font-bold text-white/90 pb-2 border-b border-white/10 flex items-center gap-3">
              <span className="w-2 h-8 bg-primary rounded-full inline-block"></span>
              {cat.category}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {cat.decks.map(deck => {
                const totalCards = deck.elements.reduce((acc, el) => acc + el.features.length, 0);
                const stats = getDeckStats(deck.id, totalCards);
                const progressPct = totalCards > 0 ? ((stats.mastered + (stats.inProgress * 0.5)) / totalCards) * 100 : 0;

                return (
                  <Link 
                    key={deck.id} 
                    href={`/decks/${deck.id}`}
                    className="group glass-panel p-5 rounded-2xl flex flex-col hover:-translate-y-1 transition-all duration-300 hover:border-primary/30 hover:shadow-primary/10"
                  >
                    <div className="mb-4">
                      <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-1">{deck.composer}</p>
                      <h3 className="text-lg font-bold text-foreground leading-tight group-hover:text-primary transition-colors">{deck.title}</h3>
                    </div>
                    
                    <div className="mt-auto pt-4 space-y-3">
                      <div className="flex justify-between text-xs text-muted-foreground font-medium">
                        <span>{totalCards} Cards</span>
                        <span>{Math.round(progressPct)}% Mastered</span>
                      </div>
                      <div className="w-full h-1.5 bg-black/40 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-primary rounded-full" 
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
