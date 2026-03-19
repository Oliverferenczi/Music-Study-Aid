import { useState, useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import { useRoute, useLocation } from "wouter";
import { useEditableData } from "@/hooks/use-editable-data";
import { useStudyState, type CardRating } from "@/hooks/use-study-state";
import { useEvaluateAnswer } from "@workspace/api-client-react";
import {
  FlaskConical, ChevronRight, ChevronLeft, Loader2, AlertTriangle,
  CheckCircle2, XCircle, AlertCircle, BookOpen, Headphones,
} from "lucide-react";
import { cn } from "@/lib/utils";

const MARKING_TIMEOUT_MS = 15_000;

function useMarkingTimeout(isPending: boolean) {
  const [timedOut, setTimedOut] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (isPending) {
      setTimedOut(false);
      timerRef.current = setTimeout(() => setTimedOut(true), MARKING_TIMEOUT_MS);
    } else {
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = null;
      setTimedOut(false);
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isPending]);

  return timedOut;
}

function MarkingLoader({ timedOut, onRetry }: { timedOut: boolean; onRetry: () => void }) {
  if (timedOut) {
    return (
      <div className="card-panel p-10 flex flex-col items-center gap-3 text-muted-foreground">
        <AlertTriangle className="w-6 h-6 text-amber-500" />
        <p className="text-sm font-medium text-foreground">Taking longer than usual</p>
        <p className="text-xs text-center">The AI is slow to respond. Please try again.</p>
        <button onClick={onRetry} className="btn-secondary text-xs mt-1">Try again</button>
      </div>
    );
  }
  return (
    <div className="card-panel p-10 flex flex-col items-center gap-3 text-muted-foreground">
      <Loader2 className="w-6 h-6 animate-spin text-primary" />
      <p className="text-sm font-medium text-foreground">Marking your answers…</p>
    </div>
  );
}

const CATEGORIES = [
  "Vocal Music",
  "Instrumental Music",
  "Music for Film",
  "Popular Music & Jazz",
  "Fusions",
  "New Directions",
] as const;

// ─────────────────────────────────────────────────────────────────────
// TestByDeck — handles /test/:id direct entry
// ─────────────────────────────────────────────────────────────────────
function TestByDeck({ deckId }: { deckId: string }) {
  const { getDeck } = useEditableData();
  const { rateCard } = useStudyState();
  const deck = getDeck(deckId);
  const [, setLocation] = useLocation();
  const evaluateMutation = useEvaluateAnswer();

  const isWL = deck?.type === "Wider Listening";

  const [step, setStep] = useState<"setup" | "question" | "result">(isWL ? "question" : "setup");
  const [selectedLetter, setSelectedLetter] = useState<string>(isWL ? "WL" : "");
  const [numFeatures, setNumFeatures] = useState(3);
  const [answer, setAnswer] = useState("");
  const [useAI, setUseAI] = useState(false);
  const [selfRating, setSelfRating] = useState<CardRating | null>(null);
  const [cardIndex, setCardIndex] = useState(0);

  if (!deck) return <div className="text-center py-20 text-muted-foreground">Deck not found.</div>;

  const pieceTitle = deck.title.replace(`${deck.composer} – `, "");
  const selectedEl = isWL
    ? deck.elements[0]
    : deck.elements.find((e) => e.letter === selectedLetter);

  const modelAnswer = isWL
    ? (selectedEl?.features.map((f) => f.text).join("; ") ?? "")
    : selectedEl
    ? selectedEl.features.slice(0, numFeatures).map((f) => {
        let s = f.text;
        if (f.effect) s += ` (${f.effect})`;
        if (f.widerListening) s += ` [Wider Listening: ${f.widerListening}]`;
        return s;
      }).join("; ")
    : "";

  const question = isWL
    ? `Describe the key musical features of "${pieceTitle}". Include details about instrumentation, texture, harmony, rhythm, structure and any other notable characteristics.`
    : selectedEl
    ? `Describe ${numFeatures} key feature${numFeatures > 1 ? "s" : ""} of ${selectedEl.element} in "${pieceTitle}".`
    : "";

  const submit = () => {
    if (!answer.trim() || !selectedEl) return;
    if (useAI) {
      evaluateMutation.mutate({ data: { question, userAnswer: answer, modelAnswer, element: isWL ? "Key Musical Features" : selectedEl.element, workTitle: deck.title } });
    } else {
      setSelfRating(null);
    }
    setStep("result");
  };

  const handleSelfRate = (rating: CardRating) => {
    setSelfRating(rating);
    rateCard(deck.id, `${selectedEl?.letter || "WL"}`, rating);
    setCardIndex(1);
  };

  const restart = () => {
    setStep(isWL ? "question" : "setup");
    setAnswer("");
    evaluateMutation.reset();
    setSelfRating(null);
    setCardIndex(0);
  };

  if (step === "setup" && !isWL) {
    return (
      <div className="space-y-6 max-w-xl mx-auto">
        <button onClick={() => setLocation(-1 as any)} className="text-sm text-primary font-medium hover:underline">Back</button>
        <div>
          <p className="section-label mb-1">{deck.composer}</p>
          <h2 className="text-xl font-display font-bold">{pieceTitle}</h2>
        </div>
        <div className="space-y-4">
          <div>
            <p className="section-label mb-2">Choose an element</p>
            <div className="grid grid-cols-2 gap-2">
              {deck.elements.map((el) => (
                <button key={el.letter} onClick={() => setSelectedLetter(el.letter)}
                  className={cn("flex items-center gap-2.5 p-3 rounded-lg border text-left transition-all",
                    selectedLetter === el.letter ? "border-primary ring-1 ring-primary" : "border-border hover:border-primary/40")}>
                  <span className="w-6 h-6 rounded text-[10px] font-bold flex items-center justify-center shrink-0 bg-muted text-muted-foreground">{el.letter}</span>
                  <span className="text-sm font-medium">{el.element}</span>
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="section-label mb-2">Number of features to list</p>
            <div className="flex gap-2">
              {[1, 2, 3, 4].map((n) => (
                <button key={n} onClick={() => setNumFeatures(n)}
                  className={cn("w-12 h-12 rounded-lg border text-sm font-semibold transition-all",
                    numFeatures === n ? "bg-primary text-white border-primary" : "border-border hover:border-primary/40 text-foreground")}>
                  {n}
                </button>
              ))}
            </div>
          </div>
        </div>
        <button onClick={() => setStep("question")} disabled={!selectedLetter}
          className="w-full btn-primary disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2">
          <FlaskConical className="w-4 h-4" /> Start Test
        </button>
      </div>
    );
  }

  if (step === "question") {
    return (
      <div className="space-y-5 max-w-xl mx-auto">
        <div className="flex items-center justify-between">
          <button onClick={() => isWL ? setLocation(-1 as any) : setStep("setup")}
            className="text-sm text-primary font-medium hover:underline flex items-center gap-1">
            <ChevronLeft className="w-3.5 h-3.5" /> Back
          </button>
          <span className="text-sm text-muted-foreground">Card 1 of 1</span>
        </div>
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold mb-3 bg-muted text-muted-foreground">
            {isWL ? "Wider Listening" : `${selectedEl?.letter} · ${selectedEl?.element}`}
          </span>
          <h2 className="text-lg font-semibold text-foreground leading-snug">{question}</h2>
        </div>
        <textarea autoFocus value={answer} onChange={(e) => setAnswer(e.target.value)}
          placeholder="Write your answer here..." rows={8}
          className="w-full border border-border rounded-lg p-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary resize-none" />
        <label className="flex items-center gap-3 p-3 card-panel cursor-pointer hover:bg-muted/30 transition-colors">
          <input type="checkbox" checked={useAI} onChange={(e) => setUseAI(e.target.checked)} className="w-4 h-4 rounded accent-primary" />
          <span className="text-sm font-medium text-foreground">Use AI to check my answer</span>
        </label>
        <button onClick={submit} disabled={!answer.trim()}
          className="w-full btn-primary disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2">
          Submit <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  const eval_ = evaluateMutation.data;
  const isPending = evaluateMutation.isPending;
  const timedOut = useMarkingTimeout(isPending);

  return (
    <div className="space-y-5 max-w-xl mx-auto">
      <div className="flex items-center justify-between">
        <button onClick={restart} className="text-sm text-primary font-medium hover:underline flex items-center gap-1">
          <ChevronLeft className="w-3.5 h-3.5" /> Try another
        </button>
        <span className="text-sm text-muted-foreground">Card 1 of 1</span>
      </div>
      {useAI ? (
        isPending ? (
          <MarkingLoader timedOut={timedOut} onRetry={restart} />
        ) : eval_ ? (
          <>
            <ScoreCard eval_={eval_} answer={answer} />
            <RatingButtons onRate={handleSelfRate} />
            <MarkScheme features={isWL ? selectedEl?.features : selectedEl?.features.slice(0, numFeatures)} />
            <button onClick={restart} className="w-full btn-secondary">
              {isWL ? "Test again" : "Test another element"}
            </button>
          </>
        ) : null
      ) : (
        <>
          <SelfRateCard answer={answer} modelAnswer={modelAnswer} />
          <RatingButtons onRate={handleSelfRate} />
          <MarkScheme features={isWL ? selectedEl?.features : selectedEl?.features.slice(0, numFeatures)} />
          <button onClick={restart} className="w-full btn-secondary">
            {isWL ? "Test again" : "Test another element"}
          </button>
        </>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────
// Multi-deck session
// ─────────────────────────────────────────────────────────────────────
interface SessionConfig {
  section: "Set Work" | "Wider Listening";
  deckIds: string[];
  selectedElements: string[];
  numFeatures: number;
}

interface SessionResult {
  deckId: string;
  score: number;
  result: "correct" | "partially_correct" | "incorrect";
}

function MultiDeckSession({ config, onFinish }: { config: SessionConfig; onFinish: () => void }) {
  const { getDeck } = useEditableData();
  const { rateCard } = useStudyState();
  const evaluateMutation = useEvaluateAnswer();

  const [idx, setIdx] = useState(0);
  const [step, setStep] = useState<"question" | "result">("question");
  const [answer, setAnswer] = useState("");
  const [useAI, setUseAI] = useState(false);
  const [results, setResults] = useState<SessionResult[]>([]);

  const isWL = config.section === "Wider Listening";
  const total = config.deckIds.length * config.selectedElements.length;
  const elementIndex = idx % config.selectedElements.length;
  const deckIndex = Math.floor(idx / config.selectedElements.length);
  const deckId = config.deckIds[deckIndex];
  const currentElementLetter = config.selectedElements[elementIndex];
  const deck = getDeck(deckId);

  if (!deck) {
    return (
      <div className="text-center py-10 text-muted-foreground">
        <p>Deck not found.</p>
        <button onClick={() => { setIdx(idx + 1); setStep("question"); setAnswer(""); evaluateMutation.reset(); }}
          className="btn-secondary mt-4">Next</button>
      </div>
    );
  }

  const pieceTitle = deck.title.replace(`${deck.composer} – `, "");
  const selectedEl = isWL ? deck.elements[0] : deck.elements.find((e) => e.letter === currentElementLetter);

  const modelAnswer = isWL
    ? (selectedEl?.features.map((f) => f.text).join("; ") ?? "")
    : selectedEl
    ? selectedEl.features.slice(0, config.numFeatures).map((f) => {
        let s = f.text;
        if (f.effect) s += ` (${f.effect})`;
        if (f.widerListening) s += ` [Wider Listening: ${f.widerListening}]`;
        return s;
      }).join("; ")
    : "";

  const question = isWL
    ? `Describe the key musical features of "${pieceTitle}".`
    : selectedEl
    ? `Describe ${config.numFeatures} key feature${config.numFeatures > 1 ? "s" : ""} of ${selectedEl.element} in "${pieceTitle}".`
    : "";

  const submit = () => {
    if (!answer.trim() || !selectedEl) return;
    if (useAI) {
      evaluateMutation.mutate({ data: { question, userAnswer: answer, modelAnswer, element: isWL ? "Key Musical Features" : selectedEl.element, workTitle: deck.title } });
    }
    setStep("result");
  };

  const handleSelfRate = (rating: CardRating) => {
    rateCard(deck.id, currentElementLetter, rating);
    next();
  };

  const next = () => {
    const eval_ = evaluateMutation.data;
    if (eval_) {
      setResults((r) => [...r, { deckId, score: eval_.score, result: eval_.result }]);
    }
    if (idx + 1 >= total) {
      onFinish();
      return;
    }
    setIdx(idx + 1);
    setStep("question");
    setAnswer("");
    evaluateMutation.reset();
  };

  const eval_ = evaluateMutation.data;
  const isPending = evaluateMutation.isPending;
  const timedOut = useMarkingTimeout(isPending);
  const isLast = idx + 1 >= total;

  return (
    <div className="space-y-5 max-w-xl mx-auto">
      {/* Progress */}
      <div className="flex items-center gap-3">
        <button onClick={onFinish} className="text-sm text-primary font-medium hover:underline flex items-center gap-1">
          <ChevronLeft className="w-3.5 h-3.5" /> Exit
        </button>
        <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
          <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${((idx) / total) * 100}%` }} />
        </div>
        <span className="text-xs text-muted-foreground tabular-nums shrink-0">Card {idx + 1} / {total}</span>
      </div>

      {step === "question" ? (
        <>
          <div>
            <p className="section-label mb-0.5">{deck.composer}</p>
            <h2 className="text-xl font-display font-bold leading-snug">{pieceTitle}</h2>
            {!isWL && selectedEl && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold mt-2 bg-muted text-muted-foreground">
                {selectedEl.letter} · {selectedEl.element}
              </span>
            )}
            <p className="text-sm font-medium mt-3 text-foreground">{question}</p>
          </div>
          <textarea autoFocus value={answer} onChange={(e) => setAnswer(e.target.value)}
            placeholder="Write your answer here..." rows={8}
            className="w-full border border-border rounded-lg p-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary resize-none" />
          <label className="flex items-center gap-3 p-3 card-panel cursor-pointer hover:bg-muted/30 transition-colors">
            <input type="checkbox" checked={useAI} onChange={(e) => setUseAI(e.target.checked)} className="w-4 h-4 rounded accent-primary" />
            <span className="text-sm font-medium text-foreground">Use AI to check my answer</span>
          </label>
          <button onClick={submit} disabled={!answer.trim()}
            className="w-full btn-primary disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2">
            Submit <ChevronRight className="w-4 h-4" />
          </button>
        </>
      ) : useAI ? (
        isPending ? (
          <MarkingLoader timedOut={timedOut} onRetry={() => { evaluateMutation.reset(); setStep("question"); setAnswer(""); }} />
        ) : eval_ ? (
          <>
            <ScoreCard eval_={eval_} answer={answer} />
            <RatingButtons onRate={handleSelfRate} />
            <MarkScheme features={isWL ? selectedEl?.features : selectedEl?.features.slice(0, config.numFeatures)} />
            <button onClick={next} className="w-full btn-primary flex items-center justify-center gap-2">
              {isLast ? "See summary" : "Next piece"} <ChevronRight className="w-4 h-4" />
            </button>
          </>
        ) : null
      ) : (
        <>
          <SelfRateCard answer={answer} modelAnswer={modelAnswer} />
          <RatingButtons onRate={handleSelfRate} />
          <MarkScheme features={isWL ? selectedEl?.features : selectedEl?.features.slice(0, config.numFeatures)} />
        </>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────
// Main Test page — multi-select filter flow
// ─────────────────────────────────────────────────────────────────────
type FlowStep = "section" | "categories" | "composers" | "pieces" | "element" | "session" | "summary";

export default function Test() {
  const [, params] = useRoute("/test/:id");
  const { getAllDecks } = useEditableData();
  const allDecks = getAllDecks();

  const [flowStep, setFlowStep] = useState<FlowStep>("section");
  const [section, setSection] = useState<"Set Work" | "Wider Listening" | null>(null);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedComposers, setSelectedComposers] = useState<string[]>([]);
  const [selectedDeckIds, setSelectedDeckIds] = useState<string[]>([]);
  const [selectedElements, setSelectedElements] = useState<string[]>([]);
  const [elementLetter, setElementLetter] = useState("");
  const [numFeatures, setNumFeatures] = useState(3);
  const [sessionConfig, setSessionConfig] = useState<SessionConfig | null>(null);

  // Direct deck entry
  if (params?.id) {
    return <div className="space-y-0"><TestByDeck deckId={params.id} /></div>;
  }

  const sectionDecks = section ? allDecks.filter((d) => d.type === section) : [];

  const toggleItem = (arr: string[], item: string): string[] =>
    arr.includes(item) ? arr.filter((x) => x !== item) : [...arr, item];

  const resetFlow = () => {
    setFlowStep("section");
    setSection(null);
    setSelectedCategories([]);
    setSelectedComposers([]);
    setSelectedDeckIds([]);
    setSelectedElements([]);
    setElementLetter("");
    setNumFeatures(3);
    setSessionConfig(null);
  };

  // ── Summary ──
  if (flowStep === "summary") {
    return (
      <div className="space-y-6 max-w-xl mx-auto">
        <h1 className="text-2xl font-display font-bold">Test complete!</h1>
        <p className="text-sm text-muted-foreground">You worked through {selectedDeckIds.length} piece{selectedDeckIds.length !== 1 ? "s" : ""}.</p>
        <button onClick={resetFlow} className="w-full btn-primary">Start a new test</button>
      </div>
    );
  }

  // ── Session ──
  if (flowStep === "session" && sessionConfig) {
    return (
      <MultiDeckSession
        config={sessionConfig}
        onFinish={() => setFlowStep("summary")}
      />
    );
  }

  // ── Section picker ──
  if (flowStep === "section") {
    return (
      <div className="space-y-6 max-w-2xl">
        <Helmet>
          <title>Test Your A-Level Music Knowledge — AI-Marked Exam Practice | Edexcel</title>
          <meta name="description" content="Practise Edexcel A-Level Music exam questions with instant AI feedback scored against the mark scheme. Covers all 13 set works and wider listening. Free." />
          <link rel="canonical" href="https://alevelmusicrevision.uk/test" />
        </Helmet>
        <header>
          <h1 className="text-2xl font-display font-bold">Test Mode</h1>
          <p className="text-sm text-muted-foreground mt-1">Choose a section to test on.</p>
        </header>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            onClick={() => { setSection("Set Work"); setFlowStep("categories"); }}
            className="card-panel card-hover p-6 text-left group flex items-center gap-4"
          >
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
              <BookOpen className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold">Set Works</h3>
              <p className="text-xs text-muted-foreground mt-0.5">Test DR T SMITH elements</p>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
          </button>
          <button
            onClick={() => { setSection("Wider Listening"); setFlowStep("categories"); }}
            className="card-panel card-hover p-6 text-left group flex items-center gap-4"
          >
            <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center shrink-0 group-hover:bg-muted/80 transition-colors">
              <Headphones className="w-6 h-6 text-muted-foreground" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold">Wider Listening</h3>
              <p className="text-xs text-muted-foreground mt-0.5">Test key musical features</p>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
          </button>
        </div>
      </div>
    );
  }

  // ── Category picker ──
  if (flowStep === "categories") {
    const availableCategories = CATEGORIES.filter((cat) =>
      sectionDecks.some((d) => d.category === cat)
    );
    return (
      <div className="space-y-6 max-w-2xl">
        <button onClick={() => setFlowStep("section")} className="text-sm text-primary font-medium hover:underline flex items-center gap-1">
          <ChevronLeft className="w-3.5 h-3.5" /> Back
        </button>
        <header>
          <p className="section-label mb-1">{section === "Set Work" ? "Set Works" : "Wider Listening"}</p>
          <h2 className="text-xl font-display font-bold">Select categories</h2>
          <p className="text-sm text-muted-foreground mt-1">Choose one or more categories to test on.</p>
        </header>
        <div className="space-y-2">
          {availableCategories.map((cat) => {
            const count = sectionDecks.filter((d) => d.category === cat).length;
            const checked = selectedCategories.includes(cat);
            return (
              <label key={cat} className={cn("flex items-center gap-3 p-4 card-panel cursor-pointer hover:bg-muted/30 transition-colors", checked && "ring-1 ring-primary")}>
                <input type="checkbox" checked={checked} onChange={() => setSelectedCategories(toggleItem(selectedCategories, cat))} className="w-4 h-4 rounded accent-primary" />
                <div className="flex-1">
                  <p className="font-semibold text-sm">{cat}</p>
                  <p className="text-xs text-muted-foreground">{count} piece{count !== 1 ? "s" : ""}</p>
                </div>
              </label>
            );
          })}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setSelectedCategories([...availableCategories])}
            className="btn-secondary text-xs"
          >
            Select all
          </button>
          <button
            onClick={() => {
              if (selectedCategories.length === 0) return;
              setFlowStep("composers");
              setSelectedComposers([]);
            }}
            disabled={selectedCategories.length === 0}
            className="flex-1 btn-primary disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            Next <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  // ── Composer picker ──
  if (flowStep === "composers") {
    const filteredDecks = sectionDecks.filter((d) => selectedCategories.includes(d.category));
    const composers = [...new Set(filteredDecks.map((d) => d.composer))];
    return (
      <div className="space-y-6 max-w-2xl">
        <button onClick={() => setFlowStep("categories")} className="text-sm text-primary font-medium hover:underline flex items-center gap-1">
          <ChevronLeft className="w-3.5 h-3.5" /> Back
        </button>
        <header>
          <h2 className="text-xl font-display font-bold">Select composers</h2>
          <p className="text-sm text-muted-foreground mt-1">Choose one or more composers.</p>
        </header>
        <div className="space-y-2">
          {composers.map((composer) => {
            const count = filteredDecks.filter((d) => d.composer === composer).length;
            const checked = selectedComposers.includes(composer);
            return (
              <label key={composer} className={cn("flex items-center gap-3 p-4 card-panel cursor-pointer hover:bg-muted/30 transition-colors", checked && "ring-1 ring-primary")}>
                <input type="checkbox" checked={checked} onChange={() => setSelectedComposers(toggleItem(selectedComposers, composer))} className="w-4 h-4 rounded accent-primary" />
                <div className="flex-1">
                  <p className="font-semibold text-sm">{composer}</p>
                  <p className="text-xs text-muted-foreground">{count} piece{count !== 1 ? "s" : ""}</p>
                </div>
              </label>
            );
          })}
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setSelectedComposers([...composers])} className="btn-secondary text-xs">Select all</button>
          <button
            onClick={() => { setFlowStep("pieces"); setSelectedDeckIds([]); }}
            disabled={selectedComposers.length === 0}
            className="flex-1 btn-primary disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            Next <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  // ── Piece picker ──
  if (flowStep === "pieces") {
    const filteredDecks = sectionDecks.filter(
      (d) => selectedCategories.includes(d.category) && selectedComposers.includes(d.composer)
    );
    return (
      <div className="space-y-6 max-w-2xl">
        <button onClick={() => setFlowStep("composers")} className="text-sm text-primary font-medium hover:underline flex items-center gap-1">
          <ChevronLeft className="w-3.5 h-3.5" /> Back
        </button>
        <header>
          <h2 className="text-xl font-display font-bold">Select pieces</h2>
          <p className="text-sm text-muted-foreground mt-1">Choose which pieces to include in this test.</p>
        </header>
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">{filteredDecks.length} piece{filteredDecks.length !== 1 ? "s" : ""} available</span>
          <button onClick={() => setSelectedDeckIds(filteredDecks.map((d) => d.id))} className="btn-secondary text-xs">Select all</button>
        </div>
        <div className="space-y-2">
          {filteredDecks.map((deck) => {
            const shortTitle = deck.title.replace(`${deck.composer} – `, "");
            const checked = selectedDeckIds.includes(deck.id);
            return (
              <label key={deck.id} className={cn("flex items-center gap-3 p-4 card-panel cursor-pointer hover:bg-muted/30 transition-colors", checked && "ring-1 ring-primary")}>
                <input type="checkbox" checked={checked} onChange={() => setSelectedDeckIds(toggleItem(selectedDeckIds, deck.id))} className="w-4 h-4 rounded accent-primary" />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm">{shortTitle}</p>
                  <p className="text-xs text-muted-foreground">{deck.composer}</p>
                </div>
              </label>
            );
          })}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              if (section === "Wider Listening") {
                setSessionConfig({ section: "Wider Listening", deckIds: selectedDeckIds, selectedElements: ["WL"], numFeatures: 3 });
                setFlowStep("session");
              } else {
                setFlowStep("element");
              }
            }}
            disabled={selectedDeckIds.length === 0}
            className="flex-1 btn-primary disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {section === "Wider Listening" ? <><FlaskConical className="w-4 h-4" /> Start Test</> : <>Next <ChevronRight className="w-4 h-4" /></>}
          </button>
        </div>
      </div>
    );
  }

  // ── Element picker (Set Works only) ──
  if (flowStep === "element") {
    const firstDeck = getAllDecks().find((d) => d.id === selectedDeckIds[0]);
    const elements = firstDeck?.elements ?? [];
    
    const toggleElement = (letter: string) => {
      setSelectedElements((arr) =>
        arr.includes(letter) ? arr.filter((x) => x !== letter) : [...arr, letter]
      );
    };

    return (
      <div className="space-y-6 max-w-xl mx-auto">
        <button onClick={() => setFlowStep("pieces")} className="text-sm text-primary font-medium hover:underline flex items-center gap-1">
          <ChevronLeft className="w-3.5 h-3.5" /> Back
        </button>
        <header>
          <h2 className="text-xl font-display font-bold">Set up your test</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Testing {selectedDeckIds.length} piece{selectedDeckIds.length !== 1 ? "s" : ""}.
          </p>
        </header>
        <div className="space-y-4">
          <div>
            <p className="section-label mb-2">Choose elements to test</p>
            <div className="space-y-2">
              {elements.map((el) => (
                <label key={el.letter} className={cn("flex items-center gap-3 p-4 card-panel cursor-pointer hover:bg-muted/30 transition-colors", selectedElements.includes(el.letter) && "ring-1 ring-primary")}>
                  <input type="checkbox" checked={selectedElements.includes(el.letter)} onChange={() => toggleElement(el.letter)} className="w-4 h-4 rounded accent-primary" />
                  <div className="flex-1">
                    <p className="font-semibold text-sm">{el.letter}</p>
                    <p className="text-xs text-muted-foreground">{el.element}</p>
                  </div>
                </label>
              ))}
            </div>
            <div className="flex items-center gap-2 mt-3">
              <button
                onClick={() => setSelectedElements(elements.map((e) => e.letter))}
                className="btn-secondary text-xs"
              >
                Select all
              </button>
              <button
                onClick={() => setSelectedElements([])}
                className="btn-secondary text-xs"
              >
                Deselect all
              </button>
            </div>
          </div>
          <div>
            <p className="section-label mb-2">Number of features to list</p>
            <div className="flex gap-2">
              {[1, 2, 3, 4].map((n) => (
                <button key={n} onClick={() => setNumFeatures(n)}
                  className={cn("w-12 h-12 rounded-lg border text-sm font-semibold transition-all",
                    numFeatures === n ? "bg-primary text-white border-primary" : "border-border hover:border-primary/40 text-foreground")}>
                  {n}
                </button>
              ))}
            </div>
          </div>
        </div>
        <button
          onClick={() => {
            setSessionConfig({ section: "Set Work", deckIds: selectedDeckIds, selectedElements, numFeatures });
            setFlowStep("session");
          }}
          disabled={selectedElements.length === 0}
          className="w-full btn-primary disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <FlaskConical className="w-4 h-4" /> Start Test
        </button>
      </div>
    );
  }

  return null;
}

// ─────────────────────────────────────────────────────────────────────
// Shared result sub-components
// ─────────────────────────────────────────────────────────────────────
function SelfRateCard({ answer, modelAnswer }: { answer: string; modelAnswer: string }) {
  return (
    <div className="space-y-4">
      <div className="card-panel p-4">
        <p className="section-label mb-2">Your answer</p>
        <p className="text-sm text-foreground whitespace-pre-wrap">{answer}</p>
      </div>
      <div className="card-panel p-4">
        <p className="section-label mb-2">Model answer</p>
        <p className="text-sm text-foreground whitespace-pre-wrap">{modelAnswer}</p>
      </div>
      <p className="text-sm text-muted-foreground text-center">Compare your answer to the model answer and rate yourself below.</p>
    </div>
  );
}

function RatingButtons({ onRate }: { onRate: (rating: CardRating) => void }) {
  return (
    <div className="grid grid-cols-3 gap-2">
      <button
        onClick={() => onRate("confident")}
        className="py-3 px-2 rounded-lg border border-border hover:border-emerald-300 hover:bg-emerald-50 transition-all text-center group"
      >
        <div className="text-2xl mb-1">✓</div>
        <p className="text-xs font-medium text-foreground group-hover:text-emerald-700">Nailed it</p>
      </button>
      <button
        onClick={() => onRate("nearly")}
        className="py-3 px-2 rounded-lg border border-border hover:border-amber-300 hover:bg-amber-50 transition-all text-center group"
      >
        <div className="text-2xl mb-1">≈</div>
        <p className="text-xs font-medium text-foreground group-hover:text-amber-700">Almost</p>
      </button>
      <button
        onClick={() => onRate("notyet")}
        className="py-3 px-2 rounded-lg border border-border hover:border-red-300 hover:bg-red-50 transition-all text-center group"
      >
        <div className="text-2xl mb-1">✗</div>
        <p className="text-xs font-medium text-foreground group-hover:text-red-700">Not yet</p>
      </button>
    </div>
  );
}

function ScoreCard({ eval_, answer }: { eval_: { result: string; score: number; feedback: string }; answer: string }) {
  return (
    <div className={cn("card-panel p-5 flex items-start gap-4", {
      "border-emerald-200 bg-emerald-50": eval_.result === "correct",
      "border-amber-200 bg-amber-50": eval_.result === "partially_correct",
      "border-red-200 bg-red-50": eval_.result === "incorrect",
    })}>
      {eval_.result === "correct" ? (
        <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
      ) : eval_.result === "partially_correct" ? (
        <AlertCircle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
      ) : (
        <XCircle className="w-6 h-6 text-red-600 shrink-0 mt-0.5" />
      )}
      <div className="flex-1">
        <div className="flex items-center justify-between">
          <p className={cn("font-semibold text-sm", {
            "text-emerald-700": eval_.result === "correct",
            "text-amber-700": eval_.result === "partially_correct",
            "text-red-700": eval_.result === "incorrect",
          })}>
            {eval_.result === "correct" ? "Correct" : eval_.result === "partially_correct" ? "Partially correct" : "Incorrect"}
          </p>
          <span className="text-2xl font-display font-bold text-foreground">
            {eval_.score}<span className="text-sm text-muted-foreground">/10</span>
          </span>
        </div>
        <p className="text-sm text-foreground mt-1">{eval_.feedback}</p>
      </div>
    </div>
  );
}

function MarkScheme({ features }: { features?: Array<{ id: string; text: string; effect?: string; widerListening?: string }> }) {
  if (!features) return null;
  return (
    <div className="grid md:grid-cols-1 gap-4">
      <div className="card-panel p-4">
        <p className="section-label mb-2">Mark scheme</p>
        <ol className="space-y-2">
          {features.map((f, i) => (
            <li key={f.id} className="text-sm text-foreground">
              <span className="font-semibold">{i + 1}. </span>{f.text}
              {f.effect && <span className="text-xs text-muted-foreground block ml-4 mt-0.5">→ {f.effect}</span>}
              {f.widerListening && (
                <span className="text-xs text-muted-foreground block ml-4 mt-0.5 border-l-2 border-muted pl-2">
                  <span className="font-semibold">Wider Listening: </span>{f.widerListening}
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
