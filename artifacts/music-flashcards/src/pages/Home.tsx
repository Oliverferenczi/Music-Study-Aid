import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "wouter";
import { flashcardData } from "@/data/flashcardData";
import { useStudyState } from "@/hooks/use-study-state";
import { useStudyTime } from "@/hooks/use-study-time";
import {
  BookOpen,
  FlaskConical,
  BarChart2,
  Clock,
  Flame,
  Target,
  ChevronRight,
  Headphones,
  Layers,
  Timer,
} from "lucide-react";
import { cn } from "@/lib/utils";

function getTimeLeftFor(target: Date) {
  const now = new Date();
  const diff = target.getTime() - now.getTime();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, total: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((diff % (1000 * 60)) / 1000),
    total: diff,
  };
}

const EXAM_DATE = new Date("2026-06-08T09:00:00");
const COMP_DATE = new Date("2026-05-07T09:00:00");

function CountdownBlock({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <span className="text-2xl md:text-3xl font-display font-bold text-foreground tabular-nums">
        {String(value).padStart(2, "0")}
      </span>
      <span className="text-[9px] text-muted-foreground uppercase tracking-widest mt-1">{label}</span>
    </div>
  );
}

export default function Home() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeftFor(EXAM_DATE));
  const [compLeft, setCompLeft] = useState(getTimeLeftFor(COMP_DATE));
  const { getDeckStats, getDeckCompleteness } = useStudyState();
  const { todayMinutes, dailyGoalMinutes } = useStudyTime();

  useEffect(() => {
    const id = setInterval(() => {
      setTimeLeft(getTimeLeftFor(EXAM_DATE));
      setCompLeft(getTimeLeftFor(COMP_DATE));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const setWorksDecks = flashcardData.filter((d) => d.type === "Set Work");
  let totalElements = 0;
  let confidentCount = 0;
  let nearlyCount = 0;
  let unseenCount = 0;

  setWorksDecks.forEach((deck) => {
    const n = deck.elements.length;
    totalElements += n;
    const s = getDeckStats(deck.id, n);
    confidentCount += s.confident;
    nearlyCount += s.nearly;
    unseenCount += s.unseen;
  });

  const overallPct = totalElements > 0
    ? Math.round(((confidentCount + nearlyCount * 0.5) / totalElements) * 100)
    : 0;

  const urgencyDays = timeLeft.days;
  let urgencyMsg = "";
  let urgencyColor = "text-success";
  if (urgencyDays < 14) { urgencyMsg = "Final push — make every session count."; urgencyColor = "text-destructive"; }
  else if (urgencyDays < 30) { urgencyMsg = "Getting close. Prioritise your weakest works."; urgencyColor = "text-warning"; }
  else { urgencyMsg = "Good time to build strong foundations."; urgencyColor = "text-success"; }

  const categories = [
    "Vocal Music", "Instrumental Music", "Music for Film",
    "Popular Music & Jazz", "Fusions", "New Directions"
  ] as const;

  const catStats = categories.map((cat) => {
    const decks = setWorksDecks.filter((d) => d.category === cat);
    const totalEl = decks.reduce((a, d) => a + d.elements.length, 0);
    let score = 0;
    decks.forEach((d) => {
      const s = getDeckStats(d.id, d.elements.length);
      score += s.confident + s.nearly * 0.5;
    });
    const pct = totalEl > 0 ? Math.round((score / totalEl) * 100) : 0;
    return { cat, pct, totalEl };
  });

  // Daily recommendation
  const remaining = totalElements - confidentCount;
  const daysLeft = Math.max(urgencyDays, 1);
  const elementsPerDay = Math.ceil(remaining / daysLeft);
  const recommendedMinutes = elementsPerDay * 3;

  // Daily goal progress
  const goalPct = dailyGoalMinutes > 0 ? Math.min(100, Math.round((todayMinutes / dailyGoalMinutes) * 100)) : 0;

  return (
    <div className="space-y-8">
      <Helmet>
        <title>Free Edexcel A-Level Music Revision — Set Works Flashcards &amp; Notes | alevelmusicrevision.uk</title>
        <meta name="description" content="Free Edexcel A-Level Music revision. Master all 13 set works with DR T SMITH flashcards, Q6 wider listening comparisons, AI-marked test mode and progress tracking." />
        <link rel="canonical" href="https://alevelmusicrevision.uk/" />
      </Helmet>
      {/* Header */}
      <header>
        <h1 className="text-3xl font-display font-bold text-foreground">A-Level Music Revision</h1>
        <p className="text-muted-foreground mt-1">Welcome back — time to revise.</p>
      </header>

      {/* Countdowns */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="card-panel p-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="section-label">Coursework Deadline</p>
              <p className="text-sm text-foreground font-medium mt-0.5">Composition · Performance · Remix</p>
              <p className="text-xs text-muted-foreground mt-0.5">Thursday 7 May 2026</p>
            </div>
            <div className={`text-xs font-semibold px-2.5 py-1 rounded-full bg-muted ${compLeft.days < 14 ? "text-destructive" : compLeft.days < 30 ? "text-warning" : "text-amber-600"}`}>
              {compLeft.days < 14 ? "Urgent" : compLeft.days < 30 ? "Soon" : "Coming up"}
            </div>
          </div>
          <div className="flex items-center gap-4 py-1">
            <CountdownBlock value={compLeft.days} label="days" />
            <span className="text-xl text-muted-foreground font-light">:</span>
            <CountdownBlock value={compLeft.hours} label="hrs" />
            <span className="text-xl text-muted-foreground font-light">:</span>
            <CountdownBlock value={compLeft.minutes} label="mins" />
            <span className="text-xl text-muted-foreground font-light">:</span>
            <CountdownBlock value={compLeft.seconds} label="secs" />
          </div>
        </div>

        <div className="card-panel p-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="section-label">Exam Countdown</p>
              <p className="text-sm text-foreground font-medium mt-0.5">Edexcel Music Written Exam</p>
              <p className="text-xs text-muted-foreground mt-0.5">Monday 8 June 2026</p>
            </div>
            <div className={`text-xs font-semibold px-2.5 py-1 rounded-full bg-muted ${urgencyColor}`}>
              {urgencyDays < 14 ? "Urgent" : urgencyDays < 30 ? "Soon" : "On track"}
            </div>
          </div>
          <div className="flex items-center gap-4 py-1">
            <CountdownBlock value={timeLeft.days} label="days" />
            <span className="text-xl text-muted-foreground font-light">:</span>
            <CountdownBlock value={timeLeft.hours} label="hrs" />
            <span className="text-xl text-muted-foreground font-light">:</span>
            <CountdownBlock value={timeLeft.minutes} label="mins" />
            <span className="text-xl text-muted-foreground font-light">:</span>
            <CountdownBlock value={timeLeft.seconds} label="secs" />
          </div>
          <p className={`text-xs mt-3 font-medium ${urgencyColor}`}>{urgencyMsg}</p>
        </div>
      </div>

      {/* Daily goal + recommendation */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="card-panel p-4 space-y-3">
          <div className="flex items-center gap-2">
            <Timer className="w-4 h-4 text-primary" />
            <span className="section-label">Today's Study Goal</span>
          </div>
          <div className="flex items-center justify-between">
            <span className={cn("text-2xl font-display font-bold", goalPct >= 100 ? "text-emerald-600" : "text-foreground")}>
              {todayMinutes} <span className="text-sm font-normal text-muted-foreground">/ {dailyGoalMinutes} min</span>
            </span>
            {goalPct >= 100 && (
              <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                Done
              </span>
            )}
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div
              className={cn("h-full rounded-full transition-all duration-700", goalPct >= 100 ? "bg-emerald-500" : "bg-primary")}
              style={{ width: `${goalPct}%` }}
            />
          </div>
          <p className="text-xs text-muted-foreground">
            {goalPct >= 100
              ? "Goal complete! Keep going."
              : goalPct >= 50
              ? `${dailyGoalMinutes - todayMinutes} min left to hit today's goal.`
              : `Study ${dailyGoalMinutes - todayMinutes} more min to reach your goal.`}
          </p>
        </div>

        <div className="card-panel p-4 space-y-3">
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4 text-amber-600" />
            <span className="section-label">Daily Recommendation</span>
          </div>
          <p className="text-2xl font-display font-bold">
            ~{recommendedMinutes} <span className="text-sm font-normal text-muted-foreground">min / day</span>
          </p>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {remaining} element{remaining !== 1 ? "s" : ""} left to master across{" "}
            {urgencyDays} days — aim for roughly{" "}
            <strong className="text-foreground">{elementsPerDay} element{elementsPerDay !== 1 ? "s" : ""} per day</strong>.
          </p>
        </div>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Link href="/flashcards" className="card-panel card-hover p-5 group flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
            <Layers className="w-4 h-4 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-foreground text-sm">Set Works</h3>
            <p className="text-xs text-muted-foreground mt-0.5 leading-snug">Memorise DR T SMITH elements</p>
          </div>
          <ChevronRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors mt-0.5 shrink-0" />
        </Link>

        <Link href="/flashcards?tab=wl" className="card-panel card-hover p-5 group flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-violet-50 flex items-center justify-center shrink-0 group-hover:bg-violet-100 transition-colors">
            <Headphones className="w-4 h-4 text-violet-600" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-foreground text-sm">Wider Listening</h3>
            <p className="text-xs text-muted-foreground mt-0.5 leading-snug">Compare &amp; contrast pieces</p>
          </div>
          <ChevronRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-violet-600 transition-colors mt-0.5 shrink-0" />
        </Link>

        <Link href="/test" className="card-panel card-hover p-5 group flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-indigo-50 flex items-center justify-center shrink-0 group-hover:bg-indigo-100 transition-colors">
            <FlaskConical className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-foreground text-sm">Test Mode</h3>
            <p className="text-xs text-muted-foreground mt-0.5 leading-snug">AI checks your recall</p>
          </div>
          <ChevronRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-indigo-600 transition-colors mt-0.5 shrink-0" />
        </Link>

        <Link href="/progress" className="card-panel card-hover p-5 group flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-emerald-50 flex items-center justify-center shrink-0 group-hover:bg-emerald-100 transition-colors">
            <BarChart2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-foreground text-sm">Progress</h3>
            <p className="text-xs text-muted-foreground mt-0.5 leading-snug">Track your mastery</p>
          </div>
          <ChevronRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-emerald-600 transition-colors mt-0.5 shrink-0" />
        </Link>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="card-panel p-4">
          <div className="flex items-center gap-2 mb-2">
            <Target className="w-4 h-4 text-primary" />
            <span className="section-label">Overall</span>
          </div>
          <p className="text-2xl font-display font-bold">{overallPct}%</p>
          <p className="text-xs text-muted-foreground mt-0.5">completion</p>
        </div>
        <div className="card-panel p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
            <span className="section-label">Confident</span>
          </div>
          <p className="text-2xl font-display font-bold text-emerald-600">{confidentCount}</p>
          <p className="text-xs text-muted-foreground mt-0.5">of {totalElements} elements</p>
        </div>
        <div className="card-panel p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-amber-500 inline-block"></span>
            <span className="section-label">Shaky</span>
          </div>
          <p className="text-2xl font-display font-bold text-amber-600">{nearlyCount}</p>
          <p className="text-xs text-muted-foreground mt-0.5">need more work</p>
        </div>
        <div className="card-panel p-4">
          <div className="flex items-center gap-2 mb-2">
            <Flame className="w-4 h-4 text-muted-foreground" />
            <span className="section-label">Untouched</span>
          </div>
          <p className="text-2xl font-display font-bold text-muted-foreground">{unseenCount}</p>
          <p className="text-xs text-muted-foreground mt-0.5">not yet studied</p>
        </div>
      </div>

      {/* Category progress */}
      <div className="card-panel p-6">
        <div className="flex items-center gap-2 mb-5">
          <BarChart2 className="w-4 h-4 text-primary" />
          <h2 className="font-semibold text-foreground">Progress by Category</h2>
        </div>
        <div className="space-y-4">
          {catStats.map(({ cat, pct }) => (
            <div key={cat}>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm font-medium text-foreground">{cat}</span>
                <span className="text-sm font-semibold text-primary">{pct}%</span>
              </div>
              <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-700"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {overallPct < 50 && (
          <div className="mt-5 pt-4 border-t border-border">
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">Tip: </span>
              Focus on {catStats.sort((a, b) => a.pct - b.pct)[0].cat} — it's your weakest category right now.
            </p>
          </div>
        )}
      </div>

      {/* Days to exam urgency */}
      <div className="card-panel p-5 flex items-center gap-4">
        <Clock className="w-5 h-5 text-muted-foreground shrink-0" />
        <div>
          <p className="text-sm font-medium text-foreground">
            {urgencyDays} days left — that's{" "}
            <span className="font-semibold text-primary">
              {Math.floor(urgencyDays * (totalElements - confidentCount) / Math.max(urgencyDays, 1))} elements
            </span>{" "}
            you still need to get confident on.
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            {confidentCount} elements mastered · {totalElements - confidentCount} remaining
          </p>
        </div>
      </div>
    </div>
  );
}
