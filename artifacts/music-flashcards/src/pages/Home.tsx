import { useState, useEffect } from "react";
import { Link } from "wouter";
import { differenceInDays, differenceInHours, differenceInMinutes, differenceInSeconds } from "date-fns";
import { BookOpen, Headphones, Trophy, Play, ArrowRight } from "lucide-react";
import { useStudyState } from "@/hooks/use-study-state";
import { flashcardData } from "@/data/flashcardData";
import { motion } from "framer-motion";

const EXAM_DATE = new Date('2026-06-08T09:00:00');

function getTimeLeft() {
  const now = new Date();
  if (now >= EXAM_DATE) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: differenceInDays(EXAM_DATE, now),
    hours: differenceInHours(EXAM_DATE, now) % 24,
    minutes: differenceInMinutes(EXAM_DATE, now) % 60,
    seconds: differenceInSeconds(EXAM_DATE, now) % 60,
  };
}

function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="glass-panel p-6 rounded-3xl relative overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 opacity-50 transition-opacity group-hover:opacity-100" />
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h2 className="text-sm font-semibold text-primary uppercase tracking-widest mb-1">A-Level Music Exam</h2>
          <p className="text-2xl md:text-3xl font-display font-bold text-foreground">Monday 8 June 2026</p>
        </div>
        
        <div className="flex gap-4 text-center">
          {[
            { label: 'Days', value: timeLeft.days },
            { label: 'Hours', value: timeLeft.hours },
            { label: 'Mins', value: timeLeft.minutes },
            { label: 'Secs', value: timeLeft.seconds },
          ].map((item) => (
            <div key={item.label} className="flex flex-col items-center">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-card rounded-2xl border border-white/10 flex items-center justify-center text-2xl md:text-4xl font-display font-bold text-foreground shadow-inner">
                {String(item.value).padStart(2, '0')}
              </div>
              <span className="text-xs text-muted-foreground mt-2 font-medium uppercase tracking-wider">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function GoalRing({ progress, target, label, color }: { progress: number, target: number, label: string, color: string }) {
  const percentage = Math.min(100, Math.round((progress / target) * 100));
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
      <div className="relative w-20 h-20 flex items-center justify-center">
        <svg className="w-full h-full transform -rotate-90">
          <circle 
            cx="40" cy="40" r={radius} 
            stroke="currentColor" 
            strokeWidth="6" 
            fill="transparent" 
            className="text-white/10" 
          />
          <motion.circle 
            cx="40" cy="40" r={radius} 
            stroke="currentColor" 
            strokeWidth="6" 
            fill="transparent" 
            className={color}
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1, ease: "easeOut" }}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute flex flex-col items-center justify-center">
          <span className="text-lg font-bold font-display">{percentage}%</span>
        </div>
      </div>
      <div>
        <h4 className="font-medium text-foreground">{label}</h4>
        <p className="text-sm text-muted-foreground mt-1">
          {progress} / {target} mins
        </p>
      </div>
    </div>
  );
}

export default function Home() {
  const { goals, progress } = useStudyState();
  
  // Calculate total stats
  let totalCards = 0;
  let masteredCards = 0;
  
  flashcardData.forEach(deck => {
    const deckCards = deck.elements.reduce((acc, el) => acc + el.features.length, 0);
    totalCards += deckCards;
    
    if (progress[deck.id]) {
      Object.values(progress[deck.id].cards).forEach(card => {
        if (card.masteryLevel >= 3) masteredCards++;
      });
    }
  });

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header>
        <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground">Welcome back.</h1>
        <p className="text-muted-foreground mt-2 text-lg">Time to master your set works.</p>
      </header>

      <CountdownTimer />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Actions */}
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Link 
              href="/set-works" 
              className="group block p-8 rounded-3xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 shadow-lg hover:shadow-primary/20"
            >
              <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center mb-6 shadow-lg shadow-primary/30 group-hover:scale-110 transition-transform">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-display font-bold text-foreground mb-2">Set Works</h3>
              <p className="text-muted-foreground mb-6 line-clamp-2">Study DR T SMITH features for all 18 set works.</p>
              <div className="flex items-center text-primary font-medium group-hover:gap-2 transition-all">
                Browse Decks <ArrowRight className="w-4 h-4 ml-1" />
              </div>
            </Link>

            <Link 
              href="/wider-listening" 
              className="group block p-8 rounded-3xl bg-gradient-to-br from-accent/20 to-accent/5 border border-accent/20 hover:border-accent/50 transition-all duration-300 hover:-translate-y-1 shadow-lg hover:shadow-accent/20"
            >
              <div className="w-12 h-12 rounded-2xl bg-accent flex items-center justify-center mb-6 shadow-lg shadow-accent/30 group-hover:scale-110 transition-transform">
                <Headphones className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-display font-bold text-foreground mb-2">Wider Listening</h3>
              <p className="text-muted-foreground mb-6 line-clamp-2">Compare and contrast pieces for Question 6.</p>
              <div className="flex items-center text-accent font-medium group-hover:gap-2 transition-all">
                Start Studying <ArrowRight className="w-4 h-4 ml-1" />
              </div>
            </Link>
          </div>
        </div>

        {/* Sidebar Widgets */}
        <div className="space-y-6">
          <div className="glass-panel p-6 rounded-3xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold font-display">Daily Goals</h3>
            </div>
            <div className="space-y-4">
              <GoalRing 
                progress={goals.setWorksProgress} 
                target={goals.setWorksMinutes} 
                label="Set Works" 
                color="text-primary" 
              />
              <GoalRing 
                progress={goals.widerListeningProgress} 
                target={goals.widerListeningMinutes} 
                label="Wider Listening" 
                color="text-accent" 
              />
            </div>
          </div>

          <div className="glass-panel p-6 rounded-3xl bg-gradient-to-br from-success/10 to-transparent">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-success/20 rounded-xl">
                <Trophy className="w-6 h-6 text-success" />
              </div>
              <div>
                <h4 className="font-bold text-foreground text-lg">{masteredCards} <span className="text-muted-foreground text-sm font-normal">/ {totalCards}</span></h4>
                <p className="text-sm font-medium text-success mt-1">Cards Mastered</p>
              </div>
            </div>
            <div className="mt-4 w-full h-2 bg-black/20 rounded-full overflow-hidden">
              <div 
                className="h-full bg-success rounded-full" 
                style={{ width: `${Math.min(100, (masteredCards/totalCards)*100)}%` }} 
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
