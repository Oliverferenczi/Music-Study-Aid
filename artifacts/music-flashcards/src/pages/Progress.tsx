import { useStudyState } from "@/hooks/use-study-state";
import { flashcardData } from "@/data/flashcardData";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { Trophy, Clock, Brain, Target } from "lucide-react";

export default function Progress() {
  const { progress, goals, getDeckStats } = useStudyState();

  // Compute aggregate stats
  let totalMastered = 0;
  let totalCards = 0;
  let totalInProgress = 0;

  const chartData = flashcardData.map(deck => {
    const deckCards = deck.elements.reduce((acc, el) => acc + el.features.length, 0);
    totalCards += deckCards;
    
    const stats = getDeckStats(deck.id, deckCards);
    totalMastered += stats.mastered;
    totalInProgress += stats.inProgress;

    return {
      name: deck.composer.split(' ')[deck.composer.split(' ').length - 1], // Just last name for chart
      mastered: stats.mastered,
      inProgress: stats.inProgress,
      unseen: stats.unseen
    };
  });

  const overallMasteryPct = totalCards > 0 ? Math.round((totalMastered / totalCards) * 100) : 0;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header>
        <h1 className="text-4xl font-display font-bold text-foreground">Progress Dashboard</h1>
        <p className="text-muted-foreground mt-2 text-lg">Track your mastery and study habits.</p>
      </header>

      {/* Top Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-panel p-6 rounded-3xl">
          <Trophy className="w-8 h-8 text-primary mb-4" />
          <h3 className="text-3xl font-display font-bold">{overallMasteryPct}%</h3>
          <p className="text-sm font-medium text-muted-foreground mt-1">Overall Mastery</p>
        </div>
        <div className="glass-panel p-6 rounded-3xl">
          <Brain className="w-8 h-8 text-accent mb-4" />
          <h3 className="text-3xl font-display font-bold">{totalMastered}</h3>
          <p className="text-sm font-medium text-muted-foreground mt-1">Cards Mastered</p>
        </div>
        <div className="glass-panel p-6 rounded-3xl">
          <Target className="w-8 h-8 text-success mb-4" />
          <h3 className="text-3xl font-display font-bold">{totalInProgress}</h3>
          <p className="text-sm font-medium text-muted-foreground mt-1">Learning Queue</p>
        </div>
        <div className="glass-panel p-6 rounded-3xl">
          <Clock className="w-8 h-8 text-warning mb-4" />
          <h3 className="text-3xl font-display font-bold">{goals.setWorksProgress + goals.widerListeningProgress}</h3>
          <p className="text-sm font-medium text-muted-foreground mt-1">Mins Today</p>
        </div>
      </div>

      {/* Chart Section */}
      <div className="glass-panel p-6 md:p-8 rounded-3xl">
        <h2 className="text-xl font-display font-bold mb-6">Mastery by Composer</h2>
        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 20, right: 0, left: -20, bottom: 0 }}>
              <XAxis dataKey="name" stroke="#ffffff40" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#ffffff40" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                cursor={{fill: '#ffffff10'}}
                contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '1rem' }}
              />
              <Bar dataKey="mastered" stackId="a" fill="hsl(var(--success))" radius={[0, 0, 4, 4]} />
              <Bar dataKey="inProgress" stackId="a" fill="hsl(var(--warning))" />
              <Bar dataKey="unseen" stackId="a" fill="hsl(var(--muted))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="flex justify-center gap-6 mt-6 text-sm font-medium">
          <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-success"></div> Mastered</div>
          <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-warning"></div> Learning</div>
          <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-muted"></div> Unseen</div>
        </div>
      </div>
    </div>
  );
}
