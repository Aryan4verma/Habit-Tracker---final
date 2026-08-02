import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { AppBottomNav } from "@/components/ui/app-bottom-nav";
import { GlassCard } from "@/components/ui/glass-card";
import { addDaysISO, getHistoryCalendar, getSessionUser, getTreeState, todayISO } from "@/lib/api";
import { staggerContainer, fadeUp } from "@/styles/theme/motion";
import { cn } from "@/lib/utils";

const LEVEL_NAMES = [
  "Seed",
  "Sprout",
  "Sapling",
  "Young Tree",
  "Blooming Tree",
  "Flourishing Tree",
  "Mighty Tree",
];

const TIMELINE_NAMES = ["Seed", "Sprout", "Sapling", "Young Tree", "Bloom"];

type Milestone = {
  id: string;
  label: string;
  icon: () => React.ReactElement;
  unlocked: boolean;
};

type TimelineStage = {
  id: string;
  label: string;
  status: "done" | "current" | "upcoming";
};

type Reward = {
  id: string;
  label: string;
  note: string;
  icon: () => React.ReactElement;
  iconTone: string;
  iconTile: string;
  locked: boolean;
};

const XP_PER_LEVEL = 1000;

function ChevronLeftIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 18 9 12l6-6" />
    </svg>
  );
}

function ParkIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22v-6" />
      <path d="M12 16c-3.5 0-6-2.5-6-6 0-3 2.5-5.5 6-7 3.5 1.5 6 4 6 7 0 3.5-2.5 6-6 6z" />
      <path d="M8 12c-2.5 0-4-1.5-4-4 0-2 1.5-3.5 4-5M16 12c2.5 0 4-1.5 4-4 0-2-1.5-3.5-4-5" />
    </svg>
  );
}

function SproutBadge() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22v-8" />
      <path d="M12 14c-4 0-6.5-2.5-6.5-6.5C10 7.5 12 10 12 10c0-4 2.5-6.5 6.5-6.5C18.5 7.5 16 10 16 10" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l2.9 6.26 6.6.72-4.94 4.48 1.36 6.54L12 16.9 6.08 20l1.36-6.54L2.5 8.98l6.6-.72L12 2z" />
    </svg>
  );
}

function TrophyIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9a6 6 0 0 0 12 0V3H6v6z" />
      <path d="M6 5H3v2a4 4 0 0 0 3 3.9M18 5h3v2a4 4 0 0 1-3 3.9M12 15v4M8 21h8" />
    </svg>
  );
}

function DropletIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2.7S6 9.5 6 14a6 6 0 0 0 12 0c0-4.5-6-11.3-6-11.3z" />
    </svg>
  );
}

function FlameIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
    </svg>
  );
}

function CheckCircleIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12 2.5 2.5 4.5-5" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

function PottedPlantIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2v6" />
      <path d="M12 8c-2.5 0-5-1.5-5-5 3 0 5 1.5 5 5zM12 8c2.5 0 5-1.5 5-5-3 0-5 1.5-5 5z" />
      <path d="M8 14h8a2 2 0 0 1 2 2v1H6v-1a2 2 0 0 1 2-2z" />
      <path d="M6 20h12" />
    </svg>
  );
}

function GoldenLeafIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 20A7 7 0 0 1 4 13c0-4 3-8 9-9 6-1 7 5 7 5s-2 2-4 2c0 1-1 2-2 3 0 2-1 4-3 6z" />
      <path d="M4 21c2-3 5-5 8-5" />
    </svg>
  );
}

function Sparkle({ className, delay }: { className?: string; delay: number }) {
  return (
    <motion.svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      animate={{ opacity: [0.3, 1, 0.3], y: [0, -8, 0] }}
      transition={{ duration: 4, delay, repeat: Infinity, ease: "easeInOut" }}
    >
      <path d="M12 0C12.8 6.4 14.4 9.6 12 12C9.6 14.4 6.4 12.8 0 12C6.4 11.2 9.6 9.6 12 0Z" />
    </motion.svg>
  );
}

function GrowthTree() {
  return (
    <motion.div
      className="relative"
      initial={{ scale: 0.88, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        animate={{ opacity: [0.7, 1, 0.7], scale: [0.96, 1.04, 0.96] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        style={{
          background:
            "radial-gradient(circle, rgba(106,191,122,0.22) 0%, transparent 65%)",
        }}
      />
      <svg width="230" height="260" viewBox="0 0 230 260" fill="none" className="relative overflow-visible z-10">
        <ellipse cx="115" cy="236" rx="62" ry="13" fill="#000000" opacity="0.35" />
        <path
          d="M115 232 C115 206 115.5 180 115.5 152"
          stroke="#8aa08d"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M115.5 186 C98 175 88 163 86 146 M115.5 170 C134 160 143 147 145 132"
          stroke="#8aa08d"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="115" cy="104" r="38" fill="#6abf7a" opacity="0.92" />
        <circle cx="89" cy="128" r="26" fill="#7dcc8c" opacity="0.88" />
        <circle cx="143" cy="128" r="26" fill="#5fae6d" opacity="0.88" />
        <circle cx="115" cy="142" r="22" fill="#6abf7a" opacity="0.78" />
        <circle cx="74" cy="108" r="15" fill="#7dcc8c" opacity="0.6" />
        <circle cx="158" cy="106" r="15" fill="#6abf7a" opacity="0.6" />
        <circle cx="115" cy="76" r="13" fill="#7dcc8c" opacity="0.55" />
        <circle cx="90" cy="86" r="8" fill="#acf3ba" opacity="0.5" />
        <circle cx="141" cy="86" r="8" fill="#acf3ba" opacity="0.45" />
      </svg>
      <Sparkle className="absolute -top-1 left-10 text-[#e8d9a0] w-3.5 h-3.5 z-20" delay={0.6} />
      <Sparkle className="absolute top-8 right-8 text-[#6abf7a] w-3 h-3 z-20" delay={1.6} />
      <Sparkle className="absolute bottom-16 left-4 text-[#e8d9a0] w-2.5 h-2.5 z-20" delay={2.6} />
    </motion.div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-label-sm text-white/50 uppercase tracking-[0.2em]">
      {children}
    </h2>
  );
}

export default function GrowthPage() {
  const navigate = useNavigate();

  const [level, setLevel] = useState(1);
  const [xp, setXp] = useState(0);
  const [milestones, setMilestones] = useState<Milestone[]>([
    { id: "first-water", label: "First Water", icon: DropletIcon, unlocked: false },
    { id: "streak-7", label: "7-Day Streak", icon: FlameIcon, unlocked: false },
    { id: "streak-30", label: "30-Day Streak", icon: FlameIcon, unlocked: false },
    { id: "habits-100", label: "100 Habits", icon: CheckCircleIcon, unlocked: false },
  ]);
  const [timeline, setTimeline] = useState<TimelineStage[]>([]);
  const [rewards, setRewards] = useState<Reward[]>([]);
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
        const [treeState, calendar] = await Promise.all([
          getTreeState(),
          getHistoryCalendar(addDaysISO(new Date(`${today}T00:00:00`), -364), today),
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

        const currentLevel = treeState?.tree_level ?? 1;
        const currentXp = treeState?.growth_score ?? 0;

        if (!cancelled) {
          setLevel(currentLevel);
          setXp(currentXp);
          setMilestones([
            { id: "first-water", label: "First Water", icon: DropletIcon, unlocked: totalCompleted > 0 },
            { id: "streak-7", label: "7-Day Streak", icon: FlameIcon, unlocked: bestStreak >= 7 },
            { id: "streak-30", label: "30-Day Streak", icon: FlameIcon, unlocked: bestStreak >= 30 },
            { id: "habits-100", label: "100 Habits", icon: CheckCircleIcon, unlocked: totalCompleted >= 100 },
          ]);
          const stageIndex = Math.min(Math.max(currentLevel - 1, 0), TIMELINE_NAMES.length - 1);
          setTimeline(
            TIMELINE_NAMES.map((label, i) => ({
              id: label.toLowerCase().replace(/\s+/g, "-"),
              label,
              status: i < stageIndex ? "done" : i === stageIndex ? "current" : "upcoming",
            })),
          );
          setRewards([
            {
              id: "canopy",
              label: "Forest Canopy",
              note: "Unlocked",
              icon: PottedPlantIcon,
              iconTone: "text-[#6abf7a]",
              iconTile: "bg-[#6abf7a]/10",
              locked: false,
            },
            {
              id: "golden",
              label: "Golden Leaves",
              note: "2,500 XP required",
              icon: GoldenLeafIcon,
              iconTone: "text-[#e8d9a0]",
              iconTile: "bg-[#e8d9a0]/10",
              locked: currentXp < 2500,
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
  }, [navigate]);

  const levelName = LEVEL_NAMES[Math.min(level - 1, LEVEL_NAMES.length - 1)] ?? "Seed";
  const stageProgress = Math.min(100, Math.round(((xp % XP_PER_LEVEL) / XP_PER_LEVEL) * 100));
  const unlockedCount = milestones.filter((m) => m.unlocked).length;
  const nextLevelXp = level * XP_PER_LEVEL;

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
          <h1 className="text-headline-md text-white">Growth</h1>
          <span className="w-10 h-10 flex items-center justify-center text-[#6abf7a]">
            <ParkIcon />
          </span>
        </header>

        <motion.div
          className="flex flex-col gap-8 px-6 pt-4"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.section variants={fadeUp} className="flex flex-col items-center pt-2">
            <div className="relative flex items-center justify-center">
              <GrowthTree />
            </div>
          </motion.section>

          <motion.section variants={fadeUp}>
            <GlassCard className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-label-sm text-white/50 uppercase tracking-widest">
                    Growth Stage
                  </p>
                  <h3 className="text-headline-md text-white mt-1">
                    {loading ? "Lv 1 · Seed" : `Lv ${level} · ${levelName}`}
                  </h3>
                </div>
                <div className="bg-[#6abf7a]/10 p-2.5 rounded-xl text-[#6abf7a]">
                  <SproutBadge />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex justify-between text-label-sm text-white/50">
                  <span>Progress to Level {loading ? 2 : level + 1}</span>
                  <span className="text-white/80">
                    {loading ? "0%" : `${stageProgress}% to ${LEVEL_NAMES[Math.min(level, LEVEL_NAMES.length - 1)]}`}
                  </span>
                </div>
                <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-[#6abf7a] rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${loading ? 0 : stageProgress}%` }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              </div>
            </GlassCard>
          </motion.section>

          <motion.section variants={fadeUp} className="grid grid-cols-2 gap-4">
            <GlassCard padded={false} className="p-4 flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <span className="text-[#e8d9a0]">
                  <StarIcon />
                </span>
                <span className="text-headline-md text-white tabular-nums">
                  {loading ? "0 XP" : `${xp} XP`}
                </span>
              </div>
              <p className="text-label-sm text-white/50">
                {loading ? "… XP to Lv 2" : `${Math.max(0, nextLevelXp - xp)} XP to Lv ${level + 1}`}
              </p>
              <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden mt-auto">
                <motion.div
                  className="h-full bg-[#e8d9a0] rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${loading ? 0 : stageProgress}%` }}
                  transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
            </GlassCard>
            <GlassCard padded={false} className="p-4 flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <span className="text-white/40">
                  <TrophyIcon />
                </span>
                <span className="text-headline-md text-white tabular-nums">
                  {loading ? "0 / 4" : `${unlockedCount} / ${milestones.length}`}
                </span>
              </div>
              <p className="text-label-sm text-white/50 uppercase tracking-wider">
                Milestones
              </p>
            </GlassCard>
          </motion.section>

          <motion.section variants={fadeUp} className="flex flex-col gap-4">
            <SectionLabel>Milestones</SectionLabel>
            <div className="flex overflow-x-auto gap-4 no-scrollbar pb-2">
              {milestones.map((milestone) => {
                const Icon = milestone.icon;
                return (
                  <div
                    key={milestone.id}
                    className={cn(
                      "relative shrink-0 w-32 rounded-xl p-4 flex flex-col gap-3 bg-white/[0.04] backdrop-blur-lg border border-white/10",
                      !milestone.unlocked && "opacity-40 grayscale",
                    )}
                  >
                    <span
                      className={cn(
                        "text-2xl",
                        milestone.unlocked ? "text-[#6abf7a]" : "text-white/60",
                      )}
                    >
                      <Icon />
                    </span>
                    <p className="text-body-md leading-tight">{milestone.label}</p>
                    <span
                      className={cn(
                        "absolute top-2 right-2",
                        milestone.unlocked ? "text-[#6abf7a]" : "text-white/50",
                      )}
                    >
                      {milestone.unlocked ? <CheckIcon /> : <LockIcon />}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.section>

          <motion.section variants={fadeUp} className="flex flex-col gap-4">
            <SectionLabel>Evolution</SectionLabel>
            <GlassCard padded={false} className="p-6 relative">
              <div className="absolute left-[30px] top-12 bottom-12 w-0.5 bg-white/5" />
              <ul className="flex flex-col gap-6">
                {timeline.map((stage) => {
                  const isCurrent = stage.status === "current";
                  const isDone = stage.status === "done";
                  return (
                    <li key={stage.id} className="flex items-center gap-4 relative">
                      <span
                        className={cn(
                          "w-4 h-4 rounded-full border-4 border-[#121413] shrink-0",
                          isDone && "bg-[#6abf7a]",
                          isCurrent &&
                            "bg-[#6abf7a] shadow-[0_0_12px_rgba(106,191,122,0.8)]",
                          stage.status === "upcoming" && "bg-white/10",
                        )}
                      />
                      <span
                        className={cn(
                          "text-body-md",
                          isCurrent
                            ? "text-[#6abf7a] font-semibold"
                            : isDone
                              ? "text-white/50"
                              : "text-white/20",
                        )}
                      >
                        {stage.label}
                        {isCurrent && (
                          <span className="text-label-sm ml-2 opacity-60">
                            (Current)
                          </span>
                        )}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </GlassCard>
          </motion.section>

          <motion.section variants={fadeUp} className="flex flex-col gap-4 pb-4">
            <SectionLabel>Rewards</SectionLabel>
            <div className="flex gap-4 overflow-x-auto no-scrollbar">
              {rewards.map((reward) => {
                const Icon = reward.icon;
                return (
                  <div
                    key={reward.id}
                    className={cn(
                      "flex items-center rounded-2xl p-4 gap-4 shrink-0 min-w-[200px] bg-white/[0.04] backdrop-blur-lg border border-white/10",
                      reward.locked && "opacity-50",
                    )}
                  >
                    <div
                      className={cn(
                        "w-12 h-12 rounded-xl flex items-center justify-center",
                        reward.iconTile,
                        reward.iconTone,
                      )}
                    >
                      <Icon />
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <p className="text-body-md">{reward.label}</p>
                      <p
                        className={cn(
                          "text-label-sm",
                          reward.locked ? "text-white/40" : "text-[#6abf7a]",
                        )}
                      >
                        {reward.note}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.section>
        </motion.div>
      </main>

      <AppBottomNav activeItem="garden" />
    </div>
  );
}
