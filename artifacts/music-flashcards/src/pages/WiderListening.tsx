import { useState } from "react";
import { Link } from "wouter";
import { useEditableData } from "@/hooks/use-editable-data";
import { useStudyState } from "@/hooks/use-study-state";
import { ELEMENT_COLORS } from "@/data/flashcardData";
import { ChevronRight, Headphones } from "lucide-react";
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

const CATEGORY_DESCRIPTIONS: Record<Category, string> = {
  "Vocal Music": "Choral and vocal works — Baroque to contemporary",
  "Instrumental Music": "Orchestral and chamber works across eras",
  "Music for Film": "Screen scores and soundtrack composition",
  "Popular Music & Jazz": "Jazz, rock and popular styles",
  "Fusions": "Cross-cultural and genre-blending works",
  "New Directions": "Experimental, electronic and avant-garde music",
};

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

export default function WiderListening() {
  const { getAllDecks } = useEditableData();
  const { getDeckCompleteness, getDeckStats } = useStudyState();
  const allDecks = getAllDecks().filter((d) => d.type === "Wider Listening");

  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [selectedComposer, setSelectedComposer] = useState<string | null>(null);

  // ── Step 1: Category grid ──────────────────────────────────────
  if (!selectedCategory) {
    return (
      <div className="space-y-6">
        <header>
          <h1 className="text-2xl font-display font-bold">Wider Listening</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Comparison pieces for Question 6. Use DR T SMITH alongside your set works.
          </p>
        </header>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {CATEGORIES.map((cat) => {
            const decks = allDecks.filter((d) => d.category === cat);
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
                    {CATEGORY_DESCRIPTIONS[cat]}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {decks.length} piece{decks.length !== 1 ? "s" : ""}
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

        <div className="card-panel p-5 bg-muted/30">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">Tip: </span>
            For Question 6, compare specific musical features using DR T SMITH — not just the piece name.
            Focus on similarities and differences in texture, harmony, structure and instrumentation.
          </p>
        </div>
      </div>
    );
  }

  // ── Step 2: Composer / piece list ────────────────────────
  const categoryDecks = allDecks.filter((d) => d.category === selectedCategory);
  const composers = Array.from(new Set(categoryDecks.map((d) => d.composer)));

  if (!selectedComposer) {
    return (
      <div className="space-y-6">
        <button
          onClick={() => setSelectedCategory(null)}
          className="text-sm text-primary hover:underline font-medium flex items-center gap-1"
        >
          ← Wider Listening
        </button>
        <header>
          <h1 className="text-2xl font-display font-bold">{selectedCategory}</h1>
          <p className="text-sm text-muted-foreground mt-1">{CATEGORY_DESCRIPTIONS[selectedCategory]}</p>
        </header>
        <div className="space-y-3">
          {composers.map((composer) => {
            const composerDecks = categoryDecks.filter((d) => d.composer === composer);
            const avgPct = composerDecks.length === 0 ? 0 :
              Math.round(composerDecks.reduce((a, d) => a + getDeckCompleteness(d.id, d.elements.length), 0) / composerDecks.length);
            return (
              <button
                key={composer}
                onClick={() => setSelectedComposer(composer)}
                className="card-panel card-hover text-left p-5 w-full group flex items-center gap-4"
              >
                <div className="w-10 h-10 rounded-lg bg-violet-50 flex items-center justify-center shrink-0 group-hover:bg-violet-100 transition-colors">
                  <Headphones className="w-5 h-5 text-violet-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">{composer}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {composerDecks.map((d) => d.title.replace(`${d.composer} – `, "")).join(" · ")}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="w-24 h-1.5 bg-muted rounded-full overflow-hidden">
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

  // ── Step 3: Deck cards for selected composer ───────────────
  const composerDecks = categoryDecks.filter((d) => d.composer === selectedComposer);

  return (
    <div className="space-y-6">
      <button
        onClick={() => setSelectedComposer(null)}
        className="text-sm text-primary hover:underline font-medium flex items-center gap-1"
      >
        ← {selectedCategory}
      </button>
      <header>
        <p className="section-label mb-1">{selectedCategory}</p>
        <h1 className="text-2xl font-display font-bold">{selectedComposer}</h1>
      </header>
      <div className="space-y-4">
        {composerDecks.map((deck) => {
          const pct = getDeckCompleteness(deck.id, deck.elements.length);
          const stats = getDeckStats(deck.id, deck.elements.length);
          const elementLetters = deck.elements.map((e) => e.letter);
          return (
            <div key={deck.id} className="card-panel p-5">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground leading-snug">
                    {deck.title.replace(`${deck.composer} – `, "")}
                  </h3>
                  <div className="flex gap-3 mt-2 text-xs">
                    <span className="text-emerald-600 font-semibold">{stats.confident} confident</span>
                    <span className="text-amber-600 font-semibold">{stats.nearly} shaky</span>
                    <span className="text-muted-foreground font-semibold">{stats.unseen} unseen</span>
                  </div>
                </div>
                <span className={cn("text-sm font-bold tabular-nums shrink-0", pctColor(pct))}>{pct}%</span>
              </div>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {elementLetters.map((letter) => {
                  const col = ELEMENT_COLORS[letter];
                  return col ? (
                    <span
                      key={letter}
                      className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                      style={{ background: col.bg, color: col.text, border: `1px solid ${col.border}` }}
                    >
                      {col.label.split(" / ")[0].split(" ")[0]}
                    </span>
                  ) : null;
                })}
              </div>

              <Link
                href={`/decks/${deck.id}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                Study this piece <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
