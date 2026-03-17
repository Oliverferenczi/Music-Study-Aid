import { useState } from "react";
import { useRoute, useLocation } from "wouter";
import { useEditableData } from "@/hooks/use-editable-data";
import { useStudyState, type CardRating } from "@/hooks/use-study-state";
import { type ElementData } from "@/data/flashcardData";
import { CheckCircle2, ChevronRight, Eye, PenLine, RotateCcw, Flag } from "lucide-react";

type Phase = "learn" | "recall" | "result";

function buildQueue(elements: ElementData[], selectedLetters: string[], mode: string): ElementData[] {
  const filtered = elements.filter((e) => selectedLetters.includes(e.letter));
  if (mode === "linear") return [...filtered];
  const arr = [...filtered];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function Study() {
  const [, params] = useRoute("/study/:id");
  const [, setLocation] = useLocation();
  const { getDeck } = useEditableData();
  const { rateCard, getCardRating } = useStudyState();

  const deck = getDeck(params?.id ?? "");
  const searchParams = new URLSearchParams(window.location.search);
  const selectedLetters = (searchParams.get("elements") ?? "").split(",").filter(Boolean);
  const mode = (searchParams.get("mode") ?? "memory") as string;

  const isWL = deck?.type === "Wider Listening";

  const [queue, setQueue] = useState<ElementData[]>(() =>
    deck ? buildQueue(deck.elements, selectedLetters, mode) : []
  );
  const [cardIndex, setCardIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("learn");
  const [userAnswer, setUserAnswer] = useState("");
  const [done, setDone] = useState(false);

  if (!deck) return <div className="text-center py-20 text-muted-foreground">Deck not found.</div>;
  if (done || queue.length === 0) {
    return (
      <div className="max-w-xl mx-auto text-center space-y-6 py-16">
        <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8 text-emerald-600" />
        </div>
        <div>
          <h2 className="text-2xl font-display font-bold text-foreground">Session Complete</h2>
          <p className="text-muted-foreground mt-2">
            You worked through {queue.length} {isWL ? "piece" : "element"}{queue.length !== 1 ? "s" : ""}.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button onClick={() => setLocation(`/decks/${deck.id}`)} className="btn-secondary">
            Back to Setup
          </button>
          <button onClick={() => {
            const fresh = buildQueue(deck.elements, selectedLetters, mode);
            setQueue(fresh);
            setCardIndex(0);
            setPhase("learn");
            setUserAnswer("");
            setDone(false);
          }} className="btn-primary flex items-center gap-2">
            <RotateCcw className="w-4 h-4" /> Study Again
          </button>
        </div>
      </div>
    );
  }

  const card = queue[cardIndex];

  const goNext = (rating: CardRating) => {
    rateCard(deck.id, card.letter, rating);

    if (!isWL && mode === "spaced" && (rating === "nearly" || rating === "notyet")) {
      const insertAt = Math.min(cardIndex + (rating === "notyet" ? 2 : 4), queue.length);
      const newQueue = [...queue];
      newQueue.splice(insertAt, 0, card);
      setQueue(newQueue);
    }

    setPhase("learn");
    setUserAnswer("");

    if (cardIndex + 1 >= queue.length) {
      setDone(true);
    } else {
      setCardIndex((i) => i + 1);
    }
  };

  const progressPct = Math.round((cardIndex / queue.length) * 100);
  const pieceTitle = deck.title.replace(`${deck.composer} – `, "");

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button onClick={() => setLocation(`/decks/${deck.id}`)} className="text-sm text-primary font-medium hover:underline">
          Exit
        </button>
        <span className="text-sm text-muted-foreground">
          {cardIndex + 1} / {queue.length}
        </span>
      </div>

      {/* Progress bar */}
      <div className="h-1.5 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full bg-primary rounded-full transition-all duration-500"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Card label */}
      <div className="flex items-center gap-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-muted text-muted-foreground">
          {isWL ? pieceTitle : `${card.letter} · ${card.element}`}
        </span>
        {!isWL && (
          <span className="text-xs text-muted-foreground">{pieceTitle}</span>
        )}
      </div>

      {/* ── PHASE: LEARN ───────────────────────── */}
      {phase === "learn" && (
        <div className="card-panel p-6 space-y-5">
          <div>
            <p className="section-label mb-3">Read and memorise {isWL ? "these key features" : "these features"}</p>
            <ol className="space-y-4">
              {card.features.map((f, i) => (
                <li key={f.id} className="flex gap-3">
                  <span className="text-muted-foreground text-sm font-semibold shrink-0 w-5 pt-0.5">{i + 1}.</span>
                  <div>
                    <p className="text-sm text-foreground leading-relaxed">{f.text}</p>
                    {f.effect && (
                      <p className="text-xs text-primary mt-1 italic">
                        → {f.effect}
                      </p>
                    )}
                    {f.widerListening && (
                      <p className="text-xs text-muted-foreground mt-1.5 border-l-2 border-muted pl-2">
                        <span className="font-semibold not-italic">Wider Listening: </span>{f.widerListening}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <button
            onClick={() => setPhase("recall")}
            className="w-full btn-primary flex items-center justify-center gap-2"
          >
            <Eye className="w-4 h-4" />
            I've read this — test me
          </button>
        </div>
      )}

      {/* ── PHASE: RECALL ──────────────────────── */}
      {phase === "recall" && (
        <div className="card-panel p-6 space-y-5">
          <div>
            <p className="section-label mb-1">Write from memory</p>
            <p className="text-sm text-muted-foreground">
              {isWL
                ? <>What key musical features do you remember about <strong className="text-foreground">{pieceTitle}</strong>?</>
                : <>What do you remember about <strong className="text-foreground">{card.element}</strong> in this piece? List as many features as you can.</>
              }
            </p>
          </div>
          <textarea
            autoFocus
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            placeholder="Type your answer here..."
            rows={6}
            className="w-full border border-border rounded-lg p-4 text-sm text-foreground placeholder:text-muted-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
          />
          <div className="flex gap-3">
            <button onClick={() => setPhase("learn")} className="btn-secondary text-sm">
              Read again
            </button>
            <button
              onClick={() => setPhase("result")}
              disabled={!userAnswer.trim()}
              className="flex-1 btn-primary disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <Flag className="w-4 h-4" />
              Show correct answer
            </button>
          </div>
        </div>
      )}

      {/* ── PHASE: RESULT ──────────────────────── */}
      {phase === "result" && (
        <div className="space-y-4">
          <div className="card-panel p-6 space-y-4">
            <div className="grid md:grid-cols-2 gap-5">
              {/* Your answer */}
              <div>
                <p className="section-label mb-2 flex items-center gap-1.5">
                  <PenLine className="w-3.5 h-3.5" /> Your answer
                </p>
                <div className="bg-muted rounded-lg p-4 text-sm text-foreground italic min-h-[80px] whitespace-pre-wrap">
                  {userAnswer}
                </div>
              </div>

              {/* Correct features */}
              <div>
                <p className="section-label mb-2 flex items-center gap-1.5">
                  <Flag className="w-3.5 h-3.5" /> The features
                </p>
                <div className="rounded-lg p-4 space-y-3 bg-muted/50">
                  {card.features.map((f, i) => (
                    <div key={f.id}>
                      <p className="text-sm font-medium text-foreground">
                        {i + 1}. {f.text}
                      </p>
                      {f.effect && (
                        <p className="text-xs mt-0.5 pl-3 text-muted-foreground">
                          → {f.effect}
                        </p>
                      )}
                      {f.widerListening && (
                        <p className="text-xs mt-1 pl-3 text-muted-foreground border-l-2 border-muted ml-3">
                          <span className="font-semibold">Wider Listening: </span>{f.widerListening}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Rating */}
          <div className="card-panel p-5">
            <p className="text-sm font-semibold text-foreground mb-3 text-center">How well did you recall this?</p>
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => goNext("notyet")}
                className="flex flex-col items-center gap-1.5 py-4 px-3 rounded-lg border-2 border-red-200 bg-red-50 text-red-700 hover:bg-red-100 transition-colors"
              >
                <span className="text-xl">✗</span>
                <span className="text-xs font-bold">Not there</span>
                <span className="text-[10px] text-red-500">Start over</span>
              </button>
              <button
                onClick={() => goNext("nearly")}
                className="flex flex-col items-center gap-1.5 py-4 px-3 rounded-lg border-2 border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100 transition-colors"
              >
                <span className="text-xl">~</span>
                <span className="text-xs font-bold">Nearly there</span>
                <span className="text-[10px] text-amber-500">Need more work</span>
              </button>
              <button
                onClick={() => goNext("confident")}
                className="flex flex-col items-center gap-1.5 py-4 px-3 rounded-lg border-2 border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors"
              >
                <span className="text-xl">✓</span>
                <span className="text-xs font-bold">Got it</span>
                <span className="text-[10px] text-emerald-500">Confident</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
