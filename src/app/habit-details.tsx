import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { AppTopBar } from "@/components/ui/app-top-bar";
import { AppBottomNav } from "@/components/ui/app-bottom-nav";
import { deleteHabit, getHabit, getLogsForHabit, getSessionUser } from "@/lib/api";
import type { HabitsRow, HabitLogsRow } from "@/types/database";
import { staggerContainer, fadeUp } from "@/styles/theme/motion";
import { cn } from "@/lib/utils";

function LotusIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 21s-6-2.5-7.5-7C3.2 9.7 6.2 6 9 7.5c.7.4 1.1 1.2 1 2C7.5 12 9.6 15.5 12 18" />
      <path d="M12 21s6-2.5 7.5-7c1.3-4.3-1.7-8-4.5-6.5-.7.4-1.1 1.2-1 2 2.5 2.5.4 6-2 8.5" />
      <path d="M12 6.5c0-1.5 1-2.5 2.5-2.5S17 5 17 6.5c0 1.4-1.1 2.4-2.5 2.4S12 8 12 6.5z" />
      <path d="M12 6.5C12 5 11 4 9.5 4S7 5 7 6.5c0 1.4 1.1 2.4 2.5 2.4S12 8 12 6.5z" />
    </svg>
  );
}

function KebabIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <circle cx="5" cy="12" r="1.6" />
      <circle cx="12" cy="12" r="1.6" />
      <circle cx="19" cy="12" r="1.6" />
    </svg>
  );
}

function FlameIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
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

function PencilIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
      <path d="m15 5 4 4" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 6h18" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
      <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </svg>
  );
}

function Ring({ percent }: { percent: number }) {
  const size = 88;
  const stroke = 7;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const dash = (percent / 100) * circumference;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#6abf7a"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circumference - dash}`}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-label-md font-semibold text-[#6abf7a]">{percent >= 100 ? "DONE" : "PENDING"}</span>
        <span className="text-label-sm text-white/50">Today</span>
      </div>
    </div>
  );
}

function frequencyLabel(frequencyType: string): string {
  if (frequencyType === "weekly") return "Weekly";
  return "Daily";
}

function localDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function computeStats(logs: HabitLogsRow[]) {
  const completedDates = new Set(
    logs.filter((l) => l.status_completed).map((l) => l.log_date),
  );
  const total = completedDates.size;

  const todayKey = localDateKey(new Date());
  const todayDone = completedDates.has(todayKey);

  const now = new Date();
  const day = now.getDay();
  const diffToMonday = (day + 6) % 7;
  const monday = new Date(now);
  monday.setDate(now.getDate() - diffToMonday);
  let weekCount = 0;
  for (let i = 0; i < 7; i += 1) {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    if (completedDates.has(localDateKey(d))) weekCount += 1;
  }

  const dayMs = 24 * 60 * 60 * 1000;
  let bestStreak = 0;
  let currentStreak = 0;
  let cursor = new Date(`${todayKey}T00:00:00`);
  if (completedDates.has(localDateKey(cursor))) {
    while (completedDates.has(localDateKey(cursor))) {
      currentStreak += 1;
      cursor.setTime(cursor.getTime() - dayMs);
    }
  } else {
    cursor.setTime(cursor.getTime() - dayMs);
    while (completedDates.has(localDateKey(cursor))) {
      currentStreak += 1;
      cursor.setTime(cursor.getTime() - dayMs);
    }
  }
  bestStreak = currentStreak;

  const completedSorted = Array.from(completedDates).sort();
  let run = 0;
  let prev = "";
  completedSorted.forEach((dateStr) => {
    if (prev) {
      const diff = (new Date(`${dateStr}T00:00:00`).getTime() - new Date(`${prev}T00:00:00`).getTime()) / dayMs;
      if (diff === 1) {
        run += 1;
      } else {
        run = 1;
      }
    } else {
      run = 1;
    }
    bestStreak = Math.max(bestStreak, run);
    prev = dateStr;
  });

  return { total, weekCount, bestStreak, todayDone };
}

function formatEntryDate(dateStr: string): string {
  const date = new Date(`${dateStr}T00:00:00`);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);
  if (date.toDateString() === today.toDateString()) return "Today";
  if (date.toDateString() === yesterday.toDateString()) return "Yesterday";
  return date.toLocaleDateString("en-US", { weekday: "short" });
}

export default function HabitDetailsPage() {
  const navigate = useNavigate();
  const { habitId } = useParams<{ habitId: string }>();
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [habit, setHabit] = useState<HabitsRow | null>(null);
  const [logs, setLogs] = useState<HabitLogsRow[]>([]);
  const [stats, setStats] = useState({ total: 0, weekCount: 0, bestStreak: 0, todayDone: false });

  const load = useCallback(async () => {
    const user = await getSessionUser();
    if (!user) {
      navigate("/login", { replace: true });
      return;
    }
    if (!habitId) {
      navigate("/garden", { replace: true });
      return;
    }
    try {
      const [habitRow, logRows] = await Promise.all([
        getHabit(habitId),
        getLogsForHabit(habitId),
      ]);
      if (!habitRow) {
        navigate("/garden", { replace: true });
        return;
      }
      setHabit(habitRow);
      setLogs(logRows);
      setStats(computeStats(logRows));
      setLoading(false);
    } catch (err) {
      setError(
        err && typeof err === "object" && "message" in err
          ? String((err as { message: unknown }).message)
          : "Could not load this habit.",
      );
      setLoading(false);
    }
  }, [habitId, navigate]);

  useEffect(() => {
    load();
  }, [load]);

  const last30 = (() => {
    const days: boolean[] = [];
    const completedSet = new Set(logs.filter((l) => l.status_completed).map((l) => l.log_date));
    const today = new Date();
    for (let i = 29; i >= 0; i -= 1) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      days.push(completedSet.has(localDateKey(d)));
    }
    return days;
  })();

  const history = logs
    .slice(0, 5)
    .map((l) => ({
      label: formatEntryDate(l.log_date),
      missed: l.status_completed ? false : l.status_frozen ? false : true,
      frozen: l.status_frozen,
      time: l.status_completed ? "Completed" : l.status_frozen ? "Frozen" : "Missed",
    }));

  if (loading) {
    return (
      <div className="fixed inset-0 flex flex-col items-center justify-center bg-[#121413]">
        <div
          className="fixed inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 50% -20%, #1a2e21 0%, #121413 70%)",
          }}
        />
        <motion.div
          className="relative w-8 h-8 rounded-full border-2 border-white/15 border-t-[#6abf7a]"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        />
        <p className="relative text-body-md text-white/50 mt-4">Loading habit…</p>
      </div>
    );
  }

  if (error || !habit) {
    return (
      <div className="fixed inset-0 flex flex-col items-center justify-center bg-[#121413] px-6">
        <div
          className="fixed inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 50% -20%, #1a2e21 0%, #121413 70%)",
          }}
        />
        <p className="relative text-body-md text-destructive text-center">
          {error || "Could not load this habit."}
        </p>
        <button
          type="button"
          onClick={() => navigate("/garden")}
          className="relative mt-6 text-label-md text-[#6abf7a] uppercase tracking-wider"
        >
          Back to Garden
        </button>
      </div>
    );
  }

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

      <AppTopBar
        title={habit.title}
        onBack={() => navigate("/garden")}
        right={
          <button
            type="button"
            aria-label="More options"
            className="text-white/70 p-1"
          >
            <KebabIcon />
          </button>
        }
      />

      <main className="relative z-10 flex-1 pt-20 px-6 pb-44 w-full max-w-[440px] mx-auto">
        <motion.div
          className="w-full"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={fadeUp}>
            <GlassCard className="flex items-center gap-5">
              <span className="text-[#6abf7a] shrink-0">
                <LotusIcon />
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-label-sm text-white/70 tracking-[0.12em] uppercase">
                  {frequencyLabel(habit.frequency_type)}
                </p>
                <h2 className="text-display-lg-mobile text-white tracking-tight">
                  {habit.title}
                </h2>
                <p className="flex items-center gap-1.5 mt-1 text-label-sm text-[#6abf7a]">
                  <FlameIcon />
                  {stats.bestStreak}-day best streak
                </p>
              </div>
              <Ring percent={stats.todayDone ? 100 : 0} />
            </GlassCard>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-4">
            <GlassCard padded={false} className="divide-x divide-white/5 grid grid-cols-3">
              {[
                { label: "THIS WEEK", value: `${stats.weekCount}/7` },
                { label: "TOTAL", value: String(stats.total) },
                { label: "BEST STREAK", value: `${stats.bestStreak} day${stats.bestStreak === 1 ? "" : "s"}` },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col items-center gap-1 py-4">
                  <span className="text-headline-sm text-white">{stat.value}</span>
                  <span className="text-label-sm text-white/50 tracking-[0.08em]">
                    {stat.label}
                  </span>
                </div>
              ))}
            </GlassCard>
          </motion.div>

          <motion.section variants={fadeUp} className="mt-7">
            <h3 className="text-label-md text-white/70 mb-3">Last 30 Days</h3>
            <div className="grid grid-cols-10 gap-2">
              {last30.map((done, i) => (
                <div
                  key={i}
                  className={cn(
                    "aspect-square rounded-md",
                    done
                      ? "bg-[#6abf7a]/90 shadow-[0_0_8px_rgba(106,191,122,0.35)]"
                      : "border border-white/15",
                    i === 29 &&
                      "ring-2 ring-[#6abf7a]/70 shadow-[0_0_10px_rgba(106,191,122,0.5)]",
                  )}
                />
              ))}
            </div>
            <div className="flex items-center gap-4 mt-3">
              <span className="flex items-center gap-1.5 text-label-sm text-white/50">
                <span className="w-2 h-2 rounded-sm bg-[#6abf7a]" /> Done
              </span>
              <span className="flex items-center gap-1.5 text-label-sm text-white/50">
                <span className="w-2 h-2 rounded-sm border border-white/30" /> Missed
              </span>
            </div>
          </motion.section>

          <motion.section variants={fadeUp} className="mt-7">
            <h3 className="text-label-md text-white/70 mb-3">Reminders</h3>
            <GlassCard className="flex items-center gap-3">
              <span className="text-[#6abf7a]">
                <BellIcon />
              </span>
              <span className="flex-1 text-body-md text-white/80">
                {frequencyLabel(habit.frequency_type)} · 7:30 AM
              </span>
              <button
                type="button"
                aria-label="Edit reminder"
                className="text-white/50 text-label-sm"
              >
                Edit
              </button>
            </GlassCard>
          </motion.section>

          <motion.section variants={fadeUp} className="mt-7">
            <h3 className="text-label-md text-white/70 mb-3">Notes</h3>
            <GlassCard padded={false} className="px-4 py-3.5">
              <p className="text-body-md text-white/75">
                {habit.description || "No notes yet."}
              </p>
            </GlassCard>
          </motion.section>

          <motion.section variants={fadeUp} className="mt-7">
            <h3 className="text-label-md text-white/70 mb-3">History</h3>
            <GlassCard padded={false}>
              {history.length === 0 ? (
                <div className="px-4 py-4">
                  <span className="text-body-md text-white/50">
                    No logs yet — complete this habit to see history here.
                  </span>
                </div>
              ) : (
                history.map((entry, i) => (
                  <div key={`${entry.label}-${i}`} className="flex gap-3">
                    <div className="flex flex-col items-center pt-4 px-4">
                      <span
                        className={cn(
                          "w-2 h-2 rounded-full mt-0.5",
                          entry.missed
                            ? "bg-white/25"
                            : "bg-[#6abf7a] shadow-[0_0_6px_rgba(106,191,122,0.6)]",
                        )}
                      />
                      {i < history.length - 1 && (
                        <span className="w-px flex-1 bg-white/10 min-h-[34px] mt-1.5" />
                      )}
                    </div>
                    <div className="flex-1 flex items-center justify-between py-3.5 pr-4">
                      <span
                        className={cn(
                          "text-body-md",
                          entry.missed ? "text-white/50" : "text-white/80",
                        )}
                      >
                        {entry.time} · {entry.label}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </GlassCard>
          </motion.section>
        </motion.div>
      </main>

      <div className="fixed bottom-16 left-0 right-0 z-30 bg-gradient-to-t from-[#121413] via-[#121413]/95 to-transparent pt-4 pb-3 px-6">
        <div className="max-w-[440px] mx-auto grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() =>
              navigate(habitId ? `/habits/${habitId}/edit` : "/habits/new")
            }
            className="flex items-center justify-center gap-2 h-12 rounded-xl border border-white/20 text-white/80 text-body-md"
          >
            <PencilIcon />
            Edit
          </button>
          <button
            type="button"
            onClick={() => {
              if (confirmingDelete) {
                deleteHabit(habitId as string)
                  .then(() => navigate("/garden"))
                  .catch(() => setConfirmingDelete(false));
              } else {
                setConfirmingDelete(true);
                window.setTimeout(() => setConfirmingDelete(false), 4000);
              }
            }}
            className={cn(
              "flex items-center justify-center gap-2 h-12 rounded-xl border text-body-md transition-colors",
              confirmingDelete
                ? "border-red-400/70 bg-red-500/20 text-red-200"
                : "border-red-400/40 text-red-300",
            )}
          >
            <TrashIcon />
            {confirmingDelete ? "Tap to confirm" : "Delete"}
          </button>
        </div>
      </div>

      <AppBottomNav activeItem="garden" />
    </div>
  );
}
