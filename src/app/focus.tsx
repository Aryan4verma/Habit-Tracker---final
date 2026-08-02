import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { AppBottomNav } from "@/components/ui/app-bottom-nav";
import { GlassCard } from "@/components/ui/glass-card";
import { createFocusSession, getFocusSessions, getSessionUser } from "@/lib/api";
import { fadeUp } from "@/styles/theme/motion";
import { cn } from "@/lib/utils";

const MODES = {
  deep: {
    label: "Deep Work",
    tagline: "Quiet your mind. One task at a time.",
    duration: 25 * 60,
  },
  break: {
    label: "Short Break",
    tagline: "Rest and let your mind wander.",
    duration: 5 * 60,
  },
} as const;

type ModeKey = keyof typeof MODES;

const SESSIONS_PER_CYCLE = 4;
const RING_SIZE = 260;
const RING_STROKE = 6;
const RING_RADIUS = (RING_SIZE - RING_STROKE) / 2;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

const FOCUS_STATS = [
  { label: "Today", value: "3h 20m" },
  { label: "Sessions", value: "8" },
  { label: "Streak", value: "5 days" },
];

function formatMinutes(totalMinutes: number): string {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours === 0) return `${minutes}m`;
  if (minutes === 0) return `${hours}h`;
  return `${hours}h ${minutes}m`;
}

function dayKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function formatTime(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" className="ml-0.5">
      <path d="M6 4.5v15c0 .9 1 1.4 1.7 1L20 12.6c.7-.4.7-1.4 0-1.8L7.7 3.5c-.7-.4-1.7.1-1.7 1z" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <rect x="6" y="4" width="4.5" height="16" rx="1.5" />
      <rect x="13.5" y="4" width="4.5" height="16" rx="1.5" />
    </svg>
  );
}

function ResetIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
    </svg>
  );
}

function SkipIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M5 4.5v15c0 .9 1 1.4 1.7 1L15 13.6c.7-.4.7-1.4 0-1.8L6.7 3.5c-.7-.4-1.7.1-1.7 1z" />
      <rect x="16.5" y="4" width="3.4" height="16" rx="1.2" />
    </svg>
  );
}

function Sprout({ progress }: { progress: number }) {
  return (
    <motion.svg
      width="52"
      height="48"
      viewBox="0 0 52 48"
      fill="none"
      style={{ transformOrigin: "50% 100%" }}
      animate={{ scaleY: 0.2 + 0.8 * progress }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <path
        d="M26 46 C26 38 26 32 26 26"
        stroke="#8aa08d"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M26 34 C21 31 18 27 17.5 22"
        stroke="#6abf7a"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M26 30 C30.5 27 33.5 23 34 18.5"
        stroke="#7dcc8c"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="17.5" cy="21" r="4" fill="#6abf7a" opacity="0.9" />
      <circle cx="34" cy="17.5" r="4" fill="#7dcc8c" opacity="0.9" />
    </motion.svg>
  );
}

export default function FocusPage() {
  const navigate = useNavigate();

  const [mode, setMode] = useState<ModeKey>("deep");
  const [remaining, setRemaining] = useState(MODES.deep.duration);
  const [running, setRunning] = useState(false);
  const [session, setSession] = useState(1);
  const [justCompleted, setJustCompleted] = useState(false);
  const [focusStats, setFocusStats] = useState<{ today: string; sessions: string; streak: string }>({
    today: "0m",
    sessions: "0",
    streak: "0 days",
  });
  const completedTimer = useRef<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      const user = await getSessionUser();
      if (!user) {
        navigate("/login", { replace: true });
        return;
      }
      try {
        const sessions = await getFocusSessions(500);
        const today = dayKey(new Date());
        const todayMinutes = sessions
          .filter((s) => dayKey(new Date(s.created_at)) === today)
          .reduce((sum, s) => sum + s.duration_minutes, 0);
        const dates = new Set(
          sessions.map((s) => dayKey(new Date(s.created_at))),
        );
        let streak = 0;
        const cursor = new Date();
        if (!dates.has(dayKey(cursor))) cursor.setDate(cursor.getDate() - 1);
        while (dates.has(dayKey(cursor))) {
          streak += 1;
          cursor.setDate(cursor.getDate() - 1);
        }
        if (!cancelled) {
          setFocusStats({
            today: formatMinutes(todayMinutes),
            sessions: String(sessions.length),
            streak: `${streak} day${streak === 1 ? "" : "s"}`,
          });
        }
      } catch {
        // Keep default stats on failure
      }
    };
    load();
    return () => {
      cancelled = true;
    };
  }, [navigate]);

  const duration = MODES[mode].duration;
  const progress = 1 - remaining / duration;

  const stop = useCallback(() => {
    setRunning(false);
    if (completedTimer.current) window.clearTimeout(completedTimer.current);
    setJustCompleted(false);
  }, []);

  useEffect(() => {
    if (!running) return;
    const interval = window.setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          setRunning(false);
          setJustCompleted(true);
          setSession((s) => (s >= SESSIONS_PER_CYCLE ? 1 : s + 1));
          setMode((m) => (m === "deep" ? "break" : "deep"));
          setRemaining(MODES[mode === "deep" ? "break" : "deep"].duration);
          completedTimer.current = window.setTimeout(() => setJustCompleted(false), 3500);
          if (mode === "deep") {
            createFocusSession(MODES.deep.duration / 60, "deep").catch(() => undefined);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [running, mode]);

  useEffect(() => () => {
    if (completedTimer.current) window.clearTimeout(completedTimer.current);
  }, []);

  const selectMode = (next: ModeKey) => {
    if (next === mode) return;
    stop();
    setMode(next);
    setRemaining(MODES[next].duration);
  };

  const reset = () => {
    stop();
    setRemaining(MODES[mode].duration);
  };

  const skip = () => {
    stop();
    setSession((s) => (s >= SESSIONS_PER_CYCLE ? 1 : s + 1));
    setMode((m) => (m === "deep" ? "break" : "deep"));
    setRemaining(MODES[mode === "deep" ? "break" : "deep"].duration);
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
      <div className="fixed top-10 left-1/2 -translate-x-1/2 w-[380px] h-[380px] bg-[#6abf7a]/5 blur-[110px] rounded-full pointer-events-none" />

      <main className="relative z-10 flex-1 w-full max-w-[440px] mx-auto px-6 pt-8 pb-28 flex flex-col items-center">
        <motion.div variants={fadeUp} initial="hidden" animate="visible" className="w-full flex-1 flex flex-col items-center">
          <div className="w-full flex items-center justify-between mb-8">
            <p className="text-[11px] text-white/50 uppercase tracking-widest">
              {MODES[mode].label} · Session {session} of {SESSIONS_PER_CYCLE}
            </p>
            <button
              type="button"
              onClick={() => navigate("/garden")}
              aria-label="Close"
              className="text-white/40 p-1 hover:text-white/70 transition-colors"
            >
              <CloseIcon />
            </button>
          </div>

          <div className="flex items-center gap-2 mb-10">
            {(Object.keys(MODES) as ModeKey[]).map((key) => {
              const selected = key === mode;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => selectMode(key)}
                  className={cn(
                    "px-5 py-2 rounded-full text-body-sm transition-all duration-200 active:scale-[0.97]",
                    selected
                      ? "bg-[#6abf7a] text-[#0d1410] font-medium shadow-[0_0_14px_rgba(106,191,122,0.3)]"
                      : "border border-white/15 text-white/60 hover:border-white/30",
                  )}
                >
                  {MODES[key].label}
                </button>
              );
            })}
          </div>

          <div className="relative" style={{ width: RING_SIZE, height: RING_SIZE }}>
            <svg width={RING_SIZE} height={RING_SIZE} className="-rotate-90">
              <circle
                cx={RING_SIZE / 2}
                cy={RING_SIZE / 2}
                r={RING_RADIUS}
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth={RING_STROKE}
              />
              <motion.circle
                cx={RING_SIZE / 2}
                cy={RING_SIZE / 2}
                r={RING_RADIUS}
                fill="none"
                stroke="#6abf7a"
                strokeWidth={RING_STROKE}
                strokeLinecap="round"
                strokeDasharray={RING_CIRCUMFERENCE}
                animate={{ strokeDashoffset: RING_CIRCUMFERENCE * (1 - progress) }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <motion.span
                key={remaining}
                className="text-[64px] font-extralight text-white tabular-nums leading-none tracking-tight"
                initial={{ opacity: 0.4, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
              >
                {formatTime(remaining)}
              </motion.span>
              <span className="text-label-sm text-white/40 mt-2">
                {justCompleted ? "Session complete" : "min remaining"}
              </span>
            </div>
          </div>

          <div className="mt-5 flex flex-col items-center">
            <Sprout progress={progress} />
          </div>

          <div className="mt-6 text-center">
            <h2 className="text-headline-sm text-white">{MODES[mode].label}</h2>
            <p className="text-body-sm text-white/50 mt-1">
              {justCompleted ? "Your sprout grew a little." : MODES[mode].tagline}
            </p>
          </div>

          <div className="mt-10 flex items-center gap-6">
            <button
              type="button"
              onClick={reset}
              aria-label="Reset timer"
              className="w-12 h-12 rounded-full border border-white/15 text-white/60 flex items-center justify-center hover:border-[#6abf7a]/50 hover:text-[#6abf7a] transition-colors active:scale-95"
            >
              <ResetIcon />
            </button>
            <button
              type="button"
              onClick={() => {
                if (justCompleted) {
                  reset();
                  setRunning(true);
                } else {
                  setRunning((r) => !r);
                }
              }}
              aria-label={running ? "Pause timer" : "Start timer"}
              className="w-[72px] h-[72px] rounded-full bg-[#6abf7a] text-[#0d1410] flex items-center justify-center shadow-[0_8px_30px_rgba(106,191,122,0.35)] hover:bg-[#7dcc8c] transition-colors active:scale-95"
            >
              {running ? <PauseIcon /> : <PlayIcon />}
            </button>
            <button
              type="button"
              onClick={skip}
              aria-label="Skip session"
              className="w-12 h-12 rounded-full border border-white/15 text-white/60 flex items-center justify-center hover:border-[#6abf7a]/50 hover:text-[#6abf7a] transition-colors active:scale-95"
            >
              <SkipIcon />
            </button>
          </div>

          <motion.div variants={fadeUp} initial="hidden" animate="visible" className="w-full mt-12">
            <GlassCard padded={false} className="grid grid-cols-3 divide-x divide-white/5">
              {[
                { label: "Today", value: focusStats.today },
                { label: "Sessions", value: focusStats.sessions },
                { label: "Streak", value: focusStats.streak },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col items-center gap-1 py-4">
                  <span className="text-body-lg font-semibold text-white tabular-nums">
                    {stat.value}
                  </span>
                  <span className="text-[11px] text-white/50 uppercase tracking-wider">
                    {stat.label}
                  </span>
                </div>
              ))}
            </GlassCard>
          </motion.div>
        </motion.div>
      </main>

      <AppBottomNav activeItem="focus" />
    </div>
  );
}
