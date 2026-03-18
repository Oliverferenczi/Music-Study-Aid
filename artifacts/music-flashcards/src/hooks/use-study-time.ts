import { useState, useEffect, useCallback } from "react";
import { useAppAuth } from "@/contexts/AuthContext";
import { supabase } from "@/lib/supabase";

const TIME_STORAGE_KEY = "music-study-time-v1";
const GOAL_STORAGE_KEY = "music-study-goal-v1";

interface StudyEntry {
  start: number;
  end: number;
}

interface TimeData {
  sessions: StudyEntry[];
}

function getTimeData(): TimeData {
  try {
    const raw = localStorage.getItem(TIME_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return { sessions: [] };
}

function saveTimeData(data: TimeData) {
  try {
    localStorage.setItem(TIME_STORAGE_KEY, JSON.stringify(data));
  } catch {}
}

function startOfDay(date: Date): number {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

function minutesInRange(sessions: StudyEntry[], fromMs: number): number {
  const now = Date.now();
  const total = sessions
    .filter((s) => s.end >= fromMs && s.start <= now)
    .reduce((acc, s) => acc + (s.end - s.start), 0);
  return total / 60000;
}

async function fetchGoalFromSupabase(): Promise<number | null> {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return null;
    const { data } = await supabase
      .from("edits")
      .select("content")
      .eq("user_id", user.id)
      .eq("edit_key", "study-goal-minutes")
      .single();
    if (data?.content) return parseInt(data.content, 10);
  } catch {}
  return null;
}

async function saveGoalToSupabase(minutes: number): Promise<void> {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;
    await supabase.from("edits").upsert(
      {
        user_id: user.id,
        edit_key: "study-goal-minutes",
        content: String(minutes),
      },
      { onConflict: "user_id,edit_key" }
    );
  } catch {}
}

export function useStudyTime() {
  const { isAuthenticated } = useAppAuth();

  const [todayMinutes, setTodayMinutes] = useState(0);
  const [weekMinutes, setWeekMinutes] = useState(0);

  const [dailyGoalMinutes, setDailyGoalMinutes] = useState<number>(() => {
    try {
      const raw = localStorage.getItem(GOAL_STORAGE_KEY);
      return raw ? parseInt(raw, 10) : 30;
    } catch {
      return 30;
    }
  });

  const refresh = useCallback(() => {
    const data = getTimeData();
    const now = new Date();
    const todayStart = startOfDay(now);
    const weekStart = todayStart - 6 * 24 * 60 * 60 * 1000;
    setTodayMinutes(Math.round(minutesInRange(data.sessions, todayStart)));
    setWeekMinutes(Math.round(minutesInRange(data.sessions, weekStart)));
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  useEffect(() => {
    if (isAuthenticated) {
      fetchGoalFromSupabase().then((minutes) => {
        if (minutes !== null && !isNaN(minutes)) {
          setDailyGoalMinutes(minutes);
          try {
            localStorage.setItem(GOAL_STORAGE_KEY, String(minutes));
          } catch {}
        }
      });
    }
  }, [isAuthenticated]);

  const recordSession = useCallback(
    (durationMs: number) => {
      if (durationMs < 15000) return;
      const now = Date.now();
      const data = getTimeData();
      const cutoff = now - 30 * 24 * 60 * 60 * 1000;
      data.sessions = [
        ...data.sessions.filter((s) => s.end >= cutoff),
        { start: now - durationMs, end: now },
      ];
      saveTimeData(data);
      refresh();
    },
    [refresh]
  );

  const setGoal = useCallback(
    (minutes: number) => {
      const clamped = Math.max(1, Math.round(minutes));
      setDailyGoalMinutes(clamped);
      try {
        localStorage.setItem(GOAL_STORAGE_KEY, String(clamped));
      } catch {}
      if (isAuthenticated) {
        saveGoalToSupabase(clamped);
      }
    },
    [isAuthenticated]
  );

  const dailyAvgMinutes = weekMinutes > 0 ? Math.round(weekMinutes / 7) : 0;

  return {
    todayMinutes,
    weekMinutes,
    dailyAvgMinutes,
    dailyGoalMinutes,
    recordSession,
    setGoal,
  };
}
