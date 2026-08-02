import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { AppBottomNav } from "@/components/ui/app-bottom-nav";
import { GlassCard } from "@/components/ui/glass-card";
import {
  getNotifications,
  getSessionUser,
  markAllNotificationsRead,
  markNotificationRead,
} from "@/lib/api";
import type { NotificationsRow } from "@/types/database";
import { staggerContainer, fadeUp } from "@/styles/theme/motion";
import { cn } from "@/lib/utils";

type NotificationIcon = "timer" | "trophy" | "sprout" | "flame" | "water";

type NotificationItem = NotificationsRow & {
  group: "today" | "yesterday" | "earlier";
  icon: NotificationIcon;
  time: string;
};

function iconForType(type: string): NotificationIcon {
  const t = type.toLowerCase();
  if (t.includes("achievement") || t.includes("reward")) return "trophy";
  if (t.includes("streak")) return "flame";
  if (t.includes("freeze") || t.includes("water")) return "water";
  if (t.includes("reminder") || t.includes("focus") || t.includes("session")) return "timer";
  return "sprout";
}

function timeLabel(iso: string): string {
  const date = new Date(iso);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const minutes = Math.floor(diffMs / 60000);
  if (minutes < 1) return "now";
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h`;
  const days = Math.floor(hours / 24);
  if (days === 1) return "Yesterday";
  return `${days}d`;
}

function groupFor(iso: string): NotificationItem["group"] {
  const date = new Date(iso);
  const now = new Date();
  const dayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const yesterdayStart = new Date(dayStart.getTime() - 24 * 60 * 60 * 1000);
  if (date >= dayStart) return "today";
  if (date >= yesterdayStart) return "yesterday";
  return "earlier";
}

const ICON_TONES: Record<NotificationIcon, string> = {
  timer: "bg-[#6abf7a]/10 text-[#6abf7a]",
  trophy: "bg-[#e8d9a0]/10 text-[#e8d9a0]",
  sprout: "bg-[#6abf7a]/10 text-[#6abf7a]",
  flame: "bg-[#e8d9a0]/10 text-[#e8d9a0]",
  water: "bg-[#6abf7a]/10 text-[#6abf7a]",
};

function ChevronLeftIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 18 9 12l6-6" />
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

function TimerIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 2h4" />
      <path d="M12 14v-4" />
      <circle cx="12" cy="14" r="8" />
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

function SproutIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 21v-8" />
      <path d="M12 13c0-4 3-7 8-7 0 4-3 7-8 7z" />
      <path d="M12 11c0-3-2-5-6-5 0 3 2 5 6 5z" />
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

function WaterIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />
    </svg>
  );
}

function notificationIcon(icon: NotificationIcon) {
  switch (icon) {
    case "timer":
      return <TimerIcon />;
    case "trophy":
      return <TrophyIcon />;
    case "sprout":
      return <SproutIcon />;
    case "flame":
      return <FlameIcon />;
    case "water":
      return <WaterIcon />;
  }
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-label-sm text-white/50 uppercase tracking-[0.2em]">
      {children}
    </h2>
  );
}

function NotificationRow({ item, onTap }: { item: NotificationItem; onTap: (item: NotificationItem) => void }) {
  return (
    <button
      type="button"
      onClick={() => onTap(item)}
      className={cn(
        "w-full flex items-center gap-3 px-4 py-3 transition-opacity text-left",
        !item.is_read && "opacity-100",
        item.is_read && "opacity-60",
      )}
    >
      <span
        className={cn(
          "w-9 h-9 rounded-xl flex items-center justify-center shrink-0 relative",
          ICON_TONES[item.icon],
        )}
      >
        {notificationIcon(item.icon)}
        {!item.is_read && (
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#6abf7a] shadow-[0_0_6px_rgba(106,191,122,0.8)]" />
        )}
      </span>
      <span className="flex-1 min-w-0">
        <span className="block text-body-md text-white truncate">{item.title}</span>
        {item.body && (
          <span className="block text-label-sm text-white/50 truncate">{item.body}</span>
        )}
      </span>
      <span className="text-label-sm text-white/30 tabular-nums shrink-0">{item.time}</span>
    </button>
  );
}

export default function NotificationsPage() {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      const user = await getSessionUser();
      if (!user) {
        navigate("/login", { replace: true });
        return;
      }
      try {
        const rows = await getNotifications();
        if (cancelled) return;
        setNotifications(
          rows.map((row) => ({
            ...row,
            group: groupFor(row.created_at),
            icon: iconForType(row.type),
            time: timeLabel(row.created_at),
          })),
        );
        setLoaded(true);
      } catch {
        if (!cancelled) setLoaded(true);
      }
    };
    load();
    return () => {
      cancelled = true;
    };
  }, [navigate]);

  const unreadCount = notifications.filter((n) => !n.is_read).length;
  const groups: Array<{ key: NotificationItem["group"]; label: string }> = [
    { key: "today", label: "Today" },
    { key: "yesterday", label: "Yesterday" },
    { key: "earlier", label: "Earlier" },
  ];

  const markAllRead = async () => {
    if (unreadCount === 0) return;
    setNotifications((prev) => prev.map((n) => ({ ...n, is_read: true })));
    try {
      await markAllNotificationsRead();
    } catch {
      // Keep optimistic state; sync will catch up on next visit
    }
  };

  const handleTap = async (item: NotificationItem) => {
    if (item.is_read) return;
    setNotifications((prev) => prev.map((n) => (n.id === item.id ? { ...n, is_read: true } : n)));
    try {
      await markNotificationRead(item.id);
    } catch {
      // Ignore — state already reflects the read intent
    }
  };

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
          <h1 className="text-headline-md text-white">Notifications</h1>
          <button
            type="button"
            aria-label="Notification settings"
            className="w-10 h-10 flex items-center justify-center rounded-full text-white/60 hover:bg-white/5 hover:text-white transition-colors"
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
          {loaded && notifications.length === 0 && (
            <motion.section variants={fadeUp} className="flex flex-col items-center gap-3 pt-16">
              <span className="text-white/30">
                <SproutIcon />
              </span>
              <p className="text-body-md text-white/50">No notifications yet</p>
            </motion.section>
          )}

          {groups.map((group) => {
            const items = notifications.filter((n) => n.group === group.key);
            if (items.length === 0) return null;
            return (
              <motion.section key={group.key} variants={fadeUp} className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <SectionLabel>{group.label}</SectionLabel>
                  {group.key === "today" && unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={markAllRead}
                      className="text-label-sm text-[#6abf7a] hover:text-white/70 transition-colors active:scale-[0.98]"
                    >
                      Mark all read
                    </button>
                  )}
                </div>
                <GlassCard padded={false} className="divide-y divide-white/5">
                  {items.map((item) => (
                    <NotificationRow key={item.id} item={item} onTap={handleTap} />
                  ))}
                </GlassCard>
              </motion.section>
            );
          })}
        </motion.div>
      </main>

      <AppBottomNav activeItem="history" />
    </div>
  );
}
