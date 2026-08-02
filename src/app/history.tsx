import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { AppBottomNav } from "@/components/ui/app-bottom-nav";
import { GlassCard } from "@/components/ui/glass-card";
import { staggerContainer, fadeUp } from "@/styles/theme/motion";
import { cn } from "@/lib/utils";
import {
  addDaysISO,
  getFocusSessions,
  getHabits,
  getHistoryCalendar,
  getMeditationSessions,
  getSessionUser,
  todayISO,
} from "@/lib/api";

type EntryKind = "habit" | "focus" | "meditation";
type EntryStatus = "done" | "xp" | "missed";

type Entry = {
  id: string;
  group: string;
  kind: EntryKind;
  status: EntryStatus;
  label: string;
  subtitle: string;
};

type Session = {
  id: string;
  kind: "focus" | "meditation";
  label: string;
  time: string;
  duration: string;
};

const FILTERS = ["All", "Habits", "Focus", "Meditate", "Missed"] as const;
type Filter = (typeof FILTERS)[number];

const HEATMAP_COLORS = ["rgba(255,255,255,0.1)", "#1a2e21", "#2a4a31", "#4a8c5c", "#6abf7a"];

const HEATMAP_SIZE = 35;

function ChevronLeftIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 18 9 12l6-6" />
    </svg>
  );
}

function FlameIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="17" rx="3" />
      <path d="M8 2v4M16 2v4M3 9h18" />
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

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}

function LotusIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20c-4 0-7-3-7-7 2 0 3.5 1 5 2 .5-4.5 1-9 2-13 1 4 1.5 8.5 2 13 1.5-1 3-2 5-2 0 4-3 7-7 7z" />
    </svg>
  );
}

function TimerIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 2h4" />
      <path d="M12 14v-4" />
      <circle cx="12" cy="14" r="8" />
    </svg>
  );
}

function HabitsIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m9 11 3 3L22 4" />
      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
    </svg>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-label-sm text-white/50 uppercase tracking-[0.2em]">
      {children}
    </h2>
  );
}

function groupLabel(dateStr: string): string {
  const date = new Date(`${dateStr}T00:00:00`);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);
  if (date.toDateString() === today.toDateString()) return "Today";
  if (date.toDateString() === yesterday.toDateString()) return "Yesterday";
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

function timeLabel(iso: string): string {
  return new Date(iso).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
}

function CalendarHeatmap({ levels }: { levels: number[] }) {
  const today = new Date();
  const cells = Array.from({ length: HEATMAP_SIZE }, (_, i) => {
    const day = new Date(today);
    day.setDate(today.getDate() - (HEATMAP_SIZE - 1 - i));
    return {
      level: levels[i] ?? 0,
      isToday: i === HEATMAP_SIZE - 1,
      date: day,
    };
  });

  const monthLabels = cells
    .map((cell) => cell.date.toLocaleDateString("en-US", { month: "short" }))
    .map((m, i) => (i === 0 || m !== cells[i - 1].date.toLocaleDateString("en-US", { month: "short" }) ? m : ""));

  const dayLabels = ["M", "T", "W", "T", "F", "S", "S"];

  return (
    <GlassCard padded={false} className="p-5">
      <div className="grid grid-cols-[28px_repeat(7,1fr)] gap-y-1.5 gap-x-1 items-center">
        {monthLabels.map((label, i) => (
          <span key={i} className="text-[10px] text-white/40 text-right pr-1">
            {label}
          </span>
        ))}
        {cells.map((cell, i) => (
          <motion.div
            key={i}
            className={cn(
              "aspect-square w-full rounded-[3px]",
              cell.isToday &&
                "ring-1 ring-[#6abf7a] ring-offset-1 ring-offset-[#121413]",
            )}
            style={{ backgroundColor: HEATMAP_COLORS[cell.level] }}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: i * 0.015 }}
          />
        ))}
      </div>
      <div className="flex items-center justify-end gap-1.5 mt-3">
        {dayLabels.map((d, i) => (
          <span key={i} className="text-[10px] text-white/40 w-4 text-center">
            {d}
          </span>
        ))}
      </div>
    </GlassCard>
  );
}

const KIND_ICONS: Record<EntryKind, () => React.ReactElement> = {
  habit: HabitsIcon,
  focus: TimerIcon,
  meditation: LotusIcon,
};

const KIND_TONES: Record<EntryKind, string> = {
  habit: "bg-[#6abf7a]/10 text-[#6abf7a]",
  focus: "bg-[#6abf7a]/10 text-[#6abf7a]",
  meditation: "bg-[#e8d9a0]/10 text-[#e8d9a0]",
};

function matchesFilter(entry: Entry, filter: Filter) {
  if (filter === "All") return true;
  if (filter === "Habits") return entry.kind === "habit";
  if (filter === "Focus") return entry.kind === "focus";
  if (filter === "Meditate") return entry.kind === "meditation";
  return entry.status === "missed";
}

export default function HistoryPage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("All");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [entries, setEntries] = useState<Entry[]>([]);
  const [sessions, setSessions] = useState<Session[]>([]);
  const [heatmapLevels, setHeatmapLevels] = useState<number[]>([]);
  const [stats, setStats] = useState({ days: 0, completed: 0, bestStreak: 0 });

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      const user = await getSessionUser();
      if (!user) {
        navigate("/login", { replace: true });
        return;
      }
      try {
        const today = todayISO();
        const start = addDaysISO(new Date(`${today}T00:00:00`), -59);
        const [calendar, habits, focusSessions, meditationSessions] = await Promise.all([
          getHistoryCalendar(start, today),
          getHabits(),
          getFocusSessions(20),
          getMeditationSessions(20),
        ]);

        const habitTitles = new Map(habits.map((h) => [h.id, h.title]));
        const todayDate = new Date(`${today}T00:00:00`);

        const heatmapLevelsArr: number[] = [];
        for (let i = 0; i < HEATMAP_SIZE; i += 1) {
          const day = new Date(todayDate);
          day.setDate(todayDate.getDate() - (HEATMAP_SIZE - 1 - i));
          const y = day.getFullYear();
          const m = String(day.getMonth() + 1).padStart(2, "0");
          const d = String(day.getDate()).padStart(2, "0");
          const key = `${y}-${m}-${d}`;
          const dayEntries = calendar.filter((e) => e.log_date === key);
          const completed = dayEntries.filter((e) => e.status === "completed").length;
          heatmapLevelsArr.push(completed === 0 ? 0 : Math.min(4, 1 + Math.floor(completed / 2)));
        }

        const habitEntries: Entry[] = calendar.map((entry) => ({
          id: `${entry.log_date}-${entry.habit_id}`,
          group: groupLabel(entry.log_date),
          kind: "habit",
          status:
            entry.status === "completed" ? "done" : entry.status === "skipped" ? "missed" : "done",
          label: habitTitles.get(entry.habit_id) ?? "Habit",
          subtitle: `${entry.status === "frozen" ? "Frozen" : entry.status === "skipped" ? "Skipped" : "Completed"} · ${groupLabel(entry.log_date)}${entry.growth_points_earned ? ` · +${entry.growth_points_earned} XP` : ""}`,
        }));

        const sessionEntries: Entry[] = [
          ...focusSessions.map((s) => ({
            id: `f-${s.id}`,
            group: groupLabel(s.created_at.slice(0, 10)),
            kind: "focus" as EntryKind,
            status: "xp" as EntryStatus,
            label: `Deep Work · ${s.duration_minutes} min`,
            subtitle: `Focus · ${timeLabel(s.created_at)}`,
          })),
          ...meditationSessions.map((s) => ({
            id: `m-${s.id}`,
            group: groupLabel(s.created_at.slice(0, 10)),
            kind: "meditation" as EntryKind,
            status: "done" as EntryStatus,
            label: `Meditation · ${s.duration_minutes} min`,
            subtitle: `Meditation · ${timeLabel(s.created_at)}`,
          })),
        ];

        const sessionRows: Session[] = [
          ...focusSessions.slice(0, 5).map((s) => ({
            id: `f-${s.id}`,
            kind: "focus" as const,
            label: `Deep Work · ${s.duration_minutes} min`,
            time: timeLabel(s.created_at),
            duration: `${s.duration_minutes}m`,
          })),
          ...meditationSessions.slice(0, 5).map((s) => ({
            id: `m-${s.id}`,
            kind: "meditation" as const,
            label: `Meditation · ${s.duration_minutes} min`,
            time: timeLabel(s.created_at),
            duration: `${s.duration_minutes}m`,
          })),
        ];

        const completedDates = new Set(
          calendar.filter((e) => e.status === "completed").map((e) => e.log_date),
        );
        const dayMs = 24 * 60 * 60 * 1000;
        let bestStreak = 0;
        let run = 0;
        let prev = "";
        Array.from(completedDates)
          .sort()
          .forEach((dateStr) => {
            if (prev) {
              const diff =
                (new Date(`${dateStr}T00:00:00`).getTime() -
                  new Date(`${prev}T00:00:00`).getTime()) /
                dayMs;
              run = diff === 1 ? run + 1 : 1;
            } else {
              run = 1;
            }
            bestStreak = Math.max(bestStreak, run);
            prev = dateStr;
          });

        if (!cancelled) {
          setEntries([...habitEntries, ...sessionEntries]);
          setSessions(sessionRows);
          setHeatmapLevels(heatmapLevelsArr);
          setStats({
            days: completedDates.size,
            completed: completedDates.size,
            bestStreak,
          });
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err && typeof err === "object" && "message" in err
              ? String((err as { message: unknown }).message)
              : "Could not load your history.",
          );
          setLoading(false);
        }
      }
    };
    load();
    return () => {
      cancelled = true;
    };
  }, [navigate]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter(
      (e) =>
        matchesFilter(e, filter) &&
        (!q || e.label.toLowerCase().includes(q) || e.subtitle.toLowerCase().includes(q)),
    );
  }, [query, filter, entries]);

  const groups = useMemo(() => {
    const map = new Map<string, Entry[]>();
    visible.forEach((e) => {
      const list = map.get(e.group) ?? [];
      list.push(e);
      map.set(e.group, list);
    });
    return Array.from(map.entries());
  }, [visible]);

  return (
    <div className="fixed inset-0 flex flex-col bg-[#121413] select-none overflow-y-auto">
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% -20%, #1a2e21 0%, #121413 70%)",
        }}
      />
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-lg aspect-square bg-[#6abf7a]/5 blur-[120px] rounded-full pointer-events-none" />

      <main className="relative z-10 flex-1 w-full max-w-[440px] mx-auto pb-28">
        <header className="sticky top-0 z-40 flex items-center justify-between px-6 py-4 bg-[#1a2e21]/50 backdrop-blur-md">
          <button
            type="button"
            onClick={() => navigate("/garden")}
            aria-label="Back to garden"
            className="w-10 h-10 flex items-center justify-center rounded-full text-white/70 hover:bg-white/5 hover:text-white transition-colors"
          >
            <ChevronLeftIcon />
          </button>
          <h1 className="text-headline-md text-white">History</h1>
          <span className="w-10 h-10 flex items-center justify-center text-[#e8d9a0]">
            <FlameIcon />
          </span>
        </header>

        <motion.div
          className="flex flex-col gap-8 px-6 pt-4"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {error && !loading && (
            <motion.div
              variants={fadeUp}
              className="p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-label-sm text-destructive text-center"
            >
              {error}
            </motion.div>
          )}

          <motion.section variants={fadeUp} className="grid grid-cols-3 gap-3">
            <GlassCard padded={false} className="p-3.5 flex flex-col gap-1">
              <span className="text-white/60">
                <CalendarIcon />
              </span>
              <span className="text-body-lg font-semibold text-white tabular-nums">
                {loading ? "…" : `${stats.days} day${stats.days === 1 ? "" : "s"}`}
              </span>
              <span className="text-label-sm text-white/50 uppercase tracking-wider">Journey</span>
            </GlassCard>
            <GlassCard padded={false} className="p-3.5 flex flex-col gap-1">
              <span className="text-[#6abf7a]">
                <HabitsIcon />
              </span>
              <span className="text-body-lg font-semibold text-white tabular-nums">
                {loading ? "…" : `${stats.completed} habit${stats.completed === 1 ? "" : "s"}`}
              </span>
              <span className="text-label-sm text-white/50 uppercase tracking-wider">Completed</span>
            </GlassCard>
            <GlassCard padded={false} className="p-3.5 flex flex-col gap-1">
              <span className="text-[#e8d9a0]">
                <FlameIcon />
              </span>
              <span className="text-body-lg font-semibold text-white tabular-nums">
                {loading ? "…" : `${stats.bestStreak} day${stats.bestStreak === 1 ? "" : "s"}`}
              </span>
              <span className="text-label-sm text-white/50 uppercase tracking-wider">Best streak</span>
            </GlassCard>
          </motion.section>

          <motion.section variants={fadeUp} className="flex flex-col gap-4">
            <label className="flex items-center gap-3 rounded-full bg-white/[0.04] border border-white/10 px-4 py-3">
              <span className="text-white/40">
                <SearchIcon />
              </span>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search your journey…"
                className="flex-1 bg-transparent text-body-sm text-white placeholder:text-white/30 focus:outline-none"
              />
            </label>
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={cn(
                    "shrink-0 px-4 py-1.5 rounded-full text-label-sm transition-all duration-200 active:scale-[0.97]",
                    f === filter
                      ? "bg-[#6abf7a] text-[#0d1410] font-medium shadow-[0_0_12px_rgba(106,191,122,0.3)]"
                      : "border border-white/15 text-white/60 hover:border-white/30",
                  )}
                >
                  {f}
                </button>
              ))}
            </div>
          </motion.section>

          <motion.section variants={fadeUp} className="flex flex-col gap-4">
            <SectionLabel>Calendar</SectionLabel>
            <CalendarHeatmap levels={heatmapLevels} />
          </motion.section>

          <motion.section variants={fadeUp} className="flex flex-col gap-4">
            <SectionLabel>Timeline</SectionLabel>
            {groups.length === 0 ? (
              <GlassCard padded={false} className="p-6 text-center">
                <p className="text-body-sm text-white/50">
                  {loading
                    ? "Loading your journey…"
                    : "Nothing matches your search."}
                </p>
              </GlassCard>
            ) : (
              groups.map(([group, groupEntries]) => (
                <div key={group} className="flex flex-col gap-1">
                  <div className="sticky top-[68px] z-30 bg-[#121413]/90 backdrop-blur-md py-1.5">
                    <span className="text-label-sm text-white/60 uppercase tracking-widest">
                      {group}
                    </span>
                  </div>
                  <GlassCard padded={false} className="divide-y divide-white/5">
                    {groupEntries.map((entry) => {
                      const Icon = KIND_ICONS[entry.kind];
                      return (
                        <div key={entry.id} className="flex items-center gap-3 px-4 py-3">
                          <span
                            className={cn(
                              "w-7 h-7 rounded-lg flex items-center justify-center shrink-0",
                              KIND_TONES[entry.kind],
                              entry.status === "missed" && "opacity-40",
                            )}
                          >
                            <Icon />
                          </span>
                          <span className="flex-1 min-w-0">
                            <span
                              className={cn(
                                "block text-body-md truncate",
                                entry.status === "missed" ? "text-white/40" : "text-white",
                              )}
                            >
                              {entry.label}
                            </span>
                            <span className="block text-label-sm text-white/40">
                              {entry.subtitle}
                            </span>
                          </span>
                          {entry.status === "done" && (
                            <span className="flex items-center gap-1 text-label-sm text-[#6abf7a] shrink-0">
                              <CheckIcon />
                              Done
                            </span>
                          )}
                          {entry.status === "xp" && (
                            <span className="flex items-center gap-1 text-label-sm text-[#e8d9a0] shrink-0">
                              <FlameIcon />
                              +5 XP
                            </span>
                          )}
                          {entry.status === "missed" && (
                            <span className="text-label-sm text-[#e8a0a0]/70 shrink-0">
                              Missed
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </GlassCard>
                </div>
              ))
            )}
          </motion.section>

          <motion.section variants={fadeUp} className="flex flex-col gap-4 pb-4">
            <SectionLabel>Sessions</SectionLabel>
            <GlassCard padded={false} className="divide-y divide-white/5">
              {sessions.length === 0 ? (
                <div className="px-4 py-4">
                  <span className="text-body-md text-white/50">
                    No sessions yet — start a focus or meditation session to see it here.
                  </span>
                </div>
              ) : (
                sessions.map((session) => (
                  <div key={session.id} className="flex items-center gap-3 px-4 py-3">
                    <span
                      className={cn(
                        "w-7 h-7 rounded-lg flex items-center justify-center shrink-0",
                        session.kind === "focus"
                          ? "bg-[#6abf7a]/10 text-[#6abf7a]"
                          : "bg-[#e8d9a0]/10 text-[#e8d9a0]",
                      )}
                    >
                      {session.kind === "focus" ? <TimerIcon /> : <LotusIcon />}
                    </span>
                    <span className="flex-1 text-body-md text-white truncate">
                      {session.label}
                    </span>
                    <span className="flex items-center gap-3 shrink-0">
                      <span className="text-label-sm text-white/40 tabular-nums">
                        {session.time}
                      </span>
                      <span className="text-label-sm text-white/50 tabular-nums">
                        {session.duration}
                      </span>
                    </span>
                  </div>
                ))
              )}
            </GlassCard>
          </motion.section>
        </motion.div>
      </main>

      <AppBottomNav activeItem="history" />
    </div>
  );
}
