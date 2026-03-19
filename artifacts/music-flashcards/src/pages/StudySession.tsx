import { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { useEditableData } from "@/hooks/use-editable-data";
import { useStudyState, type CardRating } from "@/hooks/use-study-state";
import { useStudyTime } from "@/hooks/use-study-time";
import type { Deck, ElementData } from "@/data/flashcardData";
import { CheckCircle2, ChevronRight, Eye, PenLine, RotateCcw, Flag } from "lucide-react";

type Phase = "learn" | "recall" | "result";

interface QueueItem {
  deck: Deck;
  element: ElementData;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildQueue(
  decks: Deck[],
  selectedLetters: string[],
  mode: string,
  isWL: boolean
): QueueItem[] {
  let items: QueueItem[] = [];
  decks.forEach((deck) => {
    if (isWL) {
      if (deck.elements[0]) {
        items.push({ deck, element: deck.elements[0] });
      }
    } else {
      deck.elements
        .filter((e) => selectedLetters.includes(e.letter))
        .forEach((el) => {
          items.push({ deck, element: el });
        });
    }
  });
  if (mode !== "linear") {
    items = shuffle(items);
  } else if (isWL) {
    const seen: string[] = [];
    const groups: Record<string, QueueItem[]> = {};
    items.forEach((item) => {
      const c = item.deck.composer;
      if (!groups[c]) { groups[c] = []; seen.push(c); }
      groups[c].push(item);
    });
    items = seen.flatMap((c) => groups[c]);
  }
  return items;
}

export default function StudySession() {
  const [, setLocation] = useLocation();
  const { getAllDecks } = useEditableData();
  const { rateCard } = useStudyState();
  const { recordSession } = useStudyTime();

  const params = new URLSearchParams(window.location.search);
  const deckIds = (params.get("decks") ?? "").split(",").filter(Boolean);
  const selectedLetters = (params.get("elements") ?? "").split(",").filter(Boolean);
  const mode = params.get("mode") ?? "memory";
  const isWL = params.get("type") === "wl";

  const allDecks = getAllDecks();
  const decks = deckIds.map((id) => allDecks.find((d) => d.id === id)).filter(Boolean) as Deck[];

  const sessionStart = useRef(Date.now());

  const [queue, setQueue] = useState<QueueItem[]>(() =>
    buildQueue(decks, selectedLetters, mode, isWL)
  );
  const [cardIndex, setCardIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("learn");
  const [userAnswer, setUserAnswer] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    return () => {
      recordSession(Date.now() - sessionStart.current);
    };
  }, [recordSession]);

  const backHref = `/flashcards${isWL ? "?tab=wl" : ""}`;

  if (decks.length === 0) {
    return (
      <div className="text-center py-20 text-muted-foreground">
        <p>No decks found.</p>
        <button onClick={() => setLocation(backHref)} className="btn-primary mt-4">
          Go back
        </button>
      </div>
    );
  }

  if (done || queue.length === 0) {
    return (
      <div className="max-w-xl mx-auto text-center space-y-6 py-16">
        <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8 text-emerald-600" />
        </div>
        <div>
          <h2 className="text-2xl font-display font-bold text-foreground">Session Complete</h2>
          <p className="text-muted-foreground mt-2">
            You worked through {queue.length} card{queue.length !== 1 ? "s" : ""}.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button onClick={() => setLocation(backHref)} className="btn-secondary">
            Back to Flashcards
          </button>
          <button
            onClick={() => {
              const fresh = buildQueue(decks, selectedLetters, mode, isWL);
              setQueue(fresh);
              setCardIndex(0);
              setPhase("learn");
              setUserAnswer("");
              setDone(false);
              sessionStart.current = Date.now();
            }}
            className="btn-primary flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" /> Study Again
          </button>
        </div>
      </div>
    );
  }

  const item = queue[cardIndex];
  const { deck, element: card } = item;
  const pieceTitle = deck.title.replace(`${deck.composer} – `, "");
  const progressPct = Math.round((cardIndex / queue.length) * 100);

  const goNext = (rating: CardRating) => {
    rateCard(deck.id, card.letter, rating);

    if (mode === "spaced" && (rating === "nearly" || rating === "notyet")) {
      const insertAt = Math.min(cardIndex + (rating === "notyet" ? 2 : 4), queue.length);
      const newQueue = [...queue];
      newQueue.splice(insertAt, 0, item);
      setQueue(newQueue);
    }

    if (rating === "notyet") {
      setPhase("question");
      setUserAnswer("");
    } else {
      setPhase("learn");
      setUserAnswer("");

      if (cardIndex + 1 >= queue.length) {
        setDone(true);
      } else {
        setCardIndex((i) => i + 1);
      }
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setLocation(backHref)}
          className="text-sm text-primary font-medium hover:underline"
        >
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

      {/* Piece + element label */}
      <div className="space-y-1">
        <p className={`text-xs text-muted-foreground font-medium ${mode === "memory" && phase === "recall" ? "blur-sm select-none" : ""}`}>
          {mode === "memory" && phase === "recall" ? "???" : deck.composer}
        </p>
        <p className={`text-base font-semibold text-foreground leading-snug ${mode === "memory" && phase === "recall" ? "blur-sm select-none" : ""}`}>
          {mode === "memory" && phase === "recall" ? "???" : pieceTitle}
        </p>
        {!isWL && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-muted text-muted-foreground">
            {card.letter} · {card.element}
          </span>
        )}
      </div>

      {/* ── LEARN ─────────────────────────────── */}
      {phase === "learn" && (
        <div className="card-panel p-6 space-y-5">
          <div>
            <p className="section-label mb-3">
              Read and memorise {isWL ? "these key features" : "these features"}
            </p>
            <ol className="space-y-4">
              {card.features.map((f, i) => (
                <li key={f.id} className="flex gap-3">
                  <span className="text-muted-foreground text-sm font-semibold shrink-0 w-5 pt-0.5">
                    {i + 1}.
                  </span>
                  <div>
                    <p className="text-sm text-foreground leading-relaxed">{f.text}</p>
                    {f.effect && (
                      <p className="text-xs text-primary mt-1 italic">→ {f.effect}</p>
                    )}
                    {f.widerListening && (
                      <p className="text-xs text-muted-foreground mt-1.5 border-l-2 border-muted pl-2">
                        <span className="font-semibold not-italic">Wider Listening: </span>
                        {f.widerListening}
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

      {/* ── RECALL ────────────────────────────── */}
      {phase === "recall" && (
        <div className="card-panel p-6 space-y-5">
          <div>
            <p className="section-label mb-1">Write from memory</p>
            <p className="text-sm text-muted-foreground">
              {isWL ? (
                <>
                  What key musical features do you remember about{" "}
                  <strong className="text-foreground">{pieceTitle}</strong>?
                </>
              ) : (
                <>
                  What do you remember about{" "}
                  <strong className="text-foreground">{card.element}</strong> in{" "}
                  <strong className="text-foreground">{pieceTitle}</strong>?
                </>
              )}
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

      {/* ── RESULT ────────────────────────────── */}
      {phase === "result" && (
        <div className="space-y-4">
          <div className="card-panel p-6 space-y-4">
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <p className="section-label mb-2 flex items-center gap-1.5">
                  <PenLine className="w-3.5 h-3.5" /> Your answer
                </p>
                <div className="bg-muted rounded-lg p-4 text-sm text-foreground italic min-h-[80px] whitespace-pre-wrap">
                  {userAnswer}
                </div>
              </div>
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
                        <p className="text-xs mt-0.5 pl-3 text-muted-foreground">→ {f.effect}</p>
                      )}
                      {f.widerListening && (
                        <p className="text-xs mt-1 pl-3 text-muted-foreground border-l-2 border-muted ml-3">
                          <span className="font-semibold">Wider Listening: </span>
                          {f.widerListening}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="card-panel p-5">
            <p className="text-sm font-semibold text-foreground mb-3 text-center">
              How well did you recall this?
            </p>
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
