import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { AppBottomNav } from "@/components/ui/app-bottom-nav";
import { GlassCard } from "@/components/ui/glass-card";
import { Progress } from "@/components/ui/progress";
import {
  addDaysISO,
  getFocusSessions,
  getFreezeBalance,
  getHistoryCalendar,
  getProfile,
  getSessionUser,
  getTreeState,
  signOut,
  todayISO,
} from "@/lib/api";
import { staggerContainer, fadeUp } from "@/styles/theme/motion";
import { cn } from "@/lib/utils";

type SettingIcon = "bell" | "ice" | "notification" | "palette" | "shield" | "help";

type SettingRow = {
  id: string;
  icon: SettingIcon;
  label: string;
  value?: string;
  to?: string;
};

const SETTINGS: SettingRow[] = [
  { id: "s1", icon: "bell", label: "Reminders" },
  { id: "s2", icon: "ice", label: "Freeze Tokens" },
  { id: "s3", icon: "notification", label: "Notifications", to: "/notifications" },
  { id: "s4", icon: "palette", label: "Appearance" },
  { id: "s5", icon: "shield", label: "Privacy" },
  { id: "s6", icon: "help", label: "Help & Support" },
];

const LEVEL_NAMES = [
  "Seed",
  "Sprout",
  "Sapling",
  "Young Tree",
  "Blooming Tree",
  "Flourishing Tree",
  "Mighty Tree",
];

const GARDENER_TITLES = [
  "Seedling",
  "Sprout Keeper",
  "Grand Gardener",
  "Tree Whisperer",
  "Garden Master",
  "Forest Sage",
  "Ancient Guardian",
];

const XP_PER_LEVEL = 1000;

const BADGES = [
  { id: "b1", icon: "trophy", unlocked: true, glow: true, tone: "text-[#e8d9a0]", bg: "bg-[#e8d9a0]/10" },
  { id: "b2", icon: "medal", unlocked: true, glow: false, tone: "text-[#6abf7a]", bg: "bg-[#6abf7a]/10" },
  { id: "b3", icon: "star", unlocked: true, glow: false, tone: "text-[#6abf7a]", bg: "bg-[#6abf7a]/10" },
  { id: "b4", icon: "lock", unlocked: false, glow: false, tone: "text-white/30", bg: "bg-white/[0.06]" },
] as const;

function ChevronLeftIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 18 9 12l6-6" />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

function SettingsIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
      <circle cx="12" cy="12" r="3" />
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

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6 9 17l-5-5" />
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

function LeafIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </svg>
  );
}

function TrophyIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
      <path d="M4 22h16" />
      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
    </svg>
  );
}

function MedalIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="14" r="7" />
      <path d="M8.21 13.89 7 4h10l-1.21 9.89" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2l2.9 6.3 6.9.9-5 4.7 1.2 6.8L12 17.8 6 20.7l1.2-6.8-5-4.7 6.9-.9L12 2z" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="11" width="16" height="10" rx="2.5" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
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

function IceIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2v20" />
      <path d="m4 8 16 8" />
      <path d="m20 8-16 8" />
    </svg>
  );
}

function PaletteIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22a10 10 0 1 1 10-10c0 2.2-1.8 3-3.5 3h-2c-1.3 0-2.5 1.2-2.5 2.5 0 .5.2 1 .5 1.4.4.6.5 1.1.5 1.6 0 1.4-1.3 2.5-3 2.5z" />
      <circle cx="7.5" cy="11.5" r="1" />
      <circle cx="10.5" cy="7.5" r="1" />
      <circle cx="15" cy="7.5" r="1" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function HelpIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <path d="M12 17h.01" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="3" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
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

function SproutIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 21v-8" />
      <path d="M12 13c0-4 3-7 8-7 0 4-3 7-8 7z" />
      <path d="M12 11c0-3-2-5-6-5 0 3 2 5 6 5z" />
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

function badgeIcon(icon: "trophy" | "medal" | "star" | "lock") {
  switch (icon) {
    case "trophy":
      return <TrophyIcon />;
    case "medal":
      return <MedalIcon />;
    case "star":
      return <StarIcon />;
    case "lock":
      return <LockIcon />;
  }
}

function settingIcon(icon: SettingIcon) {
  switch (icon) {
    case "bell":
      return <BellIcon />;
    case "ice":
      return <IceIcon />;
    case "notification":
      return (
        <span className="relative">
          <BellIcon />
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#6abf7a]" />
        </span>
      );
    case "palette":
      return <PaletteIcon />;
    case "shield":
      return <ShieldIcon />;
    case "help":
      return <HelpIcon />;
  }
}

function StatCard({
  icon,
  value,
  label,
  tone,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
  tone: string;
}) {
  return (
    <GlassCard padded={false} className="p-3.5 flex flex-col gap-1.5">
      <span className={tone}>{icon}</span>
      <span className="text-body-lg font-semibold text-white tabular-nums leading-tight">
        {value}
      </span>
      <span className="text-label-sm text-white/50 uppercase tracking-wider">{label}</span>
    </GlassCard>
  );
}

function SettingListRow({ row }: { row: SettingRow }) {
  return (
    <button
      type="button"
      className="flex items-center gap-3 w-full px-4 py-3 text-left transition-colors active:bg-white/[0.03]"
    >
      <span className="w-9 h-9 rounded-xl bg-white/[0.06] text-white/60 flex items-center justify-center shrink-0">
        {settingIcon(row.icon)}
      </span>
      <span className="flex-1 text-body-md text-white">{row.label}</span>
      {row.value && (
        <span className="text-label-sm text-[#6abf7a] tabular-nums shrink-0">{row.value}</span>
      )}
      <span className="text-white/30 shrink-0">
        <ChevronRightIcon />
      </span>
    </button>
  );
}

function initialsOf(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .map((part) => part[0] ?? "")
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function ProfilePage() {
  const navigate = useNavigate();

  const [name, setName] = useState("Gardener");
  const [email, setEmail] = useState("");
  const [memberSince, setMemberSince] = useState("");
  const [level, setLevel] = useState(1);
  const [xp, setXp] = useState(0);
  const [streak, setStreak] = useState(0);
  const [completionRate, setCompletionRate] = useState(0);
  const [focusMinutes, setFocusMinutes] = useState(0);
  const [freezeTokens, setFreezeTokens] = useState(0);
  const [loading, setLoading] = useState(true);
  const [signingOut, setSigningOut] = useState(false);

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
        const [profile, treeState, balance, calendar, sessions] = await Promise.all([
          getProfile(user.id),
          getTreeState(),
          getFreezeBalance(),
          getHistoryCalendar(addDaysISO(new Date(`${today}T00:00:00`), -29), today),
          getFocusSessions(1000),
        ]);

        const completedDates = new Set(
          calendar.filter((e) => e.status === "completed").map((e) => e.log_date),
        );
        let currentStreak = 0;
        const cursor = new Date(`${today}T00:00:00`);
        if (!completedDates.has(today)) cursor.setDate(cursor.getDate() - 1);
        while (completedDates.has(addDaysISO(cursor, -1))) {
          currentStreak += 1;
          cursor.setDate(cursor.getDate() - 1);
        }

        let completed = 0;
        let expected = 0;
        for (const entry of calendar) {
          expected += 1;
          if (entry.status === "completed") completed += 1;
        }
        const rate = expected > 0 ? Math.round((completed / expected) * 100) : 0;
        const focusMinutesTotal = sessions.reduce((sum, s) => sum + s.duration_minutes, 0);

        if (!cancelled) {
          setName(profile?.name || "Gardener");
          setEmail(profile?.email || user.email || "");
          if (profile?.created_at) {
            setMemberSince(
              new Date(profile.created_at).toLocaleString("en-US", {
                month: "long",
                year: "numeric",
              }),
            );
          }
          setLevel(treeState?.tree_level ?? 1);
          setXp(treeState?.growth_score ?? 0);
          setStreak(currentStreak);
          setCompletionRate(rate);
          setFocusMinutes(focusMinutesTotal);
          setFreezeTokens(balance?.token_balance ?? 0);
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

  const handleSignOut = async () => {
    if (signingOut) return;
    setSigningOut(true);
    try {
      await signOut();
      navigate("/login", { replace: true });
    } catch {
      setSigningOut(false);
    }
  };

  const levelName = LEVEL_NAMES[Math.min(level - 1, LEVEL_NAMES.length - 1)] ?? "Seed";
  const title = GARDENER_TITLES[Math.min(level - 1, GARDENER_TITLES.length - 1)] ?? "Gardener";
  const levelXp = level * XP_PER_LEVEL;
  const xpProgress = Math.min(100, Math.round(((xp % XP_PER_LEVEL) / XP_PER_LEVEL) * 100));
  const xpToNext = Math.max(0, levelXp - xp);
  const focusLabel =
    focusMinutes >= 60
      ? `${Math.floor(focusMinutes / 60)}h ${Math.round(focusMinutes % 60)}m`
      : `${Math.round(focusMinutes)}m`;
  const settings = SETTINGS.map((row) =>
    row.id === "s2"
      ? { ...row, value: loading ? undefined : `${freezeTokens} left` }
      : row,
  );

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
        <header className="sticky top-0 z-40 flex items-center justify-between px-6 py-4 bg-[#1a2e21]/50 backdrop-blur-md">
          <button
            type="button"
            onClick={() => navigate("/garden")}
            aria-label="Back to garden"
            className="w-10 h-10 flex items-center justify-center rounded-full text-white/70 hover:bg-white/5 hover:text-white transition-colors"
          >
            <ChevronLeftIcon />
          </button>
          <h1 className="text-headline-md text-white">Profile</h1>
          <button
            type="button"
            aria-label="Profile settings"
            className="w-10 h-10 flex items-center justify-center rounded-full text-white/70 hover:bg-white/5 hover:text-white transition-colors"
          >
            <SettingsIcon />
          </button>
        </header>

        <motion.div
          className="flex flex-col gap-8 px-6 pt-4"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.section variants={fadeUp} className="flex flex-col items-center gap-3">
            <div className="relative">
              <div className="w-[72px] h-[72px] rounded-full p-[3px] bg-gradient-to-br from-[#6abf7a] via-[#3f6a4c] to-[#1b3022]">
                <div className="w-full h-full rounded-full bg-[#121413] flex items-center justify-center text-headline-md font-semibold text-[#91d6a0]">
                  {loading ? "G" : initialsOf(name)}
                </div>
              </div>
              <span className="absolute bottom-0 right-0 w-5 h-5 rounded-full bg-[#121413] flex items-center justify-center text-[#e8d9a0] border border-[#e8d9a0]/30">
                <LeafIcon />
              </span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <h2 className="text-headline-md text-white">{name}</h2>
              <span className="text-body-sm text-white/50">
                @{name.split(/\s+/)[0]?.toLowerCase() ?? "gardener"}
              </span>
              <span className="mt-1 px-3 py-1 rounded-full bg-[#6abf7a]/10 border border-[#6abf7a]/25 text-label-sm text-[#91d6a0]">
                {title}
              </span>
            </div>
          </motion.section>

          <motion.section variants={fadeUp} className="grid grid-cols-3 gap-3">
            <StatCard icon={<FlameIcon />} value={`${streak} day`} label="Streak" tone="text-[#e8d9a0]" />
            <StatCard icon={<CheckIcon />} value={`${completionRate}%`} label="Completion" tone="text-[#6abf7a]" />
            <StatCard icon={<TimerIcon />} value={loading ? "0h 0m" : focusLabel} label="Focus" tone="text-[#6abf7a]" />
          </motion.section>

          <motion.section variants={fadeUp} className="flex flex-col gap-4">
            <GlassCard padded={false} className="p-5 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-label-sm text-white/50 uppercase tracking-wider">
                  Lv {loading ? 1 : level} Gardener
                </span>
                <span className="text-body-lg font-semibold text-[#e8d9a0] tabular-nums">
                  {loading ? "0 XP" : `${xp} XP`}
                </span>
              </div>
              <Progress
                value={loading ? 0 : xpProgress}
                max={100}
                className="h-1.5"
                indicatorClassName="bg-[#e8d9a0]"
              />
              <span className="text-label-sm text-white/40 tabular-nums">
                {loading ? "… XP to Lv 2" : `${xpToNext} XP to Lv ${level + 1}`}
              </span>
            </GlassCard>

            <GlassCard padded={false} className="p-4 flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-[#6abf7a]/10 text-[#6abf7a] flex items-center justify-center shrink-0">
                <SproutIcon />
              </span>
              <span className="flex-1">
                <span className="block text-body-md text-white">{levelName}</span>
                <span className="block text-label-sm text-white/50">
                  Your tree grows with your habits
                </span>
              </span>
              <span className="text-white/30 shrink-0">
                <ChevronRightIcon />
              </span>
            </GlassCard>
          </motion.section>

          <motion.section variants={fadeUp} className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <SectionLabel>Achievements</SectionLabel>
              <button
                type="button"
                className="text-label-sm text-white/40 hover:text-white/70 transition-colors"
              >
                View all
              </button>
            </div>
            <div className="flex gap-4 overflow-x-auto no-scrollbar pb-1 -mx-6 px-6">
              {BADGES.map((badge) => (
                <div key={badge.id} className="flex flex-col items-center gap-1.5">
                  <span
                    className={cn(
                      "w-14 h-14 rounded-full flex items-center justify-center",
                      badge.bg,
                      badge.glow &&
                        "shadow-[0_0_20px_rgba(106,191,122,0.35)] border border-[#6abf7a]/40",
                      !badge.glow && "border border-white/10",
                    )}
                  >
                    <span className={badge.tone}>{badgeIcon(badge.icon)}</span>
                  </span>
                  {badge.unlocked ? (
                    <span className="text-label-sm text-[#6abf7a] tabular-nums">+XP</span>
                  ) : (
                    <span className="text-label-sm text-white/30">Locked</span>
                  )}
                </div>
              ))}
            </div>
          </motion.section>

          <motion.section variants={fadeUp} className="flex flex-col gap-4">
            <SectionLabel>Settings</SectionLabel>
            <GlassCard padded={false} className="divide-y divide-white/5">
              {settings.map((row) => (
                <SettingListRow key={row.id} row={row} />
              ))}
            </GlassCard>
          </motion.section>

          <motion.section variants={fadeUp} className="flex flex-col gap-4 pb-4">
            <SectionLabel>Account</SectionLabel>
            <GlassCard padded={false} className="divide-y divide-white/5">
              <div className="flex items-center gap-3 px-4 py-3">
                <span className="w-9 h-9 rounded-xl bg-white/[0.06] text-white/60 flex items-center justify-center shrink-0">
                  <MailIcon />
                </span>
                <span className="flex-1">
                  <span className="block text-label-sm text-white/50">Email</span>
                  <span className="block text-body-md text-white">{email || "—"}</span>
                </span>
              </div>
              <div className="flex items-center gap-3 px-4 py-3">
                <span className="w-9 h-9 rounded-xl bg-white/[0.06] text-white/60 flex items-center justify-center shrink-0">
                  <CalendarIcon />
                </span>
                <span className="flex-1">
                  <span className="block text-label-sm text-white/50">Member since</span>
                  <span className="block text-body-md text-white">{memberSince || "—"}</span>
                </span>
              </div>
            </GlassCard>
            <button
              type="button"
              onClick={handleSignOut}
              disabled={signingOut}
              className="w-full py-3.5 rounded-2xl border border-[#e8a0a0]/25 bg-[#e8a0a0]/5 text-body-md text-[#e8a0a0] hover:bg-[#e8a0a0]/10 transition-colors active:scale-[0.99] disabled:opacity-50"
            >
              {signingOut ? "Signing out…" : "Sign out"}
            </button>
          </motion.section>
        </motion.div>
      </main>

      <AppBottomNav activeItem="profile" />
    </div>
  );
}
