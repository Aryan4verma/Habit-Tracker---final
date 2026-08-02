import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { AppBottomNav } from "@/components/ui/app-bottom-nav";
import { GlassCard } from "@/components/ui/glass-card";
import { Chart, type DataPoint } from "@/components/ui/chart";
import { addDaysISO, getFocusSessions, getHistoryCalendar, getSessionUser, getTreeState, todayISO } from "@/lib/api";
import { staggerContainer, fadeUp } from "@/styles/theme/motion";
import { cn } from "@/lib/utils";

const PERIODS = ["Week", "Month", "Year"] as const;
type Period = (typeof PERIODS)[number];

const PERIOD_DAYS: Record<Period, number> = {
  Week: 7,
  Month: 30,
  Year: 365,
};

const WEEKDAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function ChevronLeftIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 18 9 12l6-6" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="17" rx="3" />
      <path d="M8 2v4M16 2v4M3 9h18" />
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

function TimerIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 2h4" />
      <path d="M12 14v-4" />
      <circle cx="12" cy="14" r="8" />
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

function TrendUpIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

function TrendDownIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="m7 7 10 10" />
      <path d="M17 8v9H8" />
    </svg>
  );
}

function CompletionRing({ percent }: { percent: number }) {
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  return (
    <div className="relative w-[72px] h-[72px] shrink-0">
      <svg width="72" height="72" viewBox="0 0 64 64" className="-rotate-90">
        <circle cx="32" cy="32" r={radius} stroke="rgba(255,255,255,0.1)" strokeWidth="5" fill="none" />
        <motion.circle
          cx="32"
          cy="32"
          r={radius}
          stroke="#6abf7a"
          strokeWidth="5"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: circumference * (1 - percent / 100) }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-label-sm text-white/50 uppercase tracking-[0.2em]">
      {children}
    </h2>
  );
}

export default function AnalyticsPage() {
  const navigate = useNavigate();
  const [period, setPeriod] = useState<Period>("Month");
  const [completionRate, setCompletionRate] = useState(0);
  const [weeklyCompletion, setWeeklyCompletion] = useState<{ id: string; label: string; value: number }[]>([]);
  const [streak, setStreak] = useState({ current: 0, best: 0 });
  const [focus, setFocus] = useState({ minutes: 0, sessions: 0, weekMinutes: 0, bestSessionMinutes: 0 });
  const [streakChart, setStreakChart] = useState<DataPoint[]>([]);
  const [focusSpark, setFocusSpark] = useState<DataPoint[]>([]);
  const [days, setDays] = useState<{ id: string; label: string; best?: boolean; weak?: boolean }[]>([]);
  const [tree, setTree] = useState({ level: 1, xp: 0, stageProgress: 0 });
  const [trends, setTrends] = useState<{ id: string; label: string; delta: string; up: boolean }[]>([
    { id: "completion", label: "Completion", delta: "0%", up: true },
    { id: "focus", label: "Focus time", delta: "0%", up: true },
  ]);
  const [loading, setLoading] = useState(true);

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
        const [calendar, sessions, treeState] = await Promise.all([
          getHistoryCalendar(addDaysISO(new Date(`${today}T00:00:00`), -364), today),
          getFocusSessions(1000),
          getTreeState(),
        ]);

        const byDate = new Map<string, { completed: number; expected: number }>();
        for (const entry of calendar) {
          const bucket = byDate.get(entry.log_date) ?? { completed: 0, expected: 0 };
          bucket.expected += 1;
          if (entry.status === "completed" || entry.status === "skipped" || entry.status === "frozen") {
            bucket.expected += 0;
          }
          if (entry.status === "completed") bucket.completed += 1;
          byDate.set(entry.log_date, bucket);
        }

        const daysCount = (n: number) => {
          const set = new Set(
            Array.from({ length: n }, (_, i) => addDaysISO(new Date(`${today}T00:00:00`), -(n - 1 - i))),
          );
          return set;
        };

        const rateFor = (n: number) => {
          let completed = 0;
          let expected = 0;
          for (const date of daysCount(n)) {
            const bucket = byDate.get(date);
            if (!bucket || bucket.expected === 0) continue;
            completed += bucket.completed;
            expected += bucket.expected;
          }
          return expected > 0 ? Math.round((completed / expected) * 100) : 0;
        };

        const currentRate = rateFor(PERIOD_DAYS[period]);

        const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
        const weekdayTotals = new Array(7).fill(0);
        const weekdayDays = new Array(7).fill(0);
        for (const date of daysCount(365)) {
          const bucket = byDate.get(date);
          if (!bucket || bucket.expected === 0) continue;
          const dow = new Date(`${date}T00:00:00`).getDay();
          weekdayTotals[dow] += (bucket.completed / bucket.expected) * 100;
          weekdayDays[dow] += 1;
        }
        const weekdayRates = weekdayTotals.map((t, i) => (weekdayDays[i] > 0 ? Math.round(t / weekdayDays[i]) : 0));
        const bestIdx = weekdayRates.indexOf(Math.max(...weekdayRates));
        const weakIdx = weekdayRates.indexOf(Math.min(...weekdayRates.filter((r) => r > 0)));
        const bestLabel = weekdayRates[bestIdx] > 0 ? WEEKDAYS[bestIdx] : "—";
        const weakLabel = weekdayRates[weakIdx] > 0 ? WEEKDAYS[weakIdx] : "—";

        const sessionMinutes = (from: Date) =>
          sessions
            .filter((s) => new Date(s.created_at) >= from)
            .reduce((sum, s) => sum + s.duration_minutes, 0);

        const weekAgo = addDaysISO(new Date(`${today}T00:00:00`), -6);
        const weekAgo2 = addDaysISO(new Date(`${today}T00:00:00`), -13);

        const currentStreak = (() => {
          const completedDates = new Set(
            calendar.filter((e) => e.status === "completed").map((e) => e.log_date),
          );
          let count = 0;
          const cursor = new Date(`${today}T00:00:00`);
          if (!completedDates.has(today)) cursor.setDate(cursor.getDate() - 1);
          while (completedDates.has(addDaysISO(cursor, -1))) {
            count += 1;
            cursor.setDate(cursor.getDate() - 1);
          }
          return count;
        })();

        const dayMs = 24 * 60 * 60 * 1000;
        const completedDatesArr = calendar
          .filter((e) => e.status === "completed")
          .map((e) => e.log_date)
          .sort();
        let best = 0;
        let run = 0;
        let prev = "";
        completedDatesArr.forEach((dateStr) => {
          if (prev) {
            const diff =
              (new Date(`${dateStr}T00:00:00`).getTime() - new Date(`${prev}T00:00:00`).getTime()) / dayMs;
            run = diff === 1 ? run + 1 : 1;
          } else {
            run = 1;
          }
          best = Math.max(best, run);
          prev = dateStr;
        });

        const last7 = Array.from({ length: 7 }, (_, i) => {
          const date = addDaysISO(new Date(`${today}T00:00:00`), -(6 - i));
          return {
            label: WEEKDAY_LABELS[(new Date(`${date}T00:00:00`).getDay() + 6) % 7],
            value: byDate.get(date)?.completed ?? 0,
            color: date === today ? "#e8d9a0" : "#6abf7a",
          };
        });

        const periodDays = PERIOD_DAYS[period];
        const weeks = Math.ceil(periodDays / 7);
        const weeklyCompletionData = Array.from({ length: weeks }, (_, w) => {
          const startOffset = periodDays - (w + 1) * 7;
          const daysSet: string[] = [];
          for (let d = Math.max(0, startOffset); d < periodDays - w * 7; d += 1) {
            daysSet.push(addDaysISO(new Date(`${today}T00:00:00`), -(periodDays - 1 - d)));
          }
          let completed = 0;
          let expected = 0;
          for (const date of daysSet) {
            const bucket = byDate.get(date);
            if (!bucket || bucket.expected === 0) continue;
            completed += bucket.completed;
            expected += bucket.expected;
          }
          return {
            id: `w${w + 1}`,
            label: `W${w + 1}`,
            value: expected > 0 ? Math.round((completed / expected) * 100) : 0,
          };
        }).reverse();

        const level = treeState?.tree_level ?? 1;
        const xp = treeState?.growth_score ?? 0;
        const xpPerLevel = 1000;
        const treeStageProgress = Math.min(100, Math.round(((xp % xpPerLevel) / xpPerLevel) * 100));

        const bestSessionMinutes = sessions.reduce((m, s) => Math.max(m, s.duration_minutes), 0);

        if (!cancelled) {
          setCompletionRate(currentRate);
          setWeeklyCompletion(weeklyCompletionData);
          setStreak({ current: currentStreak, best });
          setFocus({
            minutes: sessionMinutes(new Date(addDaysISO(new Date(`${today}T00:00:00`), -(periodDays - 1)))),
            sessions: sessions.length,
            weekMinutes: sessionMinutes(new Date(weekAgo)),
            bestSessionMinutes,
          });
          setStreakChart(last7);
          setFocusSpark(
            Array.from({ length: 7 }, (_, i) => {
              const date = addDaysISO(new Date(`${today}T00:00:00`), -(6 - i));
              const minutes = sessions
                .filter((s) => s.created_at.startsWith(date))
                .reduce((sum, s) => sum + s.duration_minutes, 0);
              return { label: "", value: minutes };
            }),
          );
          setDays(
            WEEKDAY_LABELS.map((label, i) => {
              const idx = (i + 1) % 7;
              return {
                id: label.toLowerCase(),
                label,
                best: bestLabel !== "—" && label === bestLabel,
                weak: weakLabel !== "—" && label === weakLabel,
              };
            }),
          );
          setTree({ level, xp, stageProgress: treeStageProgress });

          const prevRate = rateFor(PERIOD_DAYS[period] * 2) || currentRate;
          const completionDelta = currentRate - prevRate;
          const weekMinutesNow = sessionMinutes(new Date(weekAgo));
          const weekMinutesPrev = sessionMinutes(new Date(weekAgo2));
          const focusDelta = weekMinutesPrev > 0 ? ((weekMinutesNow - weekMinutesPrev) / weekMinutesPrev) * 100 : 0;
          setTrends([
            {
              id: "completion",
              label: "Completion",
              delta: `${completionDelta >= 0 ? "+" : ""}${completionDelta}%`,
              up: completionDelta >= 0,
            },
            {
              id: "focus",
              label: "Focus time",
              delta: `${focusDelta >= 0 ? "+" : ""}${Math.round(focusDelta)}%`,
              up: focusDelta >= 0,
            },
          ]);
          setLoading(false);
        }
      } catch {
        if (!cancelled) setLoading(false);
      }
    };
    load();
    return () => {
      cancelled = true;
    };
  }, [navigate, period]);

  const totalMinutes = focus.minutes;
  const focusLabel =
    totalMinutes >= 60
      ? `${Math.floor(totalMinutes / 60)}h ${Math.round(totalMinutes % 60)}m`
      : `${Math.round(totalMinutes)}m`;

  const bestSessionLabel = focus.bestSessionMinutes > 0 ? `${focus.bestSessionMinutes} min` : "—";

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
        <header className="sticky top-0 z-40 flex items-center justify-between px-6 py-4 bg-[#121413]/80 backdrop-blur-md">
          <button
            type="button"
            onClick={() => navigate("/garden")}
            aria-label="Back to garden"
            className="w-10 h-10 flex items-center justify-center rounded-full text-white/70 hover:bg-white/5 hover:text-white transition-colors"
          >
            <ChevronLeftIcon />
          </button>
          <h1 className="text-headline-md text-white">Analytics</h1>
          <span className="w-10 h-10 flex items-center justify-center text-white/60">
            <CalendarIcon />
          </span>
        </header>

        <motion.div
          className="flex flex-col gap-8 px-6 pt-4"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={fadeUp} className="flex items-center justify-center gap-2">
            {PERIODS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPeriod(p)}
                className={cn(
                  "px-5 py-2 rounded-full text-body-sm transition-all duration-200 active:scale-[0.97]",
                  p === period
                    ? "bg-[#6abf7a] text-[#0d1410] font-medium shadow-[0_0_14px_rgba(106,191,122,0.3)]"
                    : "border border-white/15 text-white/60 hover:border-white/30",
                )}
              >
                {p}
              </button>
            ))}
          </motion.div>

          <motion.section variants={fadeUp}>
            <GlassCard className="flex items-center justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="text-headline-md text-white tabular-nums">
                  {completionRate}%
                </span>
                <span className="text-label-sm text-white/50 uppercase tracking-widest">
                  Completion rate
                </span>
                <span className="text-label-sm text-[#6abf7a] mt-1">
                  {trends[0].delta} vs last {period.toLowerCase()}
                </span>
              </div>
              <CompletionRing percent={completionRate} />
            </GlassCard>
          </motion.section>

          <motion.section variants={fadeUp} className="flex flex-col gap-4">
            <SectionLabel>Completion</SectionLabel>
            <GlassCard padded={false} className="p-5 flex flex-col gap-4">
              {weeklyCompletion.map((week, i) => (
                <div key={week.id} className="flex items-center gap-3">
                  <span className="text-label-sm text-white/50 w-7 shrink-0">
                    {week.label}
                  </span>
                  <div className="flex-1 h-2.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-[#6abf7a] rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${week.value}%` }}
                      transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </div>
                  <span className="text-label-sm text-white/80 tabular-nums w-9 text-right shrink-0">
                    {week.value}%
                  </span>
                </div>
              ))}
            </GlassCard>
          </motion.section>

          <motion.section variants={fadeUp} className="grid grid-cols-2 gap-4">
            <GlassCard padded={false} className="p-4 flex flex-col gap-1.5">
              <span className="text-[#e8d9a0]">
                <FlameIcon />
              </span>
              <span className="text-headline-md text-white tabular-nums">
                {loading ? "0 days" : `${streak.current} day${streak.current === 1 ? "" : "s"}`}
              </span>
              <span className="text-label-sm text-white/50 uppercase tracking-wider">
                Streak
              </span>
              <span className="text-body-sm text-white/40">best {streak.best} days</span>
            </GlassCard>
            <GlassCard padded={false} className="p-4 flex flex-col gap-1.5">
              <span className="text-[#6abf7a]">
                <TimerIcon />
              </span>
              <span className="text-headline-md text-white tabular-nums">
                {loading ? "0h 0m" : focusLabel}
              </span>
              <span className="text-label-sm text-white/50 uppercase tracking-wider">
                Focus
              </span>
              <span className="text-body-sm text-white/40">
                {loading ? "0 sessions" : `${focus.sessions} session${focus.sessions === 1 ? "" : "s"}`}
              </span>
            </GlassCard>
          </motion.section>

          <motion.section variants={fadeUp} className="flex flex-col gap-4">
            <SectionLabel>Streaks</SectionLabel>
            <GlassCard padded={false} className="p-5">
              <Chart
                type="bar"
                data={streakChart}
                height={140}
                showGrid={false}
                className="[&_span]:text-white/50"
              />
            </GlassCard>
          </motion.section>

          <motion.section variants={fadeUp} className="flex flex-col gap-4">
            <SectionLabel>Days</SectionLabel>
            <GlassCard padded={false} className="p-5 flex flex-col gap-3">
              <div className="grid grid-cols-7 gap-2">
                {days.map((day) => (
                  <div
                    key={day.id}
                    className={cn(
                      "h-12 rounded-xl flex items-center justify-center text-label-sm transition-colors",
                      day.best &&
                        "bg-[#6abf7a] text-[#0d1410] font-semibold shadow-[0_0_12px_rgba(106,191,122,0.35)]",
                      day.weak &&
                        "border border-[#e8a0a0]/40 text-[#e8a0a0]/70",
                      !day.best &&
                        !day.weak &&
                        "bg-white/[0.06] text-white/60",
                    )}
                  >
                    {day.label}
                  </div>
                ))}
              </div>
              <p className="text-body-sm text-white/50">
                Best day:{" "}
                <span className="text-white/80">
                  {days.find((d) => d.best)?.label ?? "—"}
                </span>{" "}
                · Weakest:{" "}
                <span className="text-white/80">
                  {days.find((d) => d.weak)?.label ?? "—"}
                </span>
              </p>
            </GlassCard>
          </motion.section>

          <motion.section variants={fadeUp} className="flex flex-col gap-4">
            <SectionLabel>Focus Insights</SectionLabel>
            <GlassCard padded={false} className="p-5 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-[#6abf7a]">
                    <TimerIcon />
                  </span>
                  <span className="text-body-md text-white">Deep Work</span>
                </div>
                <span className="text-body-md text-white/70 tabular-nums">
                  {focus.weekMinutes >= 60
                    ? `${Math.floor(focus.weekMinutes / 60)}h ${Math.round(focus.weekMinutes % 60)}m`
                    : `${Math.round(focus.weekMinutes)}m`}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-body-sm text-white/50">this week</span>
                <span className="text-label-sm text-[#e8d9a0]">
                  Best session {bestSessionLabel}
                </span>
              </div>
              <Chart
                type="line"
                data={focusSpark}
                height={64}
                showGrid={false}
                className="[&_div]:hidden [&_path]:text-[#6abf7a] [&_circle]:text-[#6abf7a]"
              />
            </GlassCard>
          </motion.section>

          <motion.section variants={fadeUp} className="flex flex-col gap-4">
            <SectionLabel>Growth</SectionLabel>
            <GlassCard padded={false} className="p-5 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-[#6abf7a]">
                    <TreeIcon />
                  </span>
                  <span className="text-body-md text-white">
                    {loading
                      ? "Lv 1 Seed"
                      : `Lv ${tree.level} ${["Seed", "Sprout", "Sapling", "Young Tree", "Blooming Tree", "Flourishing Tree", "Mighty Tree"][Math.min(tree.level - 1, 6)]}`}
                  </span>
                </div>
                <span className="text-label-sm text-white/50">
                  {loading ? "0% to Sprout" : `${tree.stageProgress}% to ${["Sprout", "Sapling", "Young Tree", "Bloom", "Flourish", "Mighty", "Ancient"][Math.min(tree.level - 1, 6)]}`}
                </span>
              </div>
              <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-[#6abf7a] rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${loading ? 0 : tree.stageProgress}%` }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
              <p className="text-body-sm text-white/50">
                {loading ? "0 XP earned this period" : `${tree.xp} XP earned`}
              </p>
            </GlassCard>
          </motion.section>

          <motion.section variants={fadeUp} className="grid grid-cols-2 gap-4 pb-4">
            {trends.map((trend) => (
              <GlassCard
                key={trend.id}
                padded={false}
                className="p-4 flex flex-col gap-2"
              >
                <span
                  className={cn(
                    "inline-flex",
                    trend.up ? "text-[#6abf7a]" : "text-white/60",
                  )}
                >
                  {trend.up ? <TrendUpIcon /> : <TrendDownIcon />}
                </span>
                <span
                  className={cn(
                    "text-body-lg font-semibold tabular-nums",
                    trend.up ? "text-[#6abf7a]" : "text-white/80",
                  )}
                >
                  {trend.delta}
                </span>
                <span className="text-label-sm text-white/50 uppercase tracking-wider">
                  {trend.label} vs last week
                </span>
              </GlassCard>
            ))}
          </motion.section>
        </motion.div>
      </main>

      <AppBottomNav activeItem="history" />
    </div>
  );
}
