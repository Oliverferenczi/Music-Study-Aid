import { Link } from "wouter";
import { getDecksByCategory } from "@/data/flashcardData";
import { Headphones } from "lucide-react";

export default function WiderListening() {
  const categories = getDecksByCategory("Wider Listening");

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <header>
        <div className="flex items-center gap-4 mb-2">
          <div className="p-3 bg-accent/20 rounded-2xl">
            <Headphones className="w-8 h-8 text-accent" />
          </div>
          <h1 className="text-4xl font-display font-bold text-foreground">Wider Listening</h1>
        </div>
        <p className="text-muted-foreground text-lg max-w-2xl">
          Prepare for Question 6. Practice comparing and contrasting set works with unfamiliar pieces across different musical elements.
        </p>
      </header>

      {categories.length === 0 ? (
        <div className="glass-panel p-12 rounded-3xl text-center">
          <h3 className="text-xl font-bold mb-2">No decks available yet</h3>
          <p className="text-muted-foreground">Wider listening comparisons are currently being added.</p>
        </div>
      ) : (
        <div className="space-y-12">
          {categories.map((cat) => (
            <section key={cat.category} className="space-y-4">
              <h2 className="text-2xl font-display font-bold text-white/90 pb-2 border-b border-white/10 flex items-center gap-3">
                <span className="w-2 h-8 bg-accent rounded-full inline-block"></span>
                {cat.category}
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {cat.decks.map(deck => (
                  <Link 
                    key={deck.id} 
                    href={`/decks/${deck.id}`}
                    className="group glass-panel p-6 rounded-2xl flex flex-col hover:-translate-y-1 transition-all duration-300 hover:border-accent/30 hover:shadow-accent/10"
                  >
                    <div className="mb-6">
                      <p className="text-xs font-semibold text-accent uppercase tracking-wider mb-1">Comparative Study</p>
                      <h3 className="text-xl font-bold text-foreground leading-tight group-hover:text-accent transition-colors">{deck.title}</h3>
                    </div>
                    
                    <div className="mt-auto flex gap-2 flex-wrap">
                      {deck.elements.map(el => (
                        <span key={el.element} className="text-xs font-medium px-2 py-1 bg-white/5 rounded-md text-muted-foreground border border-white/10">
                          {el.element.replace('Comparison: ', '')}
                        </span>
                      ))}
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
