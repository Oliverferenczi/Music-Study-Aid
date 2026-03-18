import { useState } from "react";
import { useRoute, useLocation } from "wouter";
import { useEditableData } from "@/hooks/use-editable-data";
import { useStudyState } from "@/hooks/use-study-state";
import { ChevronRight, Shuffle, AlignJustify, Repeat2, FlaskConical } from "lucide-react";
import { cn } from "@/lib/utils";

type StudyMode = "memory" | "linear" | "spaced";

export default function DeckSetup() {
  const [, params] = useRoute("/decks/:id");
  const [, setLocation] = useLocation();
  const { getDeck } = useEditableData();
  const { getDeckStats, getCardRating } = useStudyState();
  const deck = getDeck(params?.id ?? "");

  const isWL = deck?.type === "Wider Listening";

  const [mode, setMode] = useState<StudyMode>("memory");
  const [selectedElements, setSelectedElements] = useState<string[]>(
    deck ? deck.elements.map((e) => e.letter) : []
  );

  if (!deck) return <div className="text-center py-20 text-muted-foreground">Deck not found.</div>;

  const stats = getDeckStats(deck.id, deck.elements.length);

  const toggleEl = (letter: string) => {
    setSelectedElements((prev) =>
      prev.includes(letter) ? prev.filter((l) => l !== letter) : [...prev, letter]
    );
  };

  const start = () => {
    const q = new URLSearchParams();
    q.set("elements", selectedElements.join(","));
    q.set("mode", mode);
    setLocation(`/study/${deck.id}?${q.toString()}`);
  };

  const modes: { id: StudyMode; label: string; desc: string; icon: typeof Shuffle }[] = [
    { id: "memory", label: "Memory", desc: "Cards in random order. Go through each once.", icon: Shuffle },
    { id: "linear", label: "Linear", desc: "Cards in element order D→R→T→S→M→I→T→T→H→C.", icon: AlignJustify },
    { id: "spaced", label: "Spaced", desc: "Uncertain cards repeat until you're confident.", icon: Repeat2 },
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Breadcrumb */}
      <button onClick={() => setLocation(isWL ? "/flashcards?tab=wl" : "/flashcards")} className="text-sm text-primary hover:underline font-medium flex items-center gap-1">
        Back
      </button>

      {/* Title */}
      <div className="card-panel p-6">
        <p className="section-label mb-1">{deck.composer}</p>
        <h1 className="text-xl font-display font-bold leading-snug">
          {deck.title.replace(`${deck.composer} – `, "")}
        </h1>
        <div className="flex gap-4 mt-4 text-sm">
          <span className="text-emerald-600 font-semibold">{stats.confident} confident</span>
          <span className="text-amber-600 font-semibold">{stats.nearly} shaky</span>
          <span className="text-muted-foreground font-semibold">{stats.unseen} unseen</span>
        </div>
      </div>

      {/* Mode selection — only shown for Set Works */}
      {!isWL && (
        <div>
          <p className="section-label mb-3">Practice Mode</p>
          <div className="grid grid-cols-3 gap-3">
            {modes.map(({ id, label, desc, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setMode(id)}
                className={cn(
                  "card-panel p-4 text-left transition-all",
                  mode === id ? "border-primary ring-1 ring-primary" : "hover:border-primary/40"
                )}
              >
                <Icon className={cn("w-4 h-4 mb-2", mode === id ? "text-primary" : "text-muted-foreground")} />
                <p className={cn("font-semibold text-sm", mode === id ? "text-primary" : "text-foreground")}>{label}</p>
                <p className="text-[11px] text-muted-foreground mt-1 leading-snug">{desc}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Element selection — only shown for Set Works */}
      {!isWL && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <p className="section-label">Elements to Study</p>
            <button
              onClick={() =>
                setSelectedElements(
                  selectedElements.length === deck.elements.length ? [] : deck.elements.map((e) => e.letter)
                )
              }
              className="text-xs text-primary hover:underline font-medium"
            >
              {selectedElements.length === deck.elements.length ? "Deselect all" : "Select all"}
            </button>
          </div>
          <div className="space-y-2">
            {deck.elements.map((el) => {
              const selected = selectedElements.includes(el.letter);
              const rating = getCardRating(deck.id, el.letter);
              const ratingLabel: Record<string, string> = {
                confident: "Confident",
                nearly: "Shaky",
                notyet: "Not Yet",
                unseen: "Unseen",
              };
              const ratingColor: Record<string, string> = {
                confident: "text-emerald-600",
                nearly: "text-amber-600",
                notyet: "text-orange-500",
                unseen: "text-muted-foreground",
              };
              return (
                <button
                  key={el.letter}
                  onClick={() => toggleEl(el.letter)}
                  className={cn(
                    "w-full flex items-center gap-3 p-3.5 rounded-lg border text-left transition-all",
                    selected ? "border-primary/40 bg-primary/4" : "border-border bg-white hover:border-border/80"
                  )}
                >
                  <div className="w-5 h-5 rounded flex items-center justify-center text-[10px] font-bold shrink-0 bg-muted text-muted-foreground">
                    {el.letter}
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-sm font-medium text-foreground">{el.element}</span>
                    <span className="text-xs text-muted-foreground ml-2">· {el.features.length} features</span>
                  </div>
                  <span className={cn("text-xs font-semibold", ratingColor[rating])}>{ratingLabel[rating]}</span>
                  <div className={cn("w-4 h-4 rounded border flex items-center justify-center shrink-0",
                    selected ? "bg-primary border-primary" : "border-border"
                  )}>
                    {selected && <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* WL info panel */}
      {isWL && (
        <div className="card-panel p-5 bg-muted/30">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">Wider Listening mode: </span>
            All key features for this piece are shown on a single card. Read them, then write them back from memory and rate yourself.
          </p>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3">
        <button
          onClick={start}
          disabled={selectedElements.length === 0}
          className="flex-1 btn-primary disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isWL ? "Start Studying" : `Start ${mode === "memory" ? "Memory" : mode === "linear" ? "Linear" : "Spaced"} Practice`}
          <ChevronRight className="w-4 h-4" />
        </button>
        <button
          onClick={() => setLocation(`/test/${deck.id}`)}
          className="btn-secondary flex items-center gap-2"
        >
          <FlaskConical className="w-4 h-4" />
          Test
        </button>
      </div>
    </div>
  );
}
