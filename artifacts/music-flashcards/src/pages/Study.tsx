import { useState, useEffect, useMemo } from "react";
import { useRoute, useLocation } from "wouter";
import { getDeckById, Feature, ElementData } from "@/data/flashcardData";
import { useEvaluateAnswer } from "@workspace/api-client-react";
import { ElementBadge } from "@/components/ElementBadge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useStudyState } from "@/hooks/use-study-state";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, CheckCircle2, XCircle, AlertCircle, ArrowRight, Flag } from "lucide-react";
import confetti from "canvas-confetti";

interface Flashcard {
  id: string;
  element: ElementData;
  prompt: string;
  expectedFeatures: Feature[];
  targetCount: number;
}

export default function Study() {
  const [, params] = useRoute("/study/:id");
  const [, setLocation] = useLocation();
  const deck = getDeckById(params?.id || "");
  const { updateCardResult, addStudyTime } = useStudyState();
  const evaluateMutation = useEvaluateAnswer();

  // Parse config from URL
  const query = new URLSearchParams(window.location.search);
  const elementsFilter = query.get('elements')?.split(',') || [];
  const limitStr = query.get('limit');
  const targetCount = limitStr ? parseInt(limitStr) : 2;

  // Session State
  const [queue, setQueue] = useState<Flashcard[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [isFlipped, setIsFlipped] = useState(false);
  const [evaluation, setEvaluation] = useState<any>(null);
  const [sessionStartTime] = useState(Date.now());

  // Initialize Queue
  useEffect(() => {
    if (!deck) return;
    
    let initialQueue: Flashcard[] = [];
    
    deck.elements.forEach(el => {
      if (elementsFilter.length > 0 && !elementsFilter.includes(el.element)) return;
      
      // Shuffle features to get a random subset for the card
      const shuffledFeatures = [...el.features].sort(() => 0.5 - Math.random());
      const selectedFeatures = shuffledFeatures.slice(0, targetCount);
      
      if (selectedFeatures.length > 0) {
        initialQueue.push({
          id: `${deck.id}-${el.element}`,
          element: el,
          prompt: `Name ${Math.min(targetCount, el.features.length)} feature(s) of the ${el.element} in this piece.`,
          expectedFeatures: selectedFeatures,
          targetCount: Math.min(targetCount, el.features.length)
        });
      }
    });

    // Shuffle initial queue
    setQueue(initialQueue.sort(() => 0.5 - Math.random()));
  }, [deck?.id]);

  const currentCard = queue[currentIndex];
  const isFinished = queue.length > 0 && currentIndex >= queue.length;

  const handleSubmit = async () => {
    if (!userAnswer.trim() || !currentCard || !deck) return;

    const modelAnswerText = currentCard.expectedFeatures
      .map(f => `- ${f.text}${f.effect ? ` (Effect: ${f.effect})` : ''}`)
      .join('\n');

    try {
      const res = await evaluateMutation.mutateAsync({
        data: {
          question: currentCard.prompt,
          userAnswer,
          modelAnswer: modelAnswerText,
          element: currentCard.element.element,
          workTitle: deck.title
        }
      });
      
      setEvaluation(res);
      setIsFlipped(true);
      
      // Update persistent progress
      updateCardResult(deck.id, currentCard.id, res.result as any);
      
      // Handle spaced repetition queue logic
      if (res.result === 'incorrect' || res.result === 'partially_correct') {
        const newQueue = [...queue];
        const insertOffset = res.result === 'incorrect' ? 3 : 5;
        const insertIndex = Math.min(currentIndex + insertOffset, newQueue.length);
        newQueue.splice(insertIndex, 0, currentCard);
        setQueue(newQueue);
      }
      
    } catch (error) {
      console.error("Evaluation failed", error);
    }
  };

  const handleNext = () => {
    setUserAnswer("");
    setIsFlipped(false);
    setEvaluation(null);
    setCurrentIndex(prev => prev + 1);
  };

  const handleFinish = () => {
    const minutes = Math.round((Date.now() - sessionStartTime) / 60000);
    if (minutes > 0) {
      addStudyTime(deck?.type || 'Set Work', minutes);
    }
    confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    setLocation('/set-works');
  };

  if (!deck) return <div>Deck not found</div>;
  if (queue.length === 0 && !isFinished) return <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>;

  if (isFinished) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center animate-in zoom-in duration-500">
        <div className="w-24 h-24 rounded-full bg-success/20 flex items-center justify-center mb-8">
          <CheckCircle2 className="w-12 h-12 text-success" />
        </div>
        <h1 className="text-4xl font-display font-bold mb-4">Session Complete!</h1>
        <p className="text-muted-foreground text-lg mb-8 max-w-md">
          You've reviewed {currentIndex} cards. Great job staying consistent with your revision.
        </p>
        <Button size="lg" onClick={handleFinish} className="rounded-xl px-8 bg-primary hover:bg-primary/90">
          Return to Dashboard
        </Button>
      </div>
    );
  }

  const progressPct = ((currentIndex) / queue.length) * 100;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <button onClick={() => setLocation(-1 as any)} className="text-sm font-medium text-muted-foreground hover:text-foreground">
          Quit Session
        </button>
        <div className="text-sm font-bold font-display text-muted-foreground">
          {currentIndex + 1} / {queue.length}
        </div>
      </div>
      
      {/* Progress Bar */}
      <div className="w-full h-1.5 bg-black/30 rounded-full overflow-hidden">
        <div className="h-full bg-primary transition-all duration-300 ease-out" style={{ width: `${progressPct}%` }} />
      </div>

      <div className="relative min-h-[60vh]">
        <AnimatePresence mode="wait">
          {!isFlipped ? (
            <motion.div
              key="front"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="glass-panel rounded-3xl p-8 md:p-12 shadow-2xl absolute inset-0 flex flex-col"
            >
              <div className="mb-8">
                <p className="text-sm font-bold text-muted-foreground mb-4 uppercase tracking-widest">{deck.title}</p>
                <ElementBadge 
                  letter={currentCard.element.letter} 
                  name={currentCard.element.element} 
                  size="lg"
                  className="mb-6"
                />
                <h2 className="text-2xl md:text-3xl font-medium text-foreground leading-snug">
                  {currentCard.prompt}
                </h2>
              </div>

              <div className="mt-auto space-y-6">
                <Textarea
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                  placeholder="Type your answer here..."
                  className="min-h-[150px] text-lg p-6 bg-black/20 border-white/10 rounded-2xl resize-none focus:ring-primary/50 focus:border-primary/50 placeholder:text-muted-foreground/50"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) handleSubmit();
                  }}
                />
                
                <div className="flex justify-end">
                  <Button 
                    onClick={handleSubmit} 
                    disabled={!userAnswer.trim() || evaluateMutation.isPending}
                    size="lg"
                    className="rounded-xl px-8 font-bold bg-primary hover:bg-primary/90"
                  >
                    {evaluateMutation.isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : "Check Answer"}
                  </Button>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="back"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="glass-panel rounded-3xl p-8 md:p-10 shadow-2xl absolute inset-0 overflow-y-auto"
            >
              <div className="flex flex-col h-full space-y-8">
                {/* Result Header */}
                <div className={`p-4 rounded-2xl border flex items-start gap-4 ${
                  evaluation?.result === 'correct' ? 'bg-success/10 border-success/30 text-success' :
                  evaluation?.result === 'partially_correct' ? 'bg-warning/10 border-warning/30 text-warning' :
                  'bg-destructive/10 border-destructive/30 text-destructive'
                }`}>
                  {evaluation?.result === 'correct' ? <CheckCircle2 className="w-8 h-8 shrink-0" /> :
                   evaluation?.result === 'partially_correct' ? <AlertCircle className="w-8 h-8 shrink-0" /> :
                   <XCircle className="w-8 h-8 shrink-0" />}
                  <div>
                    <h3 className="text-xl font-bold uppercase tracking-wider mb-1">
                      {evaluation?.result.replace('_', ' ')}
                    </h3>
                    <p className="opacity-90">{evaluation?.feedback}</p>
                  </div>
                  <div className="ml-auto text-3xl font-display font-black bg-black/20 px-4 py-2 rounded-xl">
                    {evaluation?.score}<span className="text-lg opacity-50">/10</span>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8 flex-1">
                  {/* Your Answer */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2">
                      Your Answer
                    </h4>
                    <div className="p-5 rounded-2xl bg-black/20 border border-white/5 text-foreground/80 italic min-h-[100px]">
                      "{userAnswer}"
                    </div>
                  </div>

                  {/* Model Answer */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-bold text-primary uppercase tracking-widest flex items-center gap-2">
                      <Flag className="w-4 h-4" /> Ideal Answer
                    </h4>
                    <div className="p-5 rounded-2xl bg-primary/10 border border-primary/20 space-y-4">
                      {currentCard.expectedFeatures.map((feat, i) => (
                        <div key={i} className="space-y-1">
                          <p className="font-medium text-foreground">• {feat.text}</p>
                          {feat.effect && <p className="text-sm text-primary/80 pl-4 border-l-2 border-primary/30">Effect: {feat.effect}</p>}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex justify-end pt-4 border-t border-white/10 mt-auto">
                  <Button 
                    onClick={handleNext}
                    size="lg"
                    className="rounded-xl px-8 font-bold bg-white text-black hover:bg-white/90"
                  >
                    Next Card <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
