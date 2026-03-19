import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { useStudyState } from "@/hooks/use-study-state";
import { useEditableData } from "@/hooks/use-editable-data";
import { useStudyTime } from "@/hooks/use-study-time";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer
} from "recharts";
import {
  Target, RotateCcw, AlertTriangle, TrendingUp, Clock, Timer, Check,
} from "lucide-react";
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

const MASTERY_COLORS = {
  confident: "#10b981",
  nearly: "#f59e0b",
  notyet: "#f97316",
  unseen: "#e5e7eb",
};

const MASTERY_LABELS = {
  confident: "Confident",
  nearly: "Shaky",
  notyet: "Not there",
  unseen: "Untouched",
};

function MasteryPill({ rating }: { rating: string }) {
  const styles: Record<string, string> = {
    confident: "bg-emerald-100 text-emerald-700",
    nearly: "bg-amber-100 text-amber-700",
    notyet: "bg-orange-100 text-orange-700",
    unseen: "bg-muted text-muted-foreground",
  };
  return (
    <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full", styles[rating] ?? styles.unseen)}>
      {MASTERY_LABELS[rating as keyof typeof MASTERY_LABELS] ?? "Unseen"}
    </span>
  );
}

export default function Progress() {
  const { getDeckStats, getDeckCompleteness, resetAll, progress } = useStudyState();
  const { getAllDecks } = useEditableData();
  const { todayMinutes, weekMinutes, dailyAvgMinutes, dailyGoalMinutes, setGoal } = useStudyTime();

  const allDecks = getAllDecks();
  const setWorkDecks = allDecks.filter((d) => d.type === "Set Work");
  const wlDecks = allDecks.filter((d) => d.type === "Wider Listening");

  // ── Set Works aggregate totals ──
  let totalEl = 0, confTotal = 0, nearlyTotal = 0, notyetTotal = 0, unseenTotal = 0;
  setWorkDecks.forEach((d) => {
    const n = d.elements.length;
    totalEl += n;
    const s = getDeckStats(d.id, n);
    confTotal += s.confident;
    nearlyTotal += s.nearly;
    notyetTotal += s.notyet;
    unseenTotal += s.unseen;
  });

  const overallPct = totalEl > 0 ? Math.round(((confTotal + nearlyTotal * 0.5) / totalEl) * 100) : 0;

  // ── WL aggregate ──
  let wlStudied = 0;
  wlDecks.forEach((d) => {
    const pct = getDeckCompleteness(d.id, d.elements.length);
    if (pct > 0) wlStudied++;
  });

  // ── Per-category chart ──
  const catData = CATEGORIES.map((cat) => {
    const decks = setWorkDecks.filter((d) => d.category === cat);
    let conf = 0, nearly = 0, notyet = 0, unseen = 0;
    decks.forEach((d) => {
      const s = getDeckStats(d.id, d.elements.length);
      conf += s.confident;
      nearly += s.nearly;
      notyet += s.notyet;
      unseen += s.unseen;
    });
    return { name: cat.replace(" & Jazz", "").replace(" Music", ""), confident: conf, nearly, notyet, unseen };
  });

  // ── Per-piece table ──
  const pieceData = setWorkDecks.map((d) => {
    const pct = getDeckCompleteness(d.id, d.elements.length);
    const stats = getDeckStats(d.id, d.elements.length);
    const shortTitle = d.title.replace(`${d.composer} – `, "");
    return { ...d, pct, stats, shortTitle };
  }).sort((a, b) => a.pct - b.pct);

  const weakest = pieceData.filter((p) => p.pct > 0 && p.pct < 70).slice(0, 3);
  const hasData = Object.keys(progress).length > 0;

  // ── WL piece table ──
  const wlPieceData = wlDecks.map((d) => {
    const pct = getDeckCompleteness(d.id, d.elements.length);
    const stats = getDeckStats(d.id, d.elements.length);
    const shortTitle = d.title.replace(`${d.composer} – `, "");
    return { ...d, pct, stats, shortTitle };
  }).sort((a, b) => a.pct - b.pct);

  // ── Daily recommendation ──
  const remaining = totalEl - confTotal;
  const daysLeft = Math.max(Math.ceil((new Date("2026-06-08").getTime() - Date.now()) / 86400000), 1);
  const elementsPerDay = Math.ceil(remaining / daysLeft);
  const recommendedMinutes = elementsPerDay * 3;

  // ── Goal editing ──
  const [goalInput, setGoalInput] = useState(String(dailyGoalMinutes));
  const [goalSaved, setGoalSaved] = useState(false);

  const handleSaveGoal = () => {
    const v = parseInt(goalInput, 10);
    if (!isNaN(v) && v > 0) {
      setGoal(v);
      setGoalSaved(true);
      setTimeout(() => setGoalSaved(false), 2000);
    }
  };

  const goalPct = dailyGoalMinutes > 0
    ? Math.min(100, Math.round((todayMinutes / dailyGoalMinutes) * 100))
    : 0;

  return (
    <div className="space-y-8">
      <Helmet>
        <title>Track Your A-Level Music Revision Progress | alevelmusicrevision.uk</title>
        <meta name="description" content="Track your Edexcel A-Level Music revision progress. See DR T SMITH element confidence across all 13 set works, wider listening coverage, study time and daily goals." />
        <link rel="canonical" href="https://alevelmusicrevision.uk/progress" />
      </Helmet>
      {/* Header */}
      <div className="flex items-center justify-between">
        <header>
          <h1 className="text-2xl font-display font-bold">Progress</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Track your mastery and study habits.</p>
        </header>
        {hasData && (
          <button
            onClick={() => { if (confirm("Reset all progress?")) resetAll(); }}
            className="text-xs text-muted-foreground hover:text-destructive flex items-center gap-1.5 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset all
          </button>
        )}
      </div>

      {/* ── Time Studied ── */}
      <section className="space-y-3">
        <h2 className="font-semibold text-foreground flex items-center gap-2">
          <Clock className="w-4 h-4 text-primary" /> Time Studied
        </h2>
        <div className="grid grid-cols-3 gap-4">
          <div className="card-panel p-4">
            <span className="section-label block mb-2">Today</span>
            <p className="text-2xl font-display font-bold">{todayMinutes}</p>
            <p className="text-xs text-muted-foreground mt-0.5">minutes</p>
          </div>
          <div className="card-panel p-4">
            <span className="section-label block mb-2">This Week</span>
            <p className="text-2xl font-display font-bold">{weekMinutes}</p>
            <p className="text-xs text-muted-foreground mt-0.5">minutes</p>
          </div>
          <div className="card-panel p-4">
            <span className="section-label block mb-2">Daily Avg</span>
            <p className="text-2xl font-display font-bold">{dailyAvgMinutes}</p>
            <p className="text-xs text-muted-foreground mt-0.5">min / day</p>
          </div>
        </div>

        {/* Daily goal */}
        <div className="card-panel p-5 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Timer className="w-4 h-4 text-primary" />
              <span className="font-medium text-sm text-foreground">Daily Goal</span>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min={1}
                max={300}
                value={goalInput}
                onChange={(e) => { setGoalInput(e.target.value); setGoalSaved(false); }}
                className="w-16 border border-border rounded px-2 py-1 text-sm text-center focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
              />
              <span className="text-sm text-muted-foreground">min / day</span>
              <button
                onClick={handleSaveGoal}
                className={cn(
                  "flex items-center gap-1 px-3 py-1 rounded text-xs font-medium transition-colors",
                  goalSaved ? "bg-emerald-100 text-emerald-700" : "btn-secondary"
                )}
              >
                {goalSaved ? <><Check className="w-3.5 h-3.5" /> Saved</> : "Save"}
              </button>
            </div>
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{todayMinutes} / {dailyGoalMinutes} min studied today</span>
              <span className={cn("font-semibold", goalPct >= 100 ? "text-emerald-600" : "text-primary")}>
                {goalPct}%
              </span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div
                className={cn("h-full rounded-full transition-all duration-700", goalPct >= 100 ? "bg-emerald-500" : "bg-primary")}
                style={{ width: `${goalPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Daily recommendation */}
        <div className="card-panel p-5 flex items-start gap-3">
          <Target className="w-5 h-5 text-amber-600 mt-0.5 shrink-0" />
          <div>
            <p className="text-sm font-semibold text-foreground">
              Aim for ~{recommendedMinutes} min/day
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              {remaining} element{remaining !== 1 ? "s" : ""} left to master across {daysLeft} days — that's{" "}
              <strong className="text-foreground">{elementsPerDay} element{elementsPerDay !== 1 ? "s" : ""} per day</strong> at roughly 3 minutes each.
            </p>
          </div>
        </div>
      </section>

      {/* ── Set Works Progress ── */}
      <section className="space-y-5">
        <h2 className="font-semibold text-lg text-foreground">Set Works Progress</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="card-panel p-5">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-4 h-4 text-primary" />
              <span className="section-label">Overall</span>
            </div>
            <p className="text-3xl font-display font-bold">{overallPct}%</p>
            <div className="mt-2 h-1.5 bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full" style={{ width: `${overallPct}%` }} />
            </div>
          </div>
          <div className="card-panel p-5">
            <span className="section-label block mb-2">Confident</span>
            <p className="text-3xl font-display font-bold text-emerald-600">{confTotal}</p>
            <p className="text-xs text-muted-foreground mt-1">of {totalEl} elements</p>
          </div>
          <div className="card-panel p-5">
            <span className="section-label block mb-2">Shaky</span>
            <p className="text-3xl font-display font-bold text-amber-600">{nearlyTotal}</p>
            <p className="text-xs text-muted-foreground mt-1">need more practice</p>
          </div>
          <div className="card-panel p-5">
            <span className="section-label block mb-2">Untouched</span>
            <p className="text-3xl font-display font-bold text-muted-foreground">{unseenTotal}</p>
            <p className="text-xs text-muted-foreground mt-1">not yet started</p>
          </div>
        </div>

        {hasData && (
          <div className="card-panel p-5 flex items-start gap-3">
            <TrendingUp className="w-5 h-5 text-primary mt-0.5 shrink-0" />
            <div>
              {overallPct >= 80 ? (
                <p className="text-sm font-medium">Excellent work — you're in the top range. Keep it up and review your weakest elements.</p>
              ) : overallPct >= 50 ? (
                <p className="text-sm font-medium">Good progress. Focus on moving your <span className="text-amber-600 font-semibold">{nearlyTotal} shaky</span> elements to confident.</p>
              ) : (
                <p className="text-sm font-medium">You're building foundations. Tackle untouched works systematically — even 20 minutes a day compounds fast.</p>
              )}
              <p className="text-xs text-muted-foreground mt-1">
                {notyetTotal > 0 && `${notyetTotal} element${notyetTotal > 1 ? "s" : ""} need reattempting.`}
                {unseenTotal > 0 && ` ${unseenTotal} element${unseenTotal > 1 ? "s" : ""} still untouched.`}
              </p>
            </div>
          </div>
        )}

        <div className="card-panel p-6">
          <h3 className="font-semibold text-foreground mb-5">Mastery by Category</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={catData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#9ca3af" }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} tickLine={false} axisLine={false} />
                <Tooltip
                  cursor={{ fill: "#f3f4f6" }}
                  contentStyle={{ background: "white", border: "1px solid #e5e7eb", borderRadius: "8px", fontSize: 12 }}
                />
                <Bar dataKey="confident" stackId="a" fill={MASTERY_COLORS.confident} name="Confident" />
                <Bar dataKey="nearly" stackId="a" fill={MASTERY_COLORS.nearly} name="Shaky" />
                <Bar dataKey="notyet" stackId="a" fill={MASTERY_COLORS.notyet} name="Not there" />
                <Bar dataKey="unseen" stackId="a" fill={MASTERY_COLORS.unseen} name="Untouched" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-5 mt-3 text-xs font-medium flex-wrap">
            {Object.entries(MASTERY_COLORS).map(([k, c]) => (
              <div key={k} className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: c }}></div>
                {MASTERY_LABELS[k as keyof typeof MASTERY_LABELS]}
              </div>
            ))}
          </div>
        </div>

        {weakest.length > 0 && (
          <div className="card-panel p-6">
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <h3 className="font-semibold text-foreground">Needs Attention</h3>
            </div>
            <div className="space-y-3">
              {weakest.map((p) => (
                <div key={p.id} className="flex items-center gap-4">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{p.shortTitle}</p>
                    <p className="text-xs text-muted-foreground">{p.composer}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <div className="w-20 h-1.5 bg-muted rounded-full overflow-hidden">
                      <div className="h-full rounded-full bg-amber-500" style={{ width: `${p.pct}%` }} />
                    </div>
                    <span className="text-xs font-semibold text-amber-600 w-8 text-right">{p.pct}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="card-panel p-6">
          <h3 className="font-semibold text-foreground mb-4">All Set Work Pieces</h3>
          <div className="space-y-2">
            {pieceData.map((p) => (
              <div key={p.id} className="flex items-center gap-4 py-2 border-b border-border last:border-0">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{p.shortTitle}</p>
                  <p className="text-xs text-muted-foreground">{p.composer} · {p.elements.length} elements</p>
                </div>
                <div className="hidden sm:flex items-center gap-1.5 shrink-0">
                  <span className="text-[10px] text-emerald-600 font-semibold">{p.stats.confident}✓</span>
                  <span className="text-[10px] text-amber-600 font-semibold">{p.stats.nearly}~</span>
                  <span className="text-[10px] text-orange-500 font-semibold">{p.stats.notyet}✗</span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
                    <div
                      className={cn("h-full rounded-full", p.pct >= 80 ? "bg-emerald-500" : p.pct >= 50 ? "bg-amber-500" : p.pct > 0 ? "bg-orange-400" : "bg-transparent")}
                      style={{ width: `${p.pct}%` }}
                    />
                  </div>
                  <span className={cn("text-xs font-semibold w-8 text-right", p.pct >= 80 ? "text-emerald-600" : p.pct >= 50 ? "text-amber-600" : p.pct > 0 ? "text-orange-500" : "text-muted-foreground")}>
                    {p.pct}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Wider Listening Progress ── */}
      <section className="space-y-4">
        <h2 className="font-semibold text-lg text-foreground">Wider Listening Progress</h2>

        <div className="grid grid-cols-2 gap-4">
          <div className="card-panel p-5">
            <span className="section-label block mb-2">Pieces Studied</span>
            <p className="text-3xl font-display font-bold text-violet-600">{wlStudied}</p>
            <p className="text-xs text-muted-foreground mt-1">of {wlDecks.length} pieces</p>
          </div>
          <div className="card-panel p-5">
            <span className="section-label block mb-2">Still Untouched</span>
            <p className="text-3xl font-display font-bold text-muted-foreground">{wlDecks.length - wlStudied}</p>
            <p className="text-xs text-muted-foreground mt-1">pieces not yet studied</p>
          </div>
        </div>

        {wlPieceData.length > 0 && (
          <div className="card-panel p-6">
            <h3 className="font-semibold text-foreground mb-4">All Wider Listening Pieces</h3>
            <div className="space-y-2">
              {wlPieceData.map((p) => (
                <div key={p.id} className="flex items-center gap-4 py-2 border-b border-border last:border-0">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{p.shortTitle}</p>
                    <p className="text-xs text-muted-foreground">{p.composer} · {p.category}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className={cn("h-full rounded-full", p.pct >= 80 ? "bg-emerald-500" : p.pct >= 50 ? "bg-amber-500" : p.pct > 0 ? "bg-violet-400" : "bg-transparent")}
                        style={{ width: `${p.pct}%` }}
                      />
                    </div>
                    <span className={cn("text-xs font-semibold w-8 text-right", p.pct >= 80 ? "text-emerald-600" : p.pct >= 50 ? "text-amber-600" : p.pct > 0 ? "text-violet-500" : "text-muted-foreground")}>
                      {p.pct > 0 ? `${p.pct}%` : "—"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
