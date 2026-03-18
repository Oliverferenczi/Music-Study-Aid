import { useState } from "react";
import { Link } from "wouter";
import { useEditableData } from "@/hooks/use-editable-data";
import { useCustomWL } from "@/hooks/use-custom-wl";
import { useStudyState } from "@/hooks/use-study-state";
import { ChevronRight, Headphones } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Deck } from "@/data/flashcardData";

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

const PERIOD_ORDER = ["Baroque", "Classical", "Romantic", "20th Century", "Contemporary"];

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

function matchesFilters(deck: Deck, relatesTo: string | null, period: string | null): boolean {
  if (relatesTo && deck.relatesTo !== relatesTo) return false;
  if (period && deck.period !== period) return false;
  return true;
}

interface FilterTagRowProps {
  label: string;
  tags: string[];
  selected: string | null;
  onSelect: (tag: string | null) => void;
}

function FilterTagRow({ label, tags, selected, onSelect }: FilterTagRowProps) {
  if (tags.length === 0) return null;
  return (
    <div className="flex items-start gap-3">
      <span className="text-[11px] font-semibold text-muted-foreground shrink-0 mt-1 uppercase tracking-wide w-16">
        {label}
      </span>
      <div className="flex flex-wrap gap-1.5">
        <button
          onClick={() => onSelect(null)}
          className={cn(
            "px-2.5 py-1 rounded-full text-xs font-medium transition-colors",
            selected === null
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
          )}
        >
          All
        </button>
        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => onSelect(selected === tag ? null : tag)}
            className={cn(
              "px-2.5 py-1 rounded-full text-xs font-medium transition-colors",
              selected === tag
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
            )}
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function WiderListening() {
  const { getAllDecks } = useEditableData();
  const { getDeckCompleteness } = useStudyState();
  const { customComposers, customTags, isCustomComposer, isCustomPiece } = useCustomWL();

  const allDecks = getAllDecks().filter((d) => d.type === "Wider Listening");

  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [selectedComposer, setSelectedComposer] = useState<string | null>(null);
  const [filterRelatesTo, setFilterRelatesTo] = useState<string | null>(null);
  const [filterPeriod, setFilterPeriod] = useState<string | null>(null);

  // Derive unique tag values from actual deck data, merged with any user-created tags
  const dataRelatesTo = [...new Set(allDecks.map((d) => d.relatesTo).filter(Boolean) as string[])].sort();
  const allRelatesToTags = [...new Set([...dataRelatesTo, ...(customTags?.relatesTo ?? [])])].sort();

  const dataPeriodsSet = new Set(allDecks.map((d) => d.period).filter(Boolean) as string[]);
  const customPeriodSet = new Set(customTags?.period ?? []);
  const allPeriodTags = PERIOD_ORDER.filter((p) => dataPeriodsSet.has(p) || customPeriodSet.has(p));
  // Append any custom periods that aren't in PERIOD_ORDER
  const extraCustomPeriods = (customTags?.period ?? []).filter((p) => !PERIOD_ORDER.includes(p));
  const finalPeriodTags = [...allPeriodTags, ...extraCustomPeriods];

  const isFiltering = filterRelatesTo !== null || filterPeriod !== null;

  const resetNav = () => {
    setSelectedCategory(null);
    setSelectedComposer(null);
  };

  const filterBar = (
    <div className="card-panel p-3 space-y-2">
      <FilterTagRow
        label="Relates to"
        tags={allRelatesToTags}
        selected={filterRelatesTo}
        onSelect={setFilterRelatesTo}
      />
      <FilterTagRow
        label="Period"
        tags={finalPeriodTags}
        selected={filterPeriod}
        onSelect={setFilterPeriod}
      />
    </div>
  );

  // ── Level 1: Category grid ───────────────────────────────────────────
  if (!selectedCategory) {
    return (
      <div className="space-y-4">
        <header>
          <h1 className="text-2xl font-display font-bold">Wider Listening</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Comparison pieces for Question 6. Study key features to compare with your set works.
          </p>
        </header>

        {filterBar}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {CATEGORIES.map((cat) => {
            const catDecks = allDecks.filter((d) => d.category === cat);
            const filteredCatDecks = catDecks.filter((d) => matchesFilters(d, filterRelatesTo, filterPeriod));
            if (isFiltering && filteredCatDecks.length === 0) return null;
            const displayDecks = isFiltering ? filteredCatDecks : catDecks;
            const composers = new Set(displayDecks.map((d) => d.composer)).size;
            const avgPct =
              displayDecks.length === 0
                ? 0
                : Math.round(
                    displayDecks.reduce((a, d) => a + getDeckCompleteness(d.id, d.elements.length), 0) /
                      displayDecks.length
                  );
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className="card-panel card-hover text-left p-5 group flex items-center gap-4"
              >
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                    {cat}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {composers} composer{composers !== 1 ? "s" : ""} · {displayDecks.length} piece{displayDecks.length !== 1 ? "s" : ""}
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

        {isFiltering && (
          <p className="text-xs text-center text-muted-foreground">
            Showing pieces matching current filters.{" "}
            <button
              className="text-primary hover:underline font-medium"
              onClick={() => { setFilterRelatesTo(null); setFilterPeriod(null); }}
            >
              Clear filters
            </button>
          </p>
        )}

        <div className="card-panel p-5 bg-muted/30">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">Tip: </span>
            For Question 6, compare specific musical features — not just the piece name.
            Focus on similarities and differences in texture, harmony, structure and instrumentation.
          </p>
        </div>
      </div>
    );
  }

  // ── Level 2: Composer list ───────────────────────────────────────────
  const categoryDecks = allDecks.filter((d) => d.category === selectedCategory);
  const filteredCategoryDecks = categoryDecks.filter((d) => matchesFilters(d, filterRelatesTo, filterPeriod));

  const baseComposers = [...new Set(categoryDecks.map((d) => d.composer))];
  const customCatComposers = customComposers.filter((c) => c.category === selectedCategory);

  const allComposers = [
    ...baseComposers,
    ...customCatComposers.filter((c) => !baseComposers.includes(c.name)).map((c) => c.name),
  ];

  // When filtering, only show composers with at least one matching piece
  const visibleComposers = isFiltering
    ? allComposers.filter((composer) => filteredCategoryDecks.some((d) => d.composer === composer))
    : allComposers;

  if (!selectedComposer) {
    return (
      <div className="space-y-4 max-w-3xl">
        <nav className="flex items-center gap-1.5 text-sm flex-wrap">
          <button onClick={resetNav} className="text-primary font-medium hover:underline">
            Wider Listening
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />
          <span className="font-medium">{selectedCategory}</span>
        </nav>
        <header>
          <h1 className="text-2xl font-display font-bold">{selectedCategory}</h1>
          <p className="text-sm text-muted-foreground mt-1">{CATEGORY_DESCRIPTIONS[selectedCategory]}</p>
        </header>

        {filterBar}

        <div className="space-y-3">
          {visibleComposers.map((composer) => {
            const composerDecks = (isFiltering ? filteredCategoryDecks : categoryDecks).filter(
              (d) => d.composer === composer
            );
            const avgPct =
              composerDecks.length === 0
                ? 0
                : Math.round(
                    composerDecks.reduce(
                      (a, d) => a + getDeckCompleteness(d.id, d.elements.length),
                      0
                    ) / composerDecks.length
                  );
            const custom = isCustomComposer(composer, selectedCategory);
            return (
              <button
                key={composer}
                onClick={() => setSelectedComposer(composer)}
                className="card-panel card-hover text-left p-5 w-full group flex items-center gap-4"
              >
                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center shrink-0 group-hover:bg-muted/80 transition-colors">
                  <Headphones className="w-5 h-5 text-muted-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                      {composer}
                    </h3>
                    {custom && (
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-primary/10 text-primary">
                        My addition
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {composerDecks.length} piece{composerDecks.length !== 1 ? "s" : ""}
                    {isFiltering && composerDecks.length !== categoryDecks.filter((d) => d.composer === composer).length
                      ? ` (${categoryDecks.filter((d) => d.composer === composer).length} total)`
                      : ""}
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
          {visibleComposers.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-8">
              {isFiltering ? "No composers match the current filters." : "No composers yet. Add one via Edit Cards."}
            </p>
          )}
        </div>
      </div>
    );
  }

  // ── Level 3: Piece list ──────────────────────────────────────────────
  const allComposerDecks = categoryDecks.filter((d) => d.composer === selectedComposer);
  const composerDecks = isFiltering
    ? filteredCategoryDecks.filter((d) => d.composer === selectedComposer)
    : allComposerDecks;

  return (
    <div className="space-y-4 max-w-3xl">
      <nav className="flex items-center gap-1.5 text-sm flex-wrap">
        <button onClick={resetNav} className="text-primary font-medium hover:underline">
          Wider Listening
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />
        <button onClick={() => setSelectedComposer(null)} className="text-primary font-medium hover:underline">
          {selectedCategory}
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />
        <span className="font-medium">{selectedComposer}</span>
      </nav>

      <header>
        <p className="section-label mb-1">{selectedCategory}</p>
        <h1 className="text-2xl font-display font-bold">{selectedComposer}</h1>
        <p className="text-sm text-muted-foreground mt-1">Select a piece to study.</p>
      </header>

      {filterBar}

      <div className="space-y-3">
        {composerDecks.map((deck) => {
          const pct = getDeckCompleteness(deck.id, deck.elements.length);
          const shortTitle = deck.title.replace(`${deck.composer} – `, "");
          const custom = isCustomPiece(deck.id);
          return (
            <Link key={deck.id} href={`/decks/${deck.id}`} className="card-panel card-hover block p-5 group">
              <div className="flex items-start gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-semibold group-hover:text-primary transition-colors leading-snug">
                      {shortTitle}
                    </h3>
                    {custom && (
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-primary/10 text-primary">
                        My addition
                      </span>
                    )}
                  </div>
                  {(deck.relatesTo || deck.period) && (
                    <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
                      {deck.relatesTo && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground">
                          {deck.relatesTo}
                        </span>
                      )}
                      {deck.period && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground">
                          {deck.period}
                        </span>
                      )}
                    </div>
                  )}
                  <p className="text-xs text-muted-foreground mt-1">
                    {deck.elements[0]?.features.length ?? 0} feature{(deck.elements[0]?.features.length ?? 0) !== 1 ? "s" : ""}
                  </p>
                  <div className="flex items-center gap-2 mt-2.5">
                    <div className="flex-1 h-1 bg-muted rounded-full overflow-hidden">
                      <div className={cn("h-full rounded-full", pctBg(pct))} style={{ width: `${pct}%` }} />
                    </div>
                    <span className={cn("text-xs font-semibold", pctColor(pct))}>{pct}%</span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0 group-hover:text-primary transition-colors mt-0.5" />
              </div>
            </Link>
          );
        })}
        {composerDecks.length === 0 && (
          <p className="text-sm text-muted-foreground text-center py-8">
            {isFiltering ? "No pieces match the current filters." : "No pieces yet. Add pieces via Edit Cards."}
          </p>
        )}
      </div>
    </div>
  );
}
