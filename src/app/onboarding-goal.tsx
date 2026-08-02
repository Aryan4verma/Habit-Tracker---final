import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { staggerContainer, fadeUp } from "@/styles/theme/motion";

function MinusIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <path d="M5 12h14" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  );
}

const presets = [15, 30, 45, 60];

const dots = [true, true, true, true, true];

const MIN_MINUTES = 5;
const MAX_MINUTES = 120;
const STEP = 5;

export default function OnboardingGoalPage() {
  const navigate = useNavigate();

  const [minutes, setMinutes] = useState(30);

  const clamp = (value: number) =>
    Math.min(MAX_MINUTES, Math.max(MIN_MINUTES, value));

  const decrement = () => setMinutes((prev) => clamp(prev - STEP));
  const increment = () => setMinutes((prev) => clamp(prev + STEP));

  return (
    <div className="fixed inset-0 flex flex-col bg-[#121413] select-none overflow-y-auto">
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% -20%, #1a2e21 0%, #121413 70%)",
        }}
      />

      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-lg aspect-square bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="fixed bottom-0 right-0 w-1/2 aspect-square bg-secondary/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="fixed bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-[#121413] to-transparent pointer-events-none" />

      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-10 w-full max-w-[440px] mx-auto">
        <motion.div
          className="w-full flex flex-col items-center"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.header variants={fadeUp} className="flex flex-col items-center mb-8">
            <span className="text-label-sm text-white/70 uppercase tracking-widest mb-3">
              Step 5 of 5
            </span>
            <div className="flex items-center gap-2">
              {dots.map((active, i) => (
                <div
                  key={i}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    active
                      ? "w-6 bg-[#6abf7a] shadow-[0_0_8px_rgba(106,191,122,0.4)]"
                      : "w-1.5 bg-white/20"
                  }`}
                />
              ))}
            </div>
          </motion.header>

          <motion.div variants={fadeUp} className="w-full text-center mb-8">
            <h1 className="text-display-lg-mobile text-white tracking-tight">
              Set your daily goal
            </h1>
            <p className="text-body-md text-white/75 mt-3 max-w-[300px] mx-auto">
              How many minutes will you nurture your garden each day?
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="w-full rounded-2xl bg-white/[0.04] backdrop-blur-lg border border-white/10 p-8 shadow-2xl flex flex-col items-center gap-8"
          >
            <div className="flex items-center justify-center gap-5">
              <button
                type="button"
                onClick={decrement}
                aria-label="Decrease daily goal"
                className="p-3 rounded-full border border-white/15 text-white/70 hover:text-white hover:border-[#6abf7a]/50 hover:bg-white/5 active:scale-95 transition-all duration-200"
              >
                <MinusIcon />
              </button>

              <div className="flex items-end gap-2 min-w-[140px] justify-center">
                <motion.span
                  key={minutes}
                  initial={{ opacity: 0, y: 8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="text-[56px] leading-none font-semibold tracking-tight text-white tabular-nums"
                >
                  {minutes}
                </motion.span>
                <span className="text-label-sm text-white/50 uppercase tracking-widest mb-2">
                  MIN
                </span>
              </div>

              <button
                type="button"
                onClick={increment}
                aria-label="Increase daily goal"
                className="p-3 rounded-full border border-white/15 text-white/70 hover:text-white hover:border-[#6abf7a]/50 hover:bg-white/5 active:scale-95 transition-all duration-200"
              >
                <PlusIcon />
              </button>
            </div>

            <div className="w-full grid grid-cols-4 gap-2">
              {presets.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setMinutes(preset)}
                  aria-pressed={minutes === preset}
                  className={`px-3 py-2.5 rounded-xl text-body-md font-medium transition-all duration-200 ${
                    minutes === preset
                      ? "bg-[#6abf7a] text-white shadow-lg shadow-[#6abf7a]/20"
                      : "bg-transparent text-white/80 border border-white/25 hover:border-white/40 hover:text-white"
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>

            <p className="text-body-md text-white/60 text-center">
              Small steps, every day. Your tree will thank you.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="w-full mt-8 space-y-3">
            <Button
              variant="primary"
              size="lg"
              className="w-full h-14 text-body-lg rounded-xl shadow-lg shadow-[#6abf7a]/20 bg-[#6abf7a] hover:bg-[#7dcc8c]"
              onClick={() => navigate("/onboarding/theme")}
            >
              Next
            </Button>

            <button
              type="button"
              onClick={() => navigate("/onboarding/categories")}
              className="w-full py-3 text-label-sm text-white/70 hover:text-[#6abf7a] transition-colors uppercase tracking-wider"
            >
              Back
            </button>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
}
