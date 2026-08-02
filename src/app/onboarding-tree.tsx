import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { staggerContainer, fadeUp } from "@/styles/theme/motion";

function SeedStage() {
  return (
    <svg width="40" height="48" viewBox="0 0 48 48" fill="none" className="overflow-visible">
      <circle cx="24" cy="30" r="13" fill="#6abf7a" opacity="0.12" />
      <ellipse cx="24" cy="30" rx="7.5" ry="5.5" fill="#a3815e" />
      <ellipse cx="22.5" cy="28.5" rx="3.5" ry="2" fill="#c9a87c" />
    </svg>
  );
}

function SproutStage() {
  return (
    <svg width="40" height="48" viewBox="0 0 48 48" fill="none" className="overflow-visible">
      <circle cx="24" cy="26" r="14" fill="#6abf7a" opacity="0.1" />
      <path
        d="M24 36 C24 30 24 25 24 20"
        stroke="#6abf7a"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M24 23 C17.5 21.5 14.5 17 14.5 12.5 C20 12.5 24.5 16.5 24 23 Z"
        fill="#6abf7a"
        opacity="0.85"
      />
      <path
        d="M24 26 C30.5 24 33.5 19 33.5 14.5 C28 14.5 23.5 19 24 26 Z"
        fill="#7dcc8c"
        opacity="0.75"
      />
    </svg>
  );
}

function SaplingStage() {
  return (
    <svg width="44" height="48" viewBox="0 0 48 48" fill="none" className="overflow-visible">
      <circle cx="24" cy="24" r="16" fill="#6abf7a" opacity="0.1" />
      <path
        d="M24 40 C24 34 24.5 27 24.5 20"
        stroke="#8aa08d"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M24.5 24 C18 23 14 18.5 13 13 C20 14 25 18.5 24.5 24 Z"
        fill="#6abf7a"
        opacity="0.85"
      />
      <path
        d="M24.5 19 C30.5 18 34.5 14 35.5 9.5 C29 10.5 24 15 24.5 19 Z"
        fill="#7dcc8c"
        opacity="0.8"
      />
      <path
        d="M24.5 27 C19 26.5 15.5 23 14.5 19.5 C19.5 20.5 24.5 23 24.5 27 Z"
        fill="#5fae6d"
        opacity="0.6"
      />
    </svg>
  );
}

function TreeStage() {
  return (
    <svg width="60" height="64" viewBox="0 0 64 64" fill="none" className="overflow-visible">
      <circle cx="32" cy="28" r="24" fill="#6abf7a" opacity="0.16" />
      <path
        d="M32 58 C32 50 32.5 42 32.5 34"
        stroke="#8aa08d"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="32" cy="20" r="13" fill="#6abf7a" opacity="0.9" />
      <circle cx="24" cy="26" r="9.5" fill="#7dcc8c" opacity="0.85" />
      <circle cx="40" cy="26" r="9.5" fill="#5fae6d" opacity="0.85" />
      <circle cx="32" cy="31" r="7.5" fill="#6abf7a" opacity="0.7" />
      <circle cx="18" cy="22" r="5" fill="#7dcc8c" opacity="0.5" />
      <circle cx="46" cy="21" r="5" fill="#6abf7a" opacity="0.5" />
    </svg>
  );
}

const stages = [
  { label: "Seed", icon: SeedStage },
  { label: "Sprout", icon: SproutStage },
  { label: "Sapling", icon: SaplingStage },
  { label: "Tree", icon: TreeStage, isGoal: true },
];

const bullets = [
  "Water your tree by completing habits",
  "Longer streaks grow fuller branches",
  "Freeze tokens protect your progress",
];

const dots = [true, true, true, true, true, true, true];

export default function OnboardingTreePage() {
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
              Step 7 of 7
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

          <motion.div variants={fadeUp} className="relative w-full mb-8">
            <svg
              className="absolute inset-x-0 top-[30px] h-8 w-full pointer-events-none"
              viewBox="0 0 300 32"
              preserveAspectRatio="none"
              fill="none"
            >
              <path
                d="M6 26 C 60 8, 110 30, 155 18 S 250 8, 294 20"
                stroke="rgba(255,255,255,0.15)"
                strokeWidth="1.5"
                strokeDasharray="4 6"
                strokeLinecap="round"
              />
            </svg>
            <div className="relative grid grid-cols-4 items-end gap-2">
              {stages.map((stage) => {
                const Icon = stage.icon;
                return (
                  <div key={stage.label} className="flex flex-col items-center gap-2">
                    <div className="flex items-end h-16">
                      <Icon />
                    </div>
                    <span
                      className={`text-[10px] uppercase tracking-widest ${
                        stage.isGoal
                          ? "text-[#6abf7a]"
                          : "text-white/50"
                      }`}
                    >
                      {stage.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="w-full text-center mb-6">
            <h1 className="text-display-lg-mobile text-white tracking-tight">
              Your garden grows with you
            </h1>
            <p className="text-body-md text-white/75 mt-3 max-w-[320px] mx-auto leading-relaxed">
              Complete habits daily to water your tree. Missed days let the
              leaves fall, but a little care brings it back to bloom.
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="w-full rounded-2xl bg-white/[0.04] backdrop-blur-lg border border-white/10 p-5 shadow-2xl flex flex-col gap-4"
          >
            {bullets.map((bullet) => (
              <div key={bullet} className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-[#6abf7a] shadow-[0_0_6px_rgba(106,191,122,0.5)] shrink-0" />
                <span className="text-body-md text-white/80">{bullet}</span>
              </div>
            ))}
          </motion.div>

          <motion.div variants={fadeUp} className="w-full mt-8 space-y-3">
            <Button
              variant="primary"
              size="lg"
              className="w-full h-14 text-body-lg rounded-xl shadow-lg shadow-[#6abf7a]/20 bg-[#6abf7a] hover:bg-[#7dcc8c]"
              onClick={() => navigate("/onboarding/complete")}
            >
              Next
            </Button>

            <button
              type="button"
              onClick={() => navigate("/onboarding/theme")}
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
