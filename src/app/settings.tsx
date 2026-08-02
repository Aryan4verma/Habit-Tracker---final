import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { AppBottomNav } from "@/components/ui/app-bottom-nav";
import { GlassCard } from "@/components/ui/glass-card";
import { getProfile, getSessionUser, getSettings, updateSettings } from "@/lib/api";
import { staggerContainer, fadeUp } from "@/styles/theme/motion";
import { cn } from "@/lib/utils";

type RowIcon =
  | "moon"
  | "wind"
  | "palette"
  | "trophy"
  | "flame"
  | "chart"
  | "bell"
  | "sunrise"
  | "mail"
  | "calendar"
  | "download"
  | "trash"
  | "fingerprint"
  | "shield"
  | "question"
  | "message"
  | "info";

type RowKind = "toggle" | "link" | "static";

type SettingsRow = {
  id: string;
  icon: RowIcon;
  label: string;
  kind: RowKind;
  value?: string;
  danger?: boolean;
  toggleId?: string;
};

const SECTIONS: Array<{ label: string; rows: SettingsRow[] }> = [
  {
    label: "Appearance",
    rows: [
      { id: "r1", icon: "moon", label: "Dark mode", kind: "toggle", toggleId: "darkMode" },
      { id: "r2", icon: "wind", label: "Reduce motion", kind: "toggle", toggleId: "reduceMotion" },
      { id: "r3", icon: "palette", label: "Accent color", kind: "link", value: "Forest" },
    ],
  },
  {
    label: "Notifications",
    rows: [
      { id: "r4", icon: "trophy", label: "Achievement alerts", kind: "toggle", toggleId: "achievements" },
      { id: "r5", icon: "flame", label: "Streak reminders", kind: "toggle", toggleId: "streaks" },
      { id: "r6", icon: "chart", label: "Weekly summary", kind: "toggle", toggleId: "weekly" },
      { id: "r7", icon: "bell", label: "Sounds", kind: "toggle", toggleId: "sounds" },
    ],
  },
  {
    label: "Reminders",
    rows: [
      { id: "r8", icon: "sunrise", label: "Morning reminder", kind: "link", value: "7:00 AM" },
      { id: "r9", icon: "moon", label: "Evening reminder", kind: "link", value: "9:00 PM" },
    ],
  },
  {
    label: "Account",
    rows: [
      { id: "r10", icon: "mail", label: "Email", kind: "static", value: "aria@zenith.app" },
      { id: "r11", icon: "calendar", label: "Member since", kind: "static", value: "Jan 2026" },
      { id: "r12", icon: "download", label: "Export data", kind: "link" },
      { id: "r13", icon: "trash", label: "Delete account", kind: "link", danger: true },
    ],
  },
  {
    label: "Privacy & Security",
    rows: [
      { id: "r14", icon: "fingerprint", label: "Face ID lock", kind: "toggle", toggleId: "faceId" },
      { id: "r15", icon: "shield", label: "Share analytics", kind: "toggle", toggleId: "analytics" },
    ],
  },
  {
    label: "Help & About",
    rows: [
      { id: "r16", icon: "question", label: "Help Center", kind: "link" },
      { id: "r17", icon: "message", label: "Contact support", kind: "link" },
      { id: "r18", icon: "info", label: "Version", kind: "static", value: "1.2.0" },
    ],
  },
];

const INITIAL_TOGGLES: Record<string, boolean> = {
  darkMode: true,
  reduceMotion: false,
  achievements: true,
  streaks: true,
  weekly: false,
  sounds: true,
  faceId: true,
  analytics: false,
};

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

function MoonIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  );
}

function WindIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12.8 19.6A2 2 0 1 0 14 16H2" />
      <path d="M17.5 8a2.5 2.5 0 1 1 2 4H2" />
      <path d="M9.8 4.4A2 2 0 1 1 11 8H2" />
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

function TrophyIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
      <path d="M4 22h16" />
      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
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

function ChartIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <path d="M7 16v-5M12 16V8M17 16v-3" />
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

function SunriseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2v8" />
      <path d="m4.93 10.93 1.41 1.41" />
      <path d="M2 18h2M4 22h16M22 18h-2" />
      <path d="M17.66 12.34 19.07 10.93" />
      <path d="M8 22v-4a4 4 0 0 1 8 0v4" />
      <path d="M2 22h20" />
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

function DownloadIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <path d="m7 10 5 5 5-5" />
      <path d="M12 15V3" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 6h18" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
      <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </svg>
  );
}

function FingerprintIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4" />
      <path d="M14 13.12c0 2.38 0 6.38-1 8.88" />
      <path d="M17.29 21.02c.12-.6.43-2.3.5-3.02" />
      <path d="M2 12a10 10 0 0 1 18-6" />
      <path d="M2 16h.01" />
      <path d="M21.8 16c.2-2 .131-5.354 0-6" />
      <path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2" />
      <path d="M8.65 22c.21-.66.45-1.32.57-2" />
      <path d="M9 6.8a6 6 0 0 1 9 5.2v2" />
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

function QuestionIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <path d="M12 17h.01" />
    </svg>
  );
}

function MessageIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4" />
      <path d="M12 8h.01" />
    </svg>
  );
}

function LeafIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </svg>
  );
}

function rowIcon(icon: RowIcon) {
  switch (icon) {
    case "moon":
      return <MoonIcon />;
    case "wind":
      return <WindIcon />;
    case "palette":
      return <PaletteIcon />;
    case "trophy":
      return <TrophyIcon />;
    case "flame":
      return <FlameIcon />;
    case "chart":
      return <ChartIcon />;
    case "bell":
      return <BellIcon />;
    case "sunrise":
      return <SunriseIcon />;
    case "mail":
      return <MailIcon />;
    case "calendar":
      return <CalendarIcon />;
    case "download":
      return <DownloadIcon />;
    case "trash":
      return <TrashIcon />;
    case "fingerprint":
      return <FingerprintIcon />;
    case "shield":
      return <ShieldIcon />;
    case "question":
      return <QuestionIcon />;
    case "message":
      return <MessageIcon />;
    case "info":
      return <InfoIcon />;
  }
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-label-sm text-white/50 uppercase tracking-[0.2em]">
      {children}
    </h2>
  );
}

function Toggle({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onChange}
      className={cn(
        "w-11 h-6 rounded-full p-0.5 shrink-0 transition-colors duration-200",
        checked ? "bg-[#6abf7a]" : "bg-white/15",
      )}
    >
      <motion.span
        className="block w-5 h-5 rounded-full bg-white shadow-sm"
        animate={{ x: checked ? 20 : 0 }}
        transition={{ type: "spring", stiffness: 500, damping: 32 }}
      />
    </button>
  );
}

function SettingsRow({ row, checked, onToggle }: { row: SettingsRow; checked: boolean; onToggle: () => void }) {
  const trailing = () => {
    if (row.kind === "toggle") return <Toggle checked={checked} onChange={onToggle} />;
    if (row.kind === "link") {
      return (
        <span className="flex items-center gap-2">
          {row.value && (
            <span className="text-label-sm text-white/40 tabular-nums">{row.value}</span>
          )}
          <span className="text-white/30">
            <ChevronRightIcon />
          </span>
        </span>
      );
    }
    return (
      <span className="text-label-sm text-white/40 tabular-nums">{row.value}</span>
    );
  };

  return (
    <div
      className={cn(
        "flex items-center gap-3 w-full px-4 py-2.5 min-h-[44px]",
        row.kind === "link" && !row.danger && "cursor-pointer active:bg-white/[0.03]",
      )}
    >
      <span
        className={cn(
          "w-9 h-9 rounded-xl flex items-center justify-center shrink-0",
          row.danger ? "bg-[#e8a0a0]/10 text-[#e8a0a0]" : "bg-white/[0.06] text-white/60",
        )}
      >
        {rowIcon(row.icon)}
      </span>
      <span
        className={cn(
          "flex-1 text-body-md",
          row.danger ? "text-[#e8a0a0]" : "text-white",
        )}
      >
        {row.label}
      </span>
      {trailing()}
    </div>
  );
}

export default function SettingsPage() {
  const navigate = useNavigate();
  const [toggles, setToggles] = useState(INITIAL_TOGGLES);
  const [email, setEmail] = useState("");
  const [memberSince, setMemberSince] = useState("");
  const [resetTimeLabel, setResetTimeLabel] = useState("7:00 AM");

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      const user = await getSessionUser();
      if (!user) {
        navigate("/login", { replace: true });
        return;
      }
      try {
        const [settings, profile] = await Promise.all([getSettings(), getProfile(user.id)]);
        if (cancelled) return;
        setToggles((prev) => ({
          ...prev,
          darkMode: settings?.dark_mode_enabled ?? prev.darkMode,
          achievements: settings?.notifications_enabled ?? prev.achievements,
        }));
        if (profile?.email) setEmail(profile.email);
        if (profile?.created_at) {
          setMemberSince(
            new Date(profile.created_at).toLocaleString("en-US", {
              month: "short",
              year: "numeric",
            }),
          );
        }
        if (settings?.daily_reset_time) {
          const [h, m] = settings.daily_reset_time.split(":").map(Number);
          if (typeof h === "number" && !Number.isNaN(h)) {
            const hour = h % 12 === 0 ? 12 : h % 12;
            const ampm = h < 12 ? "AM" : "PM";
            setResetTimeLabel(`${hour}:${String(m ?? 0).padStart(2, "0")} ${ampm}`);
          }
        }
      } catch {
        // Keep defaults on failure
      }
    };
    load();
    return () => {
      cancelled = true;
    };
  }, [navigate]);

  const toggle = (id?: string) => {
    if (!id) return;
    setToggles((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      if (id === "darkMode" || id === "achievements") {
        const patch =
          id === "darkMode"
            ? { dark_mode_enabled: next.darkMode }
            : { notifications_enabled: next.achievements };
        updateSettings(patch).catch(() => {
          setToggles((cur) => ({ ...cur, [id]: prev[id] }));
        });
      }
      return next;
    });
  };

  const sections = SECTIONS.map((section) => ({
    ...section,
    rows: section.rows.map((row) => {
      if (row.id === "r8") return { ...row, value: resetTimeLabel };
      if (row.id === "r10") return { ...row, value: email || "—" };
      if (row.id === "r11") return { ...row, value: memberSince || "—" };
      return row;
    }),
  }));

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
            onClick={() => navigate("/profile")}
            aria-label="Back to profile"
            className="w-10 h-10 flex items-center justify-center rounded-full text-white/70 hover:bg-white/5 hover:text-white transition-colors"
          >
            <ChevronLeftIcon />
          </button>
          <h1 className="text-headline-md text-white">Settings</h1>
          <span className="w-10 h-10 flex items-center justify-center text-[#6abf7a]">
            <LeafIcon />
          </span>
        </header>

        <motion.div
          className="flex flex-col gap-8 px-6 pt-4"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {sections.map((section) => (
            <motion.section key={section.label} variants={fadeUp} className="flex flex-col gap-4">
              <SectionLabel>{section.label}</SectionLabel>
              <GlassCard padded={false} className="divide-y divide-white/5">
                {section.rows.map((row) => (
                  <SettingsRow
                    key={row.id}
                    row={row}
                    checked={row.toggleId ? toggles[row.toggleId] : false}
                    onToggle={() => toggle(row.toggleId)}
                  />
                ))}
              </GlassCard>
            </motion.section>
          ))}
        </motion.div>
      </main>

      <AppBottomNav activeItem="profile" />
    </div>
  );
}
