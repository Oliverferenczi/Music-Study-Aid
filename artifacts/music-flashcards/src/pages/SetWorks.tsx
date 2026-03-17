import { useState } from "react";
import { Link } from "wouter";
import { useEditableData } from "@/hooks/use-editable-data";
import { useStudyState } from "@/hooks/use-study-state";
import { ELEMENT_COLORS } from "@/data/flashcardData";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  "Vocal Music",
  "Instrumental Music",
  "Music for Film",
  "Popular Music & Jazz",
  "Fusions",
  "New Directions",
] as const;
type Category = typeof CATEGORIES[number];

function pctColor(pct: number) {
  if (pct >= 80) return "text-emerald-600";
  if (pct >= 50) return "text-amber-600";
  if (pct >= 1) return "text-orange-500";
  return "text-muted-foreground";
}
function pctBg(pct: number) {
  if (pct >= 80) return "bg-emerald-500";
  if (pct >= 50) return "bg-amber-500";
  if (pct >= 1) return "bg-orange-400";
  return "bg-border";
}

export default function SetWorks() {
  const { getAllDecks } = useEditableData();
  const { getDeckCompleteness } = useStudyState();
  const allDecks = getAllDecks().filter((d) => d.type === "Set Work");

  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [selectedComposer, setSelectedComposer] = useState<string | null>(null);

  // ── Step 1: Category ──────────────────────────────────────
  if (!selectedCategory) {
    return (
      <div className="space-y-6">
        <header>
          <h1 className="text-2xl font-display font-bold">Set Works</h1>
          <p className="text-sm text-muted-foreground mt-1">Choose a category to start revising.</p>
        </header>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {CATEGORIES.map((cat) => {
            const decks = allDecks.filter((d) => d.category === cat);
            const composers = new Set(decks.map((d) => d.composer)).size;
            const avgPct = decks.length === 0 ? 0 :
              Math.round(decks.reduce((a, d) => a + getDeckCompleteness(d.id, d.elements.length), 0) / decks.length);
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className="card-panel card-hover text-left p-5 group flex items-center gap-4"
              >
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">{cat}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {composers} composer{composers !== 1 ? "s" : ""} · {decks.length} piece{decks.length !== 1 ? "s" : ""}
                  </p>
                  <div className="flex items-center gap-2 mt-3">
                    <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                      <div className={cn("h-full rounded-full", pctBg(avgPct))} style={{ width: `${avgPct}%` }} />
                    </div>
                    <span className={cn("text-xs font-semibold", pctColor(avgPct))}>{avgPct}%</span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0 group-hover:text-primary transition-colors" />
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const categoryDecks = allDecks.filter((d) => d.category === selectedCategory);
  const composers = [...new Set(categoryDecks.map((d) => d.composer))];

  // ── Step 2: Composer ──────────────────────────────────────
  if (!selectedComposer) {
    return (
      <div className="space-y-6">
        <nav className="flex items-center gap-1.5 text-sm flex-wrap">
          <button onClick={() => setSelectedCategory(null)} className="text-primary font-medium hover:underline">Set Works</button>
          <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />
          <span className="font-medium">{selectedCategory}</span>
        </nav>
        <header>
          <h1 className="text-2xl font-display font-bold">{selectedCategory}</h1>
          <p className="text-sm text-muted-foreground mt-1">Select a composer.</p>
        </header>
        <div className="space-y-3">
          {composers.map((composer) => {
            const cDecks = categoryDecks.filter((d) => d.composer === composer);
            const avgPct = Math.round(cDecks.reduce((a, d) => a + getDeckCompleteness(d.id, d.elements.length), 0) / cDecks.length);
            return (
              <button
                key={composer}
                onClick={() => setSelectedComposer(composer)}
                className="card-panel card-hover w-full text-left p-5 group flex items-center gap-4"
              >
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold group-hover:text-primary transition-colors">{composer}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {cDecks.length} piece{cDecks.length !== 1 ? "s" : ""}
                  </p>
                  <div className="flex items-center gap-2 mt-3">
                    <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                      <div className={cn("h-full rounded-full", pctBg(avgPct))} style={{ width: `${avgPct}%` }} />
                    </div>
                    <span className={cn("text-xs font-semibold", pctColor(avgPct))}>{avgPct}%</span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0 group-hover:text-primary transition-colors" />
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // ── Step 3: Pieces ────────────────────────────────────────
  const composerDecks = categoryDecks.filter((d) => d.composer === selectedComposer);

  return (
    <div className="space-y-6">
      <nav className="flex items-center gap-1.5 text-sm flex-wrap">
        <button onClick={() => { setSelectedCategory(null); setSelectedComposer(null); }} className="text-primary font-medium hover:underline">Set Works</button>
        <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />
        <button onClick={() => setSelectedComposer(null)} className="text-primary font-medium hover:underline">{selectedCategory}</button>
        <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />
        <span className="font-medium">{selectedComposer}</span>
      </nav>

      <header>
        <h1 className="text-2xl font-display font-bold">{selectedComposer}</h1>
        <p className="text-sm text-muted-foreground mt-1">Select a piece to study.</p>
      </header>

      <div className="space-y-3">
        {composerDecks.map((deck) => {
          const pct = getDeckCompleteness(deck.id, deck.elements.length);
          const shortTitle = deck.title.replace(`${deck.composer} – `, "");
          return (
            <Link key={deck.id} href={`/decks/${deck.id}`} className="card-panel card-hover block p-5 group">
              <div className="flex items-start gap-4">
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold group-hover:text-primary transition-colors leading-snug">{shortTitle}</h3>
                  <div className="flex items-center gap-2 mt-2.5">
                    <div className="flex-1 h-1 bg-muted rounded-full overflow-hidden">
                      <div className={cn("h-full rounded-full", pctBg(pct))} style={{ width: `${pct}%` }} />
                    </div>
                    <span className={cn("text-xs font-semibold", pctColor(pct))}>{pct}%</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {deck.elements.map((el) => {
                      const col = ELEMENT_COLORS[el.letter];
                      return (
                        <span
                          key={el.letter}
                          className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold"
                          style={{ backgroundColor: col?.bg, color: col?.text }}
                        >
                          {el.letter}
                        </span>
                      );
                    })}
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0 group-hover:text-primary transition-colors mt-0.5" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
