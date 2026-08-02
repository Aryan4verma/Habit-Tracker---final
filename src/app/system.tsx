import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { staggerContainer, fadeUp } from "@/styles/theme/motion";

function WifiOffIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20h.01" />
      <path d="M8.5 16.429a5 5 0 0 1 7 0" />
      <path d="M5 12.859a10 10 0 0 1 5.17-2.69" />
      <path d="M19 12.859a10 10 0 0 0-2.007-1.523" />
      <path d="M2 8.82a15 15 0 0 1 4.177-2.643" />
      <path d="M22 8.82a15 15 0 0 0-11.288-3.764" />
      <path d="m2 2 20 20" />
    </svg>
  );
}

function RefreshIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12a9 9 0 1 1-2.64-6.36" />
      <path d="M21 3v6h-6" />
    </svg>
  );
}

export default function SystemPage() {
  const [retrying, setRetrying] = useState(false);

  const retry = () => {
    if (retrying) return;
    setRetrying(true);
    window.setTimeout(() => setRetrying(false), 2000);
  };

  return (
    <div className="fixed inset-0 flex flex-col bg-[#121413] select-none overflow-y-auto">
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 38%, #1a2e21 0%, #121413 72%)",
        }}
      />

      <main className="relative z-10 flex-1 w-full max-w-[440px] mx-auto pb-10 flex flex-col">
        <motion.div
          className="flex-1 flex flex-col items-center justify-center px-6 text-center"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={fadeUp} className="relative mb-8 flex items-center justify-center">
            <div className="absolute w-28 h-28 rounded-full bg-[#e8d9a0]/10 blur-2xl" />
            <div className="relative w-20 h-20 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center">
              <span className="text-[#e8d9a0]/70">
                <WifiOffIcon />
              </span>
            </div>
          </motion.div>

          <motion.span
            variants={fadeUp}
            className="px-3.5 py-1.5 rounded-full border border-[#e8d9a0]/20 bg-[#e8d9a0]/5 text-label-sm text-[#e8d9a0] tracking-[0.15em]"
          >
            SYNC PAUSED
          </motion.span>

          <motion.h1 variants={fadeUp} className="mt-5 text-headline-md text-white">
            Connection paused
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-3 text-body-md text-white/60 max-w-xs leading-relaxed"
          >
            Your garden is safe. We couldn't reach the server, so syncing paused. Your progress is
            stored safely on this device.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-10 w-full max-w-[280px] flex flex-col items-center gap-3">
            <button
              type="button"
              onClick={retry}
              disabled={retrying}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#6abf7a] text-body-md font-medium text-[#0d1410] shadow-[0_8px_24px_rgba(106,191,122,0.25)] hover:bg-[#7ed08f] transition-colors active:scale-[0.98] disabled:opacity-80"
            >
              <AnimatePresence mode="wait" initial={false}>
                {retrying ? (
                  <motion.span
                    key="spinning"
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.15 }}
                  >
                    <motion.span
                      className="block"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                    >
                      <RefreshIcon />
                    </motion.span>
                    Retrying…
                  </motion.span>
                ) : (
                  <motion.span
                    key="idle"
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.15 }}
                  >
                    <RefreshIcon />
                    Try again
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
            <button
              type="button"
              className="py-2 text-body-sm text-white/40 hover:text-white/70 transition-colors"
            >
              Retry in background
            </button>
          </motion.div>
        </motion.div>

        <motion.p
          className="text-label-sm text-white/30 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.4 }}
        >
          Last synced 2 hours ago
        </motion.p>
      </main>
    </div>
  );
}
