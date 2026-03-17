import { useState } from "react";
import { Link } from "wouter";
import { useEditableData } from "@/hooks/use-editable-data";
import { useCustomWL } from "@/hooks/use-custom-wl";
import { useStudyState } from "@/hooks/use-study-state";
import { useAppAuth } from "@/contexts/AuthContext";
import { ChevronRight, Headphones, Plus, Trash2, X, Check, LogIn } from "lucide-react";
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
  const { getDeckCompleteness } = useStudyState();
  const {
    customComposers,
    addComposer,
    deleteComposer,
    addPiece,
    deletePiece,
    isCustomComposer,
    isCustomPiece,
  } = useCustomWL();
  const { isAuthenticated, login } = useAppAuth();

  const allDecks = getAllDecks().filter((d) => d.type === "Wider Listening");

  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [selectedComposer, setSelectedComposer] = useState<string | null>(null);

  const [addingComposer, setAddingComposer] = useState(false);
  const [newComposerName, setNewComposerName] = useState("");

  const [addingPieceTo, setAddingPieceTo] = useState<string | null>(null);
  const [newPieceName, setNewPieceName] = useState("");

  const resetNav = () => {
    setSelectedCategory(null);
    setSelectedComposer(null);
    setAddingComposer(false);
    setNewComposerName("");
    setAddingPieceTo(null);
    setNewPieceName("");
  };

  // ── Step 1: Category grid ────────────────────────────────────────────
  if (!selectedCategory) {
    return (
      <div className="space-y-6">
        <header>
          <h1 className="text-2xl font-display font-bold">Wider Listening</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Comparison pieces for Question 6. Study key features to compare with your set works.
          </p>
        </header>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {CATEGORIES.map((cat) => {
            const decks = allDecks.filter((d) => d.category === cat);
            const composers = new Set(decks.map((d) => d.composer)).size;
            const avgPct =
              decks.length === 0
                ? 0
                : Math.round(
                    decks.reduce(
                      (a, d) => a + getDeckCompleteness(d.id, d.elements.length),
                      0
                    ) / decks.length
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
                    {composers} composer{composers !== 1 ? "s" : ""} · {decks.length} piece{decks.length !== 1 ? "s" : ""}
                  </p>
                  <div className="flex items-center gap-2 mt-3">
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

  // ── Step 2: Composer list ────────────────────────────────────────────
  const categoryDecks = allDecks.filter((d) => d.category === selectedCategory);
  const baseComposers = [...new Set(categoryDecks.map((d) => d.composer))];
  const customCatComposers = customComposers.filter((c) => c.category === selectedCategory);
  const allComposers = [
    ...baseComposers,
    ...customCatComposers
      .filter((c) => !baseComposers.includes(c.name))
      .map((c) => c.name),
  ];

  if (!selectedComposer) {
    return (
      <div className="space-y-6 max-w-3xl">
        <nav className="flex items-center gap-1.5 text-sm flex-wrap">
          <button
            onClick={resetNav}
            className="text-primary font-medium hover:underline"
          >
            Wider Listening
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />
          <span className="font-medium">{selectedCategory}</span>
        </nav>

        <header>
          <h1 className="text-2xl font-display font-bold">{selectedCategory}</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {CATEGORY_DESCRIPTIONS[selectedCategory]}
          </p>
        </header>

        <div className="space-y-3">
          {allComposers.map((composer) => {
            const composerDecks = categoryDecks.filter((d) => d.composer === composer);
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
            const customComp = customCatComposers.find((c) => c.name === composer);

            return (
              <div key={composer} className="relative">
                <button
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
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="w-24 h-1.5 bg-muted rounded-full overflow-hidden">
                        <div
                          className={cn("h-full rounded-full", pctBg(avgPct))}
                          style={{ width: `${avgPct}%` }}
                        />
                      </div>
                      <span className={cn("text-xs font-semibold", pctColor(avgPct))}>
                        {avgPct}%
                      </span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0 group-hover:text-primary transition-colors" />
                </button>

                {custom && customComp && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (
                        confirm(
                          `Delete ${composer} and all their pieces? This cannot be undone.`
                        )
                      ) {
                        deleteComposer(customComp.id);
                      }
                    }}
                    className="absolute top-3 right-10 p-1.5 rounded hover:bg-red-50 text-muted-foreground hover:text-destructive transition-colors"
                    title="Delete composer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            );
          })}

          {/* Add Composer */}
          {addingComposer ? (
            <div className="card-panel p-4 space-y-3 border-primary/30">
              <p className="text-sm font-semibold text-foreground">New composer / artist</p>
              <input
                autoFocus
                className="w-full border border-border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                placeholder="e.g. John Adams"
                value={newComposerName}
                onChange={(e) => setNewComposerName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && newComposerName.trim()) {
                    addComposer(newComposerName, selectedCategory);
                    setNewComposerName("");
                    setAddingComposer(false);
                  }
                  if (e.key === "Escape") {
                    setAddingComposer(false);
                    setNewComposerName("");
                  }
                }}
              />
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    if (newComposerName.trim()) {
                      addComposer(newComposerName, selectedCategory);
                      setNewComposerName("");
                      setAddingComposer(false);
                    }
                  }}
                  className="btn-primary text-xs flex items-center gap-1"
                >
                  <Check className="w-3 h-3" /> Save
                </button>
                <button
                  onClick={() => { setAddingComposer(false); setNewComposerName(""); }}
                  className="btn-secondary text-xs flex items-center gap-1"
                >
                  <X className="w-3 h-3" /> Cancel
                </button>
              </div>
            </div>
          ) : (
            <div>
              {!isAuthenticated && (
                <p className="text-xs text-muted-foreground mb-2 flex items-center gap-1.5">
                  <LogIn className="w-3.5 h-3.5" />
                  <button onClick={login} className="text-primary hover:underline font-medium">
                    Sign in
                  </button>
                  {" "}to save your additions across devices.
                </p>
              )}
              <button
                onClick={() => setAddingComposer(true)}
                className="w-full flex items-center gap-2 px-4 py-3 rounded-lg border border-dashed border-border text-sm text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
              >
                <Plus className="w-4 h-4" /> Add Composer
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ── Step 3: Piece list for selected composer ─────────────────────────
  const composerDecks = categoryDecks.filter((d) => d.composer === selectedComposer);
  const isThisComposerCustom = isCustomComposer(selectedComposer, selectedCategory);

  return (
    <div className="space-y-6 max-w-3xl">
      <nav className="flex items-center gap-1.5 text-sm flex-wrap">
        <button onClick={resetNav} className="text-primary font-medium hover:underline">
          Wider Listening
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />
        <button
          onClick={() => setSelectedComposer(null)}
          className="text-primary font-medium hover:underline"
        >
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

      <div className="space-y-3">
        {composerDecks.map((deck) => {
          const pct = getDeckCompleteness(deck.id, deck.elements.length);
          const shortTitle = deck.title.replace(`${deck.composer} – `, "");
          const custom = isCustomPiece(deck.id);

          return (
            <div key={deck.id} className="relative">
              <Link
                href={`/decks/${deck.id}`}
                className="card-panel card-hover block p-5 group"
              >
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
                    <p className="text-xs text-muted-foreground mt-1">
                      {deck.elements[0]?.features.length ?? 0} feature{(deck.elements[0]?.features.length ?? 0) !== 1 ? "s" : ""}
                    </p>
                    <div className="flex items-center gap-2 mt-2.5">
                      <div className="flex-1 h-1 bg-muted rounded-full overflow-hidden">
                        <div
                          className={cn("h-full rounded-full", pctBg(pct))}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className={cn("text-xs font-semibold", pctColor(pct))}>{pct}%</span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0 group-hover:text-primary transition-colors mt-0.5" />
                </div>
              </Link>

              {custom && (
                <button
                  onClick={() => {
                    if (
                      confirm(`Delete "${shortTitle}"? This cannot be undone.`)
                    ) {
                      deletePiece(deck.id);
                    }
                  }}
                  className="absolute top-3 right-10 p-1.5 rounded hover:bg-red-50 text-muted-foreground hover:text-destructive transition-colors z-10"
                  title="Delete piece"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          );
        })}

        {/* Add Piece */}
        {addingPieceTo === selectedComposer ? (
          <div className="card-panel p-4 space-y-3 border-primary/30">
            <p className="text-sm font-semibold text-foreground">New piece</p>
            <input
              autoFocus
              className="w-full border border-border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
              placeholder="e.g. The Planets — Mars"
              value={newPieceName}
              onChange={(e) => setNewPieceName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && newPieceName.trim()) {
                  addPiece(selectedComposer, selectedCategory, newPieceName);
                  setNewPieceName("");
                  setAddingPieceTo(null);
                }
                if (e.key === "Escape") {
                  setAddingPieceTo(null);
                  setNewPieceName("");
                }
              }}
            />
            <p className="text-xs text-muted-foreground">
              Add features to this piece via Edit Cards after saving.
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  if (newPieceName.trim()) {
                    addPiece(selectedComposer, selectedCategory, newPieceName);
                    setNewPieceName("");
                    setAddingPieceTo(null);
                  }
                }}
                className="btn-primary text-xs flex items-center gap-1"
              >
                <Check className="w-3 h-3" /> Save
              </button>
              <button
                onClick={() => { setAddingPieceTo(null); setNewPieceName(""); }}
                className="btn-secondary text-xs flex items-center gap-1"
              >
                <X className="w-3 h-3" /> Cancel
              </button>
            </div>
          </div>
        ) : (
          <div>
            {!isAuthenticated && (
              <p className="text-xs text-muted-foreground mb-2 flex items-center gap-1.5">
                <LogIn className="w-3.5 h-3.5" />
                <button onClick={login} className="text-primary hover:underline font-medium">
                  Sign in
                </button>
                {" "}to save your additions across devices.
              </p>
            )}
            <button
              onClick={() => setAddingPieceTo(selectedComposer)}
              className="w-full flex items-center gap-2 px-4 py-3 rounded-lg border border-dashed border-border text-sm text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
            >
              <Plus className="w-4 h-4" /> Add Piece
            </button>
          </div>
        )}

        {/* If this is an all-custom composer with no pieces yet, show a prompt */}
        {isThisComposerCustom && composerDecks.length === 0 && addingPieceTo !== selectedComposer && (
          <p className="text-sm text-center text-muted-foreground py-4">
            No pieces yet — add one above.
          </p>
        )}
      </div>
    </div>
  );
}
