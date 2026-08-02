import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { GlassCard } from "@/components/ui/glass-card";
import { AppBottomNav } from "@/components/ui/app-bottom-nav";
import { staggerContainer, fadeUp } from "@/styles/theme/motion";
import { cn } from "@/lib/utils";
import {
  addDaysISO,
  createHabitLog,
  getErrorMessage,
  getFreezeEvents,
  getHabits,
  getHistoryCalendar,
  getLogsForDate,
  getProfile,
  getSessionUser,
  getSettings,
  getTreeHistory,
  getTreeState,
  todayISO,
  updateHabitLog,
  type HabitLogStatus,
} from "@/lib/api";
import type { HabitsRow } from "@/types/database";

type Habit = {
  id: string;
  name: string;
  category: string;
  completed: boolean;
};

type Stat = {
  id: string;
  label: string;
  value: string;
  icon: () => React.ReactElement;
  color: string;
};

type Activity = {
  id: string;
  text: string;
  time: string;
};

type Reminder = {
  id: string;
  label: string;
  time: string;
};

type QuickAction = {
  id: string;
  label: string;
  icon: () => React.ReactElement;
  to?: string;
};

const LEVEL_NAMES = [
  "Seed",
  "Sapling",
  "Young Tree",
  "Blooming Tree",
  "Flourishing Tree",
  "Mighty Tree",
];

function frequencyLabel(frequencyType: string): string {
  if (frequencyType === "weekly") return "Weekly";
  return "Daily";
}

function formatTimeLabel(value: string): string {
  const match = /^(\d{2}):(\d{2})/.exec(value);
  if (!match) return value;
  let hours = Number(match[1]);
  const minutes = match[2];
  const suffix = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;
  return `${hours}:${minutes} ${suffix}`;
}

function FlameIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l2.9 6.26 6.6.72-4.94 4.48 1.36 6.54L12 16.9 6.08 20l1.36-6.54L2.5 8.98l6.6-.72L12 2z" />
    </svg>
  );
}

function TreeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22v-6" />
      <path d="M12 16c-3.5 0-6-2.5-6-6 0-3 2.5-5.5 6-7 3.5 1.5 6 4 6 7 0 3.5-2.5 6-6 6z" />
      <path d="M8 12c-2.5 0-4-1.5-4-4 0-2 1.5-3.5 4-5M16 12c2.5 0 4-1.5 4-4 0-2-1.5-3.5-4-5" />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  );
}

function TimerIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 2h4" />
      <path d="M12 14v-4" />
      <circle cx="12" cy="14" r="8" />
    </svg>
  );
}

function LotusIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20c-4 0-7-3-7-7 2 0 3.5 1 5 2 .5-4.5 1-9 2-13 1 4 1.5 8.5 2 13 1.5-1 3-2 5-2 0 4-3 7-7 7z" />
    </svg>
  );
}

function SnowflakeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9 4.9 19.1" />
    </svg>
  );
}

function HeroTree() {
  return (
    <svg width="120" height="140" viewBox="0 0 120 140" fill="none" className="overflow-visible">
      <ellipse cx="60" cy="126" rx="32" ry="8" fill="#6abf7a" opacity="0.12" />
      <path
        d="M60 122 C60 104 60.5 86 60.5 66"
        stroke="#8aa08d"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M60.5 88 C50 80 44 72 42.5 62 M60.5 78 C71 70 77 60 78.5 50"
        stroke="#8aa08d"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="60" cy="46" r="19" fill="#6abf7a" opacity="0.9" />
      <circle cx="48" cy="60" r="13" fill="#7dcc8c" opacity="0.85" />
      <circle cx="73" cy="60" r="13" fill="#5fae6d" opacity="0.85" />
      <circle cx="60" cy="68" r="11" fill="#6abf7a" opacity="0.75" />
      <circle cx="40" cy="48" r="7" fill="#7dcc8c" opacity="0.55" />
      <circle cx="80" cy="46" r="7" fill="#6abf7a" opacity="0.55" />
    </svg>
  );
}

function CompletionRing({ percent }: { percent: number }) {
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  return (
    <div className="flex items-center gap-4">
      <div className="relative w-[72px] h-[72px] shrink-0">
        <svg width="72" height="72" viewBox="0 0 64 64" className="-rotate-90">
          <circle cx="32" cy="32" r={radius} stroke="rgba(255,255,255,0.1)" strokeWidth="6" fill="none" />
          <motion.circle
            cx="32"
            cy="32"
            r={radius}
            stroke="#6abf7a"
            strokeWidth="6"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: circumference * (1 - percent / 100) }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          />
        </svg>
      </div>
      <div className="flex flex-col">
        <span className="text-display-lg-mobile text-white tabular-nums leading-none tracking-tight">
          {percent}%
        </span>
        <span className="text-[11px] text-white/50 uppercase tracking-widest mt-1.5">
          Complete
        </span>
      </div>
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-label-sm text-white/70 uppercase tracking-widest mb-3">
      {children}
    </h2>
  );
}

function StatCard({ stat, onClick }: { stat: Stat; onClick?: () => void }) {
  const Icon = stat.icon;
  return (
    <GlassCard
      padded={false}
      className="p-3.5 flex flex-col gap-1.5"
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      <span style={{ color: stat.color }} className="inline-flex">
        <Icon />
      </span>
      <span className="text-body-lg font-semibold text-white leading-tight">
        {stat.value}
      </span>
      <span className="text-label-sm text-white/50 uppercase tracking-wider">
        {stat.label}
      </span>
    </GlassCard>
  );
}

const QUICK_ACTIONS: QuickAction[] = [
  { id: "habit", label: "+ Habit", icon: PlusIcon, to: "/habits/new" },
  { id: "focus", label: "Focus", icon: TimerIcon, to: "/focus" },
  { id: "meditate", label: "Meditate", icon: LotusIcon },
  { id: "freeze", label: "Freeze", icon: SnowflakeIcon },
];

function computeStreak(logsByDate: Map<string, number>, today: string): number {
  const dayMs = 24 * 60 * 60 * 1000;
  const cursor = new Date(`${today}T00:00:00`);
  if (!(logsByDate.get(today) ?? 0 > 0)) {
    cursor.setTime(cursor.getTime() - dayMs);
  }
  let streak = 0;
  while (true) {
    const y = cursor.getFullYear();
    const m = String(cursor.getMonth() + 1).padStart(2, "0");
    const d = String(cursor.getDate()).padStart(2, "0");
    const key = `${y}-${m}-${d}`;
    if (!(logsByDate.get(key) ?? 0 > 0)) break;
    streak += 1;
    cursor.setTime(cursor.getTime() - dayMs);
  }
  return streak;
}

function formatDateLabel(dateStr: string): string {
  const date = new Date(`${dateStr}T00:00:00`);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);
  if (date.toDateString() === today.toDateString()) return "Today";
  if (date.toDateString() === yesterday.toDateString()) return "Yesterday";
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export default function GardenPage() {
  const navigate = useNavigate();

  const [habits, setHabits] = useState<Habit[]>([]);
  const [stats, setStats] = useState<Stat[]>([]);
  const [activity, setActivity] = useState<Activity[]>([]);
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [week, setWeek] = useState<{ day: string; height: number }[]>([]);
  const [totalHabits, setTotalHabits] = useState(0);
  const [completedHabits, setCompletedHabits] = useState(0);
  const [name, setName] = useState("Alex");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = useCallback(async () => {
    const user = await getSessionUser();
    if (!user) {
      navigate("/login", { replace: true });
      return;
    }

    try {
      const today = todayISO();

      const [profile, habitRows, todayLogs, treeState, freezeEvents, settings] = await Promise.all([
        getProfile(user.id),
        getHabits(),
        getLogsForDate(today),
        getTreeState(),
        getFreezeEvents(),
        getSettings(),
      ]);

      const history = await getTreeHistory(60);
      const byDate = new Map<string, number>();
      history.forEach((h) => byDate.set(h.log_date, Number(h.growth_points)));

      const calendar = await getHistoryCalendar(addDaysISO(new Date(`${today}T00:00:00`), -59), today);
      const completedByDate = new Map<string, number>();
      calendar.forEach((entry) => {
        if (entry.status === "completed") {
          completedByDate.set(entry.log_date, (completedByDate.get(entry.log_date) ?? 0) + 1);
        }
      });

      const streak = computeStreak(completedByDate, today);
      const xp = treeState?.growth_score ?? 0;
      const level = treeState?.tree_level ?? 1;

      const completedIds = new Set(
        todayLogs.filter((l) => l.status_completed).map((l) => l.habit_id),
      );

      setHabits(
        habitRows.map((h: HabitsRow) => ({
          id: h.id,
          name: h.title,
          category: frequencyLabel(h.frequency_type),
          completed: completedIds.has(h.id),
        })),
      );
      setTotalHabits(habitRows.length);
      setCompletedHabits(completedIds.size);

      setStats([
        {
          id: "streak",
          label: "Streak",
          value: `${streak} day${streak === 1 ? "" : "s"}`,
          color: "#6abf7a",
          icon: FlameIcon,
        },
        {
          id: "xp",
          label: "XP",
          value: `${xp} XP`,
          color: "#e8d9a0",
          icon: StarIcon,
        },
        {
          id: "level",
          label: "Tree Level",
          value: `Lv ${level} ${LEVEL_NAMES[Math.min(level - 1, LEVEL_NAMES.length - 1)]}`,
          color: "#6abf7a",
          icon: TreeIcon,
        },
      ]);

      setActivity(
        todayLogs
          .filter((l) => l.status_completed || l.status_skipped || l.status_frozen)
          .map((l) => {
            const habit = habitRows.find((h) => h.id === l.habit_id);
            const label = habit?.title ?? "Habit";
            const status = l.status_completed ? "Completed" : l.status_frozen ? "Frozen" : "Skipped";
            return { id: l.id, text: `${status} ${label}`, time: formatDateLabel(l.log_date) };
          })
          .concat(
            freezeEvents.map((f) => ({
              id: f.id,
              text: `Used freeze for ${habitRows.find((h) => h.id === f.habit_id)?.title ?? "a habit"}`,
              time: formatDateLabel(f.log_date),
            })),
          )
          .slice(0, 6),
      );

      const weekBars = Array.from({ length: 7 }, (_, i) => {
        const day = new Date(`${today}T00:00:00`);
        day.setDate(day.getDate() - (6 - i));
        const y = day.getFullYear();
        const m = String(day.getMonth() + 1).padStart(2, "0");
        const d = String(day.getDate()).padStart(2, "0");
        const key = `${y}-${m}-${d}`;
        const points = byDate.get(key) ?? 0;
        return {
          day: day.toLocaleDateString("en-US", { weekday: "narrow" }),
          height: Math.min(95, Math.max(8, (points / 20) * 100)),
        };
      });
      setWeek(weekBars);

      if (profile?.name) setName(profile.name);
      const resetTime = settings?.daily_reset_time
        ? formatTimeLabel(settings.daily_reset_time)
        : "07:30 AM";
      setReminders([
        { id: "morning", label: "Morning Nudge", time: resetTime },
        { id: "evening", label: "Evening Wind-down", time: "09:00 PM" },
      ]);

      setLoading(false);
      setError("");
    } catch (err) {
      setError(getErrorMessage(err));
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const toggleHabit = async (id: string) => {
    const habit = habits.find((h) => h.id === id);
    if (!habit) return;

    setHabits((prev) =>
      prev.map((h) => (h.id === id ? { ...h, completed: !h.completed } : h)),
    );
    const nowCompleted = !habit.completed;
    setCompletedHabits((prev) => Math.max(0, prev + (nowCompleted ? 1 : -1)));

    try {
      const today = todayISO();
      const existing = await getLogsForDate(today);
      const log = existing.find((l) => l.habit_id === id);

      if (log) {
        await updateHabitLog(log.id, (nowCompleted ? "completed" : "skipped") as HabitLogStatus, log.notes);
      } else if (nowCompleted) {
        await createHabitLog(id, today, "completed");
      }
    } catch {
      setHabits((prev) =>
        prev.map((h) => (h.id === id ? { ...h, completed: !h.completed } : h)),
      );
    }
  };

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  const completionPercent = totalHabits > 0 ? Math.round((completedHabits / totalHabits) * 100) : 0;

  return (
    <div className="fixed inset-0 flex flex-col bg-[#121413] select-none overflow-y-auto">
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% -20%, #1a2e21 0%, #121413 70%)",
        }}
      />

      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-lg aspect-square bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      <main className="relative z-10 flex-1 px-6 pt-8 pb-32 w-full max-w-[440px] mx-auto">
        <motion.div
          className="w-full"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.header
            variants={fadeUp}
            className="flex items-start justify-between mb-6"
          >
            <div>
              <h1 className="text-display-lg-mobile text-white tracking-tight">
                {greeting}, {name}
              </h1>
              <p className="text-body-md text-white/60 mt-1">
                Your sanctuary is growing
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate("/profile")}
              aria-label="Profile"
              className="w-11 h-11 rounded-full bg-white/[0.04] border border-[#6abf7a]/40 text-[#6abf7a] text-body-lg font-semibold flex items-center justify-center hover:bg-[#6abf7a]/10 transition-colors shrink-0"
            >
              {name.charAt(0).toUpperCase()}
            </button>
          </motion.header>

          {error && !loading && (
            <motion.div
              variants={fadeUp}
              className="mb-6 p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-label-sm text-destructive text-center"
            >
              {error}
            </motion.div>
          )}

          <motion.section variants={fadeUp} className="mb-6">
            <GlassCard className="flex items-center justify-between gap-4">
              <div className="flex flex-col gap-4">
                <CompletionRing percent={completionPercent} />
                <div>
                  <span className="text-label-sm text-white/50 uppercase tracking-wider block">
                    Today
                  </span>
                  <span className="text-body-md text-white/80">
                    {loading ? "Loading…" : `${completedHabits} of ${totalHabits} habits`}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => navigate("/growth")}
                aria-label="Open Growth"
                className="shrink-0 hover:scale-105 transition-transform active:scale-95"
              >
                <HeroTree />
              </button>
            </GlassCard>
          </motion.section>

          <motion.section variants={fadeUp} className="grid grid-cols-3 gap-3 mb-6">
            {stats.length === 0 && !loading
              ? (
                  <GlassCard padded={false} className="p-3.5 flex flex-col gap-1.5 col-span-3">
                    <span className="text-body-md text-white/50">Loading your progress…</span>
                  </GlassCard>
                )
              : stats.map((stat) => (
                  <StatCard
                    key={stat.id}
                    stat={stat}
                    onClick={stat.id === "level" ? () => navigate("/growth") : undefined}
                  />
                ))}
          </motion.section>

          <motion.section variants={fadeUp} className="mb-6">
            <SectionTitle>Today's Habits</SectionTitle>
            <div className="flex flex-col gap-2.5">
              {loading ? (
                <GlassCard padded={false} className="px-4 py-4">
                  <span className="text-body-md text-white/50">Loading habits…</span>
                </GlassCard>
              ) : habits.length === 0 ? (
                <GlassCard padded={false} className="px-4 py-6 text-center">
                  <p className="text-body-md text-white/60">No habits yet.</p>
                  <button
                    type="button"
                    onClick={() => navigate("/habits/new")}
                    className="mt-2 text-label-sm text-[#6abf7a] uppercase tracking-wider"
                  >
                    Add your first habit
                  </button>
                </GlassCard>
              ) : (
                habits.map((habit) => (
                  <div
                    key={habit.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => navigate(`/habits/${habit.id}`)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        navigate(`/habits/${habit.id}`);
                      }
                    }}
                    className="w-full flex items-center gap-3.5 rounded-xl bg-white/[0.04] backdrop-blur-lg border border-white/10 p-4 text-left cursor-pointer hover:border-white/25 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleHabit(habit.id);
                      }}
                      aria-pressed={habit.completed}
                      aria-label={`Toggle ${habit.name}`}
                      className={cn(
                        "w-6 h-6 rounded-full border flex items-center justify-center transition-all duration-200 shrink-0",
                        habit.completed
                          ? "bg-[#6abf7a] border-[#6abf7a] text-[#0d1410] shadow-[0_0_10px_rgba(106,191,122,0.35)]"
                          : "border-white/25 text-transparent",
                      )}
                    >
                      <CheckIcon />
                    </button>
                    <span className="flex-1 min-w-0">
                      <span
                        className={cn(
                          "block text-body-md font-medium truncate transition-colors",
                          habit.completed ? "text-white/40" : "text-white",
                        )}
                      >
                        {habit.name}
                      </span>
                      <span className="block text-label-sm text-white/50 uppercase tracking-wider mt-0.5">
                        {habit.category}
                      </span>
                    </span>
                  </div>
                ))
              )}
            </div>
          </motion.section>

          <motion.section variants={fadeUp} className="mb-6">
            <SectionTitle>Quick Actions</SectionTitle>
            <div className="grid grid-cols-4 gap-3">
              {QUICK_ACTIONS.map((action) => {
                const Icon = action.icon;
                return (
                  <button
                    key={action.id}
                    type="button"
                    onClick={() => action.to && navigate(action.to)}
                    className="flex flex-col items-center gap-2 rounded-xl bg-white/[0.04] backdrop-blur-lg border border-white/10 p-3 text-[#6abf7a] hover:border-[#6abf7a]/40 hover:bg-[#6abf7a]/5 transition-all duration-200 active:scale-[0.97]"
                  >
                    <Icon />
                    <span className="text-label-sm text-white/80 whitespace-nowrap">
                      {action.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.section>

          <motion.section variants={fadeUp} className="mb-6">
            <SectionTitle>Recent Activity</SectionTitle>
            <GlassCard padded={false} className="divide-y divide-white/5">
              {loading ? (
                <div className="px-4 py-3">
                  <span className="text-body-md text-white/50">Loading activity…</span>
                </div>
              ) : activity.length === 0 ? (
                <div className="px-4 py-3">
                  <span className="text-body-md text-white/50">
                    No activity yet — complete a habit to see it here.
                  </span>
                </div>
              ) : (
                activity.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 px-4 py-3">
                    <span className="w-2 h-2 rounded-full bg-[#6abf7a] shadow-[0_0_6px_rgba(106,191,122,0.5)] shrink-0" />
                    <span className="flex-1 text-body-md text-white/80 truncate">
                      {item.text}
                    </span>
                    <span className="text-label-sm text-white/50 whitespace-nowrap">
                      {item.time}
                    </span>
                  </div>
                ))
              )}
            </GlassCard>
          </motion.section>

          <motion.section variants={fadeUp} className="mb-6">
            <SectionTitle>This Week</SectionTitle>
            <button
              type="button"
              onClick={() => navigate("/analytics")}
              aria-label="Open analytics"
              className="w-full text-left hover:border-white/25 transition-colors"
            >
              <GlassCard className="flex items-end justify-between gap-2 cursor-pointer active:scale-[0.99] transition-transform">
                {week.map((day, i) => (
                  <div key={i} className="flex flex-col items-center gap-2 flex-1">
                    <div className="w-full h-16 flex items-end justify-center">
                      <motion.div
                        className="w-2.5 rounded-full bg-[#6abf7a]"
                        initial={{ height: 0 }}
                        animate={{ height: `${day.height}%` }}
                        transition={{ duration: 0.7, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                        style={{ opacity: 0.45 + (day.height / 100) * 0.55 }}
                      />
                    </div>
                    <span className="text-label-sm text-white/50">{day.day}</span>
                  </div>
                ))}
              </GlassCard>
            </button>
          </motion.section>

          <motion.section variants={fadeUp}>
            <SectionTitle>Reminders</SectionTitle>
            <GlassCard padded={false} className="divide-y divide-white/5">
              {reminders.map((reminder) => (
                <div key={reminder.id} className="flex items-center gap-3 px-4 py-3.5">
                  <span className="text-[#6abf7a]">
                    <BellIcon />
                  </span>
                  <span className="flex-1 text-body-md text-white/80">
                    {reminder.label}
                  </span>
                  <span className="text-label-sm text-white/50">
                    {reminder.time}
                  </span>
                </div>
              ))}
            </GlassCard>
          </motion.section>
        </motion.div>
      </main>

      <AppBottomNav activeItem="garden" />
    </div>
  );
}
