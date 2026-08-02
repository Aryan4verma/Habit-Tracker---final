import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { AppBottomNav } from "@/components/ui/app-bottom-nav";
import { GlassCard } from "@/components/ui/glass-card";
import { Progress } from "@/components/ui/progress";
import { addDaysISO, getFocusSessions, getHistoryCalendar, getSessionUser, getTreeState, todayISO } from "@/lib/api";
import { staggerContainer, fadeUp } from "@/styles/theme/motion";
import { cn } from "@/lib/utils";

type Achievement = {
  id: string;
  name: string;
  description: string;
  icon: "eco" | "timer" | "nightlight" | "premium" | "diversity" | "lore";
  unlocked: boolean;
  premium?: boolean;
  reward?: string;
  progress?: { current: number; target: number };
};

type Milestone = {
  id: string;
  name: string;
  icon: "water" | "flame" | "calendar";
  unlocked: boolean;
  tone: string;
  progress?: { current: number; target: number };
};

const MILESTONE_BASE: Omit<Milestone, "unlocked" | "progress">[] = [
  {
    id: "m1",
    name: "First Water",
    icon: "water",
    tone: "bg-[#6abf7a]/10 text-[#6abf7a]",
  },
  {
    id: "m2",
    name: "7-Day Streak",
    icon: "flame",
    tone: "bg-[#e8d9a0]/10 text-[#e8d9a0]",
  },
  {
    id: "m3",
    name: "30-Day Streak",
    icon: "calendar",
    tone: "bg-white/[0.06] text-white/40",
  },
];

const ACHIEVEMENT_BASE: Omit<Achievement, "unlocked" | "progress">[] = [
  {
    id: "a1",
    name: "Green Thumb",
    description: "Planted 10 unique flora items.",
    icon: "eco",
    reward: "+500 XP",
  },
  {
    id: "a2",
    name: "Focus Monk",
    description: "Total of 24h focused growth.",
    icon: "timer",
    reward: "+1000 XP",
  },
  {
    id: "a3",
    name: "Night Owl",
    description: "5 late night sessions.",
    icon: "nightlight",
    progress: { current: 0, target: 5 },
  },
  {
    id: "a4",
    name: "Zen Master",
    description: "Reach Level 10 Garden.",
    icon: "premium",
    premium: true,
    reward: "2,500 XP REQUIRED",
  },
  {
    id: "a5",
    name: "Social Root",
    description: "Collaborate on a garden.",
    icon: "diversity",
    progress: { current: 0, target: 5 },
  },
  {
    id: "a6",
    name: "Lore Keeper",
    description: "Read 10 garden tips.",
    icon: "lore",
    reward: "+250 XP",
  },
];

function ChevronLeftIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 18 9 12l6-6" />
    </svg>
  );
}

function TrophyIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
      <path d="M4 22h16" />
      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
    </svg>
  );
}

function CheckCircleIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12.5 2.5 2.5 4.5-5" />
    </svg>
  );
}

function WaterIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />
    </svg>
  );
}

function FlameIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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

function LeafIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </svg>
  );
}

function TimerIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 2h4" />
      <path d="M12 14v-4" />
      <circle cx="12" cy="14" r="8" />
    </svg>
  );
}

function NightlightIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  );
}

function PremiumIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="6" />
      <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
    </svg>
  );
}

function DiversityIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20c.8-3.2 3.4-5 6.5-5s5.7 1.8 6.5 5" />
      <circle cx="17.5" cy="9" r="2.5" />
      <path d="M15.5 15.5c2.5.3 4.5 1.9 5.3 4.5" />
    </svg>
  );
}

function LoreIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 6c1.5-1 3.5-1.5 5-1s3.5 0.5 5 1v13c-1.5-0.5-3.5-1-5-1s-3.5 0-5 1V6z" />
      <path d="M12 6c1.5-1 3.5-1.5 5-1s3.5 0.5 5 1v13c-1.5-0.5-3.5-1-5-1s-3.5 0-5 1V6z" />
      <path d="M7 9h2M7 12h2" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="11" width="16" height="10" rx="2.5" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2l2.9 6.3 6.9.9-5 4.7 1.2 6.8L12 17.8 6 20.7l1.2-6.8-5-4.7 6.9-.9L12 2z" />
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

function milestoneIcon(name: string) {
  switch (name) {
    case "water":
      return <WaterIcon />;
    case "flame":
      return <FlameIcon />;
    default:
      return <CalendarIcon />;
  }
}

function achievementIcon(name: Achievement["icon"]) {
  switch (name) {
    case "eco":
      return <LeafIcon />;
    case "timer":
      return <TimerIcon />;
    case "nightlight":
      return <NightlightIcon />;
    case "premium":
      return <PremiumIcon />;
    case "diversity":
      return <DiversityIcon />;
    case "lore":
      return <LoreIcon />;
  }
}

function MilestoneCard({ name, icon, unlocked, tone, progress }: Milestone) {
  return (
    <GlassCard
      padded={false}
      className={cn("p-3.5 flex flex-col gap-2.5 min-w-[132px]", !unlocked && "opacity-90")}
    >
      <span className={cn("w-8 h-8 rounded-lg flex items-center justify-center", tone)}>
        {milestoneIcon(icon)}
      </span>
      <span className={cn("text-label-sm leading-tight", unlocked ? "text-white" : "text-white/50")}>
        {name}
      </span>
      {unlocked ? (
        <span className="flex items-center gap-1 text-label-sm text-[#6abf7a]">
          <CheckCircleIcon />
          Unlocked
        </span>
      ) : (
        <span className="flex flex-col gap-1.5">
          <Progress
            value={progress?.current ?? 0}
            max={progress?.target ?? 1}
            className="h-1"
            indicatorClassName="bg-[#6abf7a]/50"
            animated={false}
          />
          <span className="text-label-sm text-white/40 tabular-nums">
            {(progress?.target ?? 0) - (progress?.current ?? 0)} days to go
          </span>
        </span>
      )}
    </GlassCard>
  );
}

function AchievementTile({ achievement }: { achievement: Achievement }) {
  const { unlocked, premium } = achievement;
  const progress = achievement.progress;
  const percentage = progress ? Math.round((progress.current / progress.target) * 100) : 0;

  return (
    <GlassCard
      padded={false}
      className={cn(
        "p-4 flex flex-col gap-2.5",
        unlocked && "border-[#6abf7a]/30 shadow-[0_0_20px_rgba(106,191,122,0.08)]",
        premium && "border-[#e8d9a0]/25",
      )}
    >
      <div className="flex items-start justify-between">
        <span
          className={cn(
            "w-9 h-9 rounded-lg flex items-center justify-center relative",
            unlocked
              ? "bg-[#6abf7a]/10 text-[#6abf7a]"
              : premium
                ? "bg-[#e8d9a0]/10 text-[#e8d9a0]"
                : "bg-white/[0.06] text-white/30",
          )}
        >
          {achievementIcon(achievement.icon)}
          {unlocked && (
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#6abf7a] text-[#0d1410] flex items-center justify-center shadow-[0_0_8px_rgba(106,191,122,0.6)]">
              <CheckCircleIcon />
            </span>
          )}
        </span>
        {premium && !unlocked && (
          <span className="flex items-center gap-1 text-[#e8d9a0]">
            <LockIcon />
          </span>
        )}
      </div>
      <div className="flex flex-col gap-0.5">
        <span className={cn("text-body-md leading-snug", unlocked ? "text-white" : "text-white/50")}>
          {achievement.name}
        </span>
        <span className="text-label-sm text-white/40 leading-snug">{achievement.description}</span>
      </div>
      {unlocked ? (
        <span className="flex items-center gap-1 text-label-sm text-[#e8d9a0] mt-auto">
          <StarIcon />
          {achievement.reward}
        </span>
      ) : premium ? (
        <span className="flex items-center gap-1 text-label-sm text-[#e8d9a0]/80 mt-auto">
          <LockIcon />
          {achievement.reward}
        </span>
      ) : (
        <div className="flex flex-col gap-1.5 mt-auto">
          <Progress
            value={progress?.current ?? 0}
            max={progress?.target ?? 1}
            className="h-1"
            indicatorClassName="bg-[#6abf7a]/50"
            animated={false}
          />
          <span className="text-label-sm text-white/40 tabular-nums">
            {progress?.current} / {progress?.target}
          </span>
        </div>
      )}
    </GlassCard>
  );
}

export default function AchievementsPage() {
  const navigate = useNavigate();

  const [milestones, setMilestones] = useState<Milestone[]>(
    MILESTONE_BASE.map((m) => ({
      ...m,
      unlocked: false,
      progress: { current: 0, target: m.id === "m3" ? 30 : 7 },
    })),
  );
  const [achievements, setAchievements] = useState<Achievement[]>(
    ACHIEVEMENT_BASE.map((a) => ({ ...a, unlocked: false })),
  );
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
          getFocusSessions(2000),
          getTreeState(),
        ]);

        const completedDates = new Set(
          calendar.filter((e) => e.status === "completed").map((e) => e.log_date),
        );
        const totalCompleted = completedDates.size;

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

        const totalFocusMinutes = sessions.reduce((sum, s) => sum + s.duration_minutes, 0);
        const nightSessions = sessions.filter((s) => {
          const hour = new Date(s.created_at).getHours();
          return hour >= 21 || hour < 4;
        }).length;
        const treeLevel = treeState?.tree_level ?? 1;

        const firstWater = totalCompleted > 0;
        const streak7 = bestStreak >= 7;
        const streak30 = bestStreak >= 30;
        const greenThumb = totalCompleted >= 10;
        const focusMonk = totalFocusMinutes >= 1440;
        const nightOwl = nightSessions >= 5;
        const zenMaster = treeLevel >= 10;
        const loreKeeper = true;

        if (!cancelled) {
          setMilestones([
            { ...MILESTONE_BASE[0], unlocked: firstWater },
            { ...MILESTONE_BASE[1], unlocked: streak7, progress: { current: Math.min(bestStreak, 7), target: 7 } },
            { ...MILESTONE_BASE[2], unlocked: streak30, progress: { current: Math.min(bestStreak, 30), target: 30 } },
          ]);
          setAchievements([
            { ...ACHIEVEMENT_BASE[0], unlocked: greenThumb, progress: { current: Math.min(totalCompleted, 10), target: 10 } },
            { ...ACHIEVEMENT_BASE[1], unlocked: focusMonk, progress: { current: Math.min(totalFocusMinutes, 1440), target: 1440 } },
            { ...ACHIEVEMENT_BASE[2], unlocked: nightOwl, progress: { current: Math.min(nightSessions, 5), target: 5 } },
            { ...ACHIEVEMENT_BASE[3], unlocked: zenMaster, progress: { current: Math.min(treeLevel, 10), target: 10 } },
            { ...ACHIEVEMENT_BASE[4], unlocked: false, progress: { current: 0, target: 5 } },
            { ...ACHIEVEMENT_BASE[5], unlocked: loreKeeper },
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
  }, [navigate]);

  const unlockedCount = achievements.filter((a) => a.unlocked).length;
  const total = achievements.length;
  const percent = total > 0 ? Math.round((unlockedCount / total) * 100) : 0;

  return (
    <div className="fixed inset-0 flex flex-col bg-[#121413] select-none overflow-y-auto">
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% -20%, #1a2e21 0%, #121413 70%)",
        }}
      />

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
          <h1 className="text-headline-md text-white">Achievements</h1>
          <span className="w-10 h-10 flex items-center justify-center text-[#e8d9a0]">
            <TrophyIcon />
          </span>
        </header>

        <motion.div
          className="flex flex-col gap-8 px-6 pt-4"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.section variants={fadeUp} className="flex flex-col gap-4">
            <SectionLabel>Garden Mastery</SectionLabel>
            <GlassCard padded={false} className="p-5 flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-[#e8d9a0]/10 text-[#e8d9a0] flex items-center justify-center">
                  <TrophyIcon />
                </span>
                <span className="flex-1">
                  <span className="block text-body-lg font-semibold text-white tabular-nums">
                    {loading ? "0 / 6 Unlocked" : `${unlockedCount} / ${total} Unlocked`}
                  </span>
                  <span className="block text-label-sm text-white/50">
                    Collect them all to grow your sanctuary
                  </span>
                </span>
              </div>
              <Progress
                value={loading ? 0 : unlockedCount}
                max={total}
                className="h-1.5"
                indicatorClassName="bg-[#6abf7a]"
              />
              <span className="flex items-center gap-1.5 text-label-sm text-[#6abf7a]">
                <StarIcon />
                {loading ? "0%" : `${percent}% to Level ${Math.min(Math.floor(unlockedCount / 2) + 1, 4)} Gardener`}
              </span>
            </GlassCard>
          </motion.section>

          <motion.section variants={fadeUp} className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <SectionLabel>Milestones</SectionLabel>
              <button
                type="button"
                className="text-label-sm text-white/40 hover:text-white/70 transition-colors"
              >
                View All
              </button>
            </div>
            <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1 -mx-6 px-6">
              {milestones.map((milestone) => (
                <MilestoneCard key={milestone.id} {...milestone} />
              ))}
            </div>
          </motion.section>

          <motion.section variants={fadeUp} className="flex flex-col gap-4 pb-4">
            <SectionLabel>Garden Progress</SectionLabel>
            <div className="grid grid-cols-2 gap-3">
              {achievements.map((achievement) => (
                <AchievementTile key={achievement.id} achievement={achievement} />
              ))}
            </div>
          </motion.section>
        </motion.div>
      </main>

      <AppBottomNav activeItem="history" />
    </div>
  );
}
