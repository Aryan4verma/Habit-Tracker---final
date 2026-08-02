import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { AppBottomNav } from "@/components/ui/app-bottom-nav";
import { staggerContainer, fadeUp } from "@/styles/theme/motion";

const BARS = [36, 52, 30, 64, 44, 56, 70];

function ChevronLeftIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 18 9 12l6-6" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

function GhostChart() {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 w-full max-w-[280px]">
      <div className="flex items-center justify-between mb-5">
        <span className="w-16 h-3 rounded-full bg-white/10" />
        <span className="px-2.5 py-1 rounded-full bg-white/10 text-label-sm text-white/40">
          No data yet
        </span>
      </div>
      <div className="flex items-end gap-2 h-20">
        {BARS.map((height, i) => (
          <motion.span
            key={i}
            className={
              i === BARS.length - 1
                ? "flex-1 rounded-t-md bg-[#6abf7a]/30"
                : "flex-1 rounded-t-md bg-white/10"
            }
            style={{ height: `${height}%` }}
            initial={{ opacity: 0, scaleY: 0 }}
            animate={{ opacity: 1, scaleY: 1 }}
            transition={{ duration: 0.4, delay: 0.15 + i * 0.05 }}
            originY="bottom"
          />
        ))}
      </div>
      <div className="mt-5">
        <svg width="100%" height="28" viewBox="0 0 200 28" fill="none" preserveAspectRatio="none">
          <path
            d="M0 22 L28 16 L56 20 L84 10 L112 14 L140 7 L168 11 L200 4"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M112 14 L140 7 L168 11 L200 4"
            stroke="rgba(106,191,122,0.35)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}

export default function EmptyStateInsightsPage() {
  const navigate = useNavigate();

  return (
    <div className="fixed inset-0 flex flex-col bg-[#121413] select-none overflow-y-auto">
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% -20%, #1a2e21 0%, #121413 70%)",
        }}
      />

      <main className="relative z-10 flex-1 w-full max-w-[440px] mx-auto pb-28 flex flex-col">
        <header className="sticky top-0 z-40 flex items-center justify-center px-6 py-4 bg-[#121413]/80 backdrop-blur-md relative">
          <button
            type="button"
            onClick={() => navigate("/garden")}
            aria-label="Back to garden"
            className="absolute left-6 w-10 h-10 flex items-center justify-center rounded-full text-white/70 hover:bg-white/5 hover:text-white transition-colors"
          >
            <ChevronLeftIcon />
          </button>
          <h1 className="text-headline-md text-white">Insights</h1>
        </header>

        <motion.div
          className="flex-1 flex flex-col items-center justify-center px-6 text-center"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={fadeUp} className="flex justify-center w-full mb-10">
            <GhostChart />
          </motion.div>

          <motion.h2 variants={fadeUp} className="text-headline-md text-white max-w-[280px]">
            Your insights will grow here
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-3 text-body-md text-white/60 max-w-xs leading-relaxed"
          >
            Complete a few habits and we'll reveal your patterns, streaks and focus trends — one
            day at a time.
          </motion.p>

          <motion.button
            variants={fadeUp}
            type="button"
            onClick={() => navigate("/habits/new")}
            className="mt-10 w-full max-w-[280px] flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#6abf7a] text-body-md font-medium text-[#0d1410] shadow-[0_8px_24px_rgba(106,191,122,0.25)] hover:bg-[#7ed08f] transition-colors active:scale-[0.98]"
          >
            <PlusIcon />
            Track your first habit
          </motion.button>

          <motion.p
            variants={fadeUp}
            className="mt-4 text-label-sm text-white/30"
          >
            Data appears after your first week.
          </motion.p>
        </motion.div>
      </main>

      <AppBottomNav activeItem="history" />
    </div>
  );
}
