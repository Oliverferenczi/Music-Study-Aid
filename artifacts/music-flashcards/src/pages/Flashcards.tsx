import { useState, Component, type ReactNode } from "react";
import { Helmet } from "react-helmet-async";
import { useLocation } from "wouter";
import { useEditableData } from "@/hooks/use-editable-data";
import { useCustomWL } from "@/hooks/use-custom-wl";
import { useStudyState } from "@/hooks/use-study-state";
import { ELEMENT_COLORS } from "@/data/flashcardData";
import type { Deck } from "@/data/flashcardData";
import { ChevronDown, ChevronRight, Shuffle, AlignJustify, Repeat2 } from "lucide-react";
import { cn } from "@/lib/utils";
import Edit from "@/pages/Edit";

const WL_CATEGORY_ORDER = [
  "Vocal Music",
  "Instrumental Music",
  "Film Music",
  "Popular Music & Jazz",
  "Fusions",
  "New Directions",
];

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

// ── Set Works accordion tab ───────────────────────────────────────────

type StudyMode = "memory" | "linear" | "spaced";

function SetWorksTab() {
  const { getAllDecks } = useEditableData();
  const { getDeckCompleteness } = useStudyState();
  const [, setLocation] = useLocation();

  const setWorkDecks = getAllDecks().filter((d) => d.type === "Set Work");

  const composers = [...new Set(setWorkDecks.map((d) => d.composer))];

  const [openComposer, setOpenComposer] = useState<string | null>(null);
  const [selected, setSelected] = useState<Record<string, string[]>>({});
  const [mode, setMode] = useState<StudyMode>("memory");

  const getSelected = (composer: string, decks: Deck[]) =>
    selected[composer] ?? decks.map((d) => d.id);

  const toggleDeck = (composer: string, deckId: string, allIds: string[]) => {
    const cur = getSelected(composer, []);
    const next = cur.includes(deckId) ? cur.filter((x) => x !== deckId) : [...cur, deckId];
    setSelected((s) => ({ ...s, [composer]: next }));
  };

  const toggleAll = (composer: string, decks: Deck[]) => {
    const cur = getSelected(composer, decks);
    const next = cur.length === decks.length ? [] : decks.map((d) => d.id);
    setSelected((s) => ({ ...s, [composer]: next }));
  };

  const startStudy = (composer: string, decks: Deck[]) => {
    const ids = getSelected(composer, decks);
    if (ids.length === 0) return;
    const elements = decks[0]?.elements.map((e) => e.letter).join(",") ?? "";
    setLocation(
      `/study-session?decks=${ids.join(",")}&elements=${elements}&mode=${mode}&type=set`
    );
  };

  const MODES: { id: StudyMode; label: string; icon: typeof Shuffle }[] = [
    { id: "memory", label: "Memory", icon: Shuffle },
    { id: "linear", label: "Linear", icon: AlignJustify },
    { id: "spaced", label: "Spaced", icon: Repeat2 },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">Select pieces, then start studying.</p>
        <div className="flex items-center gap-1 bg-muted rounded-lg p-1">
          {MODES.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setMode(id)}
              className={cn(
                "flex items-center gap-1 px-2.5 py-1 rounded text-xs font-medium transition-colors",
                mode === id
                  ? "bg-white text-primary shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon className="w-3 h-3" />
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-start">
        {composers.map((composer) => {
          const composerDecks = setWorkDecks.filter((d) => d.composer === composer);
          const avgPct =
            composerDecks.length === 0
              ? 0
              : Math.round(
                  composerDecks.reduce(
                    (a, d) => a + getDeckCompleteness(d.id, d.elements.length),
                    0
                  ) / composerDecks.length
                );
          const isOpen = openComposer === composer;
          const curSelected = getSelected(composer, composerDecks);
          const category = composerDecks[0]?.category;

          return (
            <div key={composer} className="card-panel overflow-hidden">
              <button
                onClick={() => setOpenComposer(isOpen ? null : composer)}
                className="w-full flex items-center gap-3 p-4 text-left hover:bg-muted/30 transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-foreground">{composer}</span>
                    <span className="text-[10px] text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
                      {category}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-1.5">
                    <div className="w-24 h-1.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className={cn("h-full rounded-full", pctBg(avgPct))}
                        style={{ width: `${avgPct}%` }}
                      />
                    </div>
                    <span className={cn("text-xs font-semibold", pctColor(avgPct))}>
                      {avgPct}%
                    </span>
                    <span className="text-xs text-muted-foreground">
                      · {composerDecks.length} piece{composerDecks.length !== 1 ? "s" : ""}
                    </span>
                  </div>
                </div>
                {isOpen ? (
                  <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0" />
                )}
              </button>

              {isOpen && (
                <div className="border-t border-border px-4 pb-4 pt-3 space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                      Select pieces
                    </p>
                    <button
                      onClick={() => toggleAll(composer, composerDecks)}
                      className="text-xs text-primary hover:underline font-medium"
                    >
                      {curSelected.length === composerDecks.length ? "Deselect all" : "Select all"}
                    </button>
                  </div>

                  <div className="space-y-2">
                    {composerDecks.map((deck) => {
                      const shortTitle = deck.title.replace(`${deck.composer} – `, "");
                      const pct = getDeckCompleteness(deck.id, deck.elements.length);
                      const checked = curSelected.includes(deck.id);
                      return (
                        <label
                          key={deck.id}
                          className={cn(
                            "flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all",
                            checked
                              ? "border-primary/40 bg-primary/4"
                              : "border-border hover:border-border/80"
                          )}
                        >
                          <div
                            className={cn(
                              "w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors",
                              checked ? "bg-primary border-primary" : "border-border"
                            )}
                          >
                            {checked && (
                              <svg
                                className="w-3 h-3 text-white"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={3}
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M5 13l4 4L19 7"
                                />
                              </svg>
                            )}
                          </div>
                          <input
                            type="checkbox"
                            className="sr-only"
                            checked={checked}
                            onChange={() =>
                              toggleDeck(composer, deck.id, composerDecks.map((d) => d.id))
                            }
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-foreground">{shortTitle}</p>
                            <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                              {deck.elements.map((el) => {
                                const col = ELEMENT_COLORS[el.letter];
                                return (
                                  <span
                                    key={el.letter}
                                    className="inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-bold"
                                    style={{ backgroundColor: col?.bg, color: col?.text }}
                                  >
                                    {el.letter}
                                  </span>
                                );
                              })}
                            </div>
                          </div>
                          <span className={cn("text-xs font-semibold shrink-0", pctColor(pct))}>
                            {pct}%
                          </span>
                        </label>
                      );
                    })}
                  </div>

                  <button
                    onClick={() => startStudy(composer, composerDecks)}
                    disabled={curSelected.length === 0}
                    className="w-full btn-primary disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    Start Studying ({curSelected.length} piece
                    {curSelected.length !== 1 ? "s" : ""})
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Wider Listening tab ───────────────────────────────────────────────

function FilterPill({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "px-2 py-0.5 rounded-full text-[11px] font-medium transition-colors whitespace-nowrap",
        active
          ? "bg-primary text-primary-foreground"
          : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
      )}
    >
      {label}
    </button>
  );
}

function WiderListeningTab() {
  const { getAllDecks } = useEditableData();
  const { customTags } = useCustomWL();
  const { getDeckCompleteness } = useStudyState();
  const [, setLocation] = useLocation();

  const allWLDecks = getAllDecks().filter((d) => d.type === "Wider Listening");

  const [filterRelatesTo, setFilterRelatesTo] = useState<string | null>(null);
  const [filterPeriod, setFilterPeriod] = useState<string | null>(null);
  const [filterOpen, setFilterOpen] = useState(false);
  
  const getSavedWLMode = () => {
    try {
      const saved = localStorage.getItem("wl-study-mode");
      if (saved === "linear" || saved === "spaced") return saved;
    } catch {}
    return "memory";
  };
  const [mode, setMode] = useState<StudyMode>(getSavedWLMode());
  
  const handleModeChange = (newMode: StudyMode) => {
    setMode(newMode);
    try {
      localStorage.setItem("wl-study-mode", newMode);
    } catch {}
  };

  const dataRelatesTo = [...new Set(allWLDecks.map((d) => d.relatesTo).filter(Boolean) as string[])].sort();
  const allRelatesToTags = [...new Set([...dataRelatesTo, ...(customTags?.relatesTo ?? [])])].sort();
  const dataPeriodsSet = new Set(allWLDecks.map((d) => d.period).filter(Boolean) as string[]);
  const allPeriodTags = PERIOD_ORDER.filter((p) => dataPeriodsSet.has(p));
  const extraPeriods = (customTags?.period ?? []).filter((p) => !PERIOD_ORDER.includes(p));
  const finalPeriodTags = [...allPeriodTags, ...extraPeriods];

  const isFiltering = filterRelatesTo !== null || filterPeriod !== null;

  const startCategory = (cat: string, decks: Deck[]) => {
    if (decks.length === 0) return;
    const deckIds = decks.map((d) => d.id).join(",");
    setLocation(`/study-session?decks=${deckIds}&type=wl&mode=${mode}`);
  };

  const WL_MODES: { id: StudyMode; label: string; icon: typeof Shuffle }[] = [
    { id: "memory", label: "Memory", icon: Shuffle },
    { id: "linear", label: "Linear", icon: AlignJustify },
    { id: "spaced", label: "Spaced", icon: Repeat2 },
  ];

  return (
    <div className="space-y-4">
      {/* Mode selector */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">Choose a mode, then tap a category to begin.</p>
        <div className="flex items-center gap-1 bg-muted rounded-lg p-1">
          {WL_MODES.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => handleModeChange(id)}
              className={cn(
                "flex items-center gap-1 px-2.5 py-1 rounded text-xs font-medium transition-colors",
                mode === id
                  ? "bg-white text-primary shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon className="w-3 h-3" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Compact filter toggle */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setFilterOpen((f) => !f)}
          className={cn(
            "flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border transition-colors",
            isFiltering
              ? "border-primary text-primary bg-primary/5"
              : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
          )}
        >
          <ChevronDown className={cn("w-3 h-3 transition-transform duration-150", filterOpen && "rotate-180")} />
          Filter
          {isFiltering && (
            <span className="ml-0.5 inline-flex items-center justify-center bg-primary text-white rounded-full w-4 h-4 text-[10px] font-bold">
              {[filterRelatesTo, filterPeriod].filter(Boolean).length}
            </span>
          )}
        </button>
        {isFiltering && (
          <button
            onClick={() => { setFilterRelatesTo(null); setFilterPeriod(null); setFilterOpen(false); }}
            className="text-xs text-muted-foreground hover:text-primary font-medium transition-colors"
          >
            Clear filters
          </button>
        )}
      </div>

      {filterOpen && (
        <div className="card-panel p-3 space-y-1.5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide w-14 shrink-0">
              Relates to
            </span>
            <div className="flex flex-wrap gap-1">
              <FilterPill label="All" active={filterRelatesTo === null} onClick={() => setFilterRelatesTo(null)} />
              {allRelatesToTags.map((t) => (
                <FilterPill
                  key={t}
                  label={t}
                  active={filterRelatesTo === t}
                  onClick={() => setFilterRelatesTo(filterRelatesTo === t ? null : t)}
                />
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide w-14 shrink-0">
              Period
            </span>
            <div className="flex flex-wrap gap-1">
              <FilterPill label="All" active={filterPeriod === null} onClick={() => setFilterPeriod(null)} />
              {finalPeriodTags.map((t) => (
                <FilterPill
                  key={t}
                  label={t}
                  active={filterPeriod === t}
                  onClick={() => setFilterPeriod(filterPeriod === t ? null : t)}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Category grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {[...WL_CATEGORY_ORDER.filter((c) => allWLDecks.some((d) => d.category === c)),
          ...[...new Set(allWLDecks.map((d) => d.category))].filter((c) => !WL_CATEGORY_ORDER.includes(c))
        ].map((cat) => {
          const catDecks = allWLDecks.filter((d) => d.category === cat);
          const filteredDecks = catDecks.filter((d) =>
            matchesFilters(d, filterRelatesTo, filterPeriod)
          );
          if (isFiltering && filteredDecks.length === 0) return null;
          const displayDecks = isFiltering ? filteredDecks : catDecks;
          const composers = new Set(displayDecks.map((d) => d.composer)).size;
          const avgPct =
            displayDecks.length === 0
              ? 0
              : Math.round(
                  displayDecks.reduce(
                    (a, d) => a + getDeckCompleteness(d.id, d.elements.length),
                    0
                  ) / displayDecks.length
                );

          return (
            <button
              key={cat}
              onClick={() => startCategory(cat, displayDecks)}
              disabled={displayDecks.length === 0}
              className="card-panel card-hover text-left p-4 group flex items-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors text-sm">
                  {cat}
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {composers} composer{composers !== 1 ? "s" : ""} · {displayDecks.length} piece{displayDecks.length !== 1 ? "s" : ""}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                    <div
                      className={cn("h-full rounded-full", pctBg(avgPct))}
                      style={{ width: `${avgPct}%` }}
                    />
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
          Showing categories matching your filters.
        </p>
      )}
    </div>
  );
}

// ── Error boundary for Edit ───────────────────────────────────────────

class EditErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="card-panel p-6 text-center space-y-3">
          <p className="font-semibold text-foreground">Something went wrong loading Edit Cards.</p>
          <p className="text-sm text-muted-foreground">Try refreshing the page.</p>
          <button
            className="btn-primary text-sm"
            onClick={() => this.setState({ hasError: false })}
          >
            Retry
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// ── Main Flashcards page ──────────────────────────────────────────────

type Tab = "set-works" | "wider-listening" | "edit";

const TABS: { id: Tab; label: string }[] = [
  { id: "set-works", label: "Set Works" },
  { id: "wider-listening", label: "Wider Listening" },
  { id: "edit", label: "Edit Cards" },
];

function getInitialTab(): Tab {
  const params = new URLSearchParams(window.location.search);
  const t = params.get("tab");
  if (t === "wl" || t === "wider-listening") return "wider-listening";
  if (t === "edit") return "edit";
  return "set-works";
}

export default function Flashcards() {
  const [tab, setTab] = useState<Tab>(getInitialTab);

  const helmetTitle =
    tab === "wider-listening"
      ? "Wider Listening Flashcards | A-Level Music"
      : "Set Works Flashcards | A-Level Music Revision";
  const helmetDesc =
    tab === "wider-listening"
      ? "Prepare Edexcel A-Level Music Q6 with wider listening comparison flashcards. All 6 categories with DR T SMITH analysis for each piece — free and fully customisable."
      : "Revise all 13 Edexcel A-Level Music set works with DR T SMITH interactive flashcards. Covers Dynamics, Rhythm, Tonality, Structure, Melody, Instrumentation, Texture and Harmony.";

  return (
    <div className="space-y-5">
      <Helmet>
        <title>{helmetTitle}</title>
        <meta name="description" content={helmetDesc} />
        <link rel="canonical" href="https://alevelmusicrevision.uk/flashcards" />
      </Helmet>
      <header>
        <h1 className="text-2xl font-display font-bold">Flashcards</h1>
        <p className="text-sm text-muted-foreground mt-1">Study, browse and edit your flashcard content.</p>
      </header>

      {/* Tab bar */}
      <div className="flex gap-0.5 border-b border-border">
        {TABS.map(({ id, label }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={cn(
              "px-4 py-2.5 text-sm font-medium border-b-2 -mb-px transition-colors",
              tab === id
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "set-works" && <SetWorksTab />}
      {tab === "wider-listening" && <WiderListeningTab />}
      {tab === "edit" && <EditErrorBoundary><Edit /></EditErrorBoundary>}
    </div>
  );
}
