import { useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { getSessionUser } from "@/lib/api";
import { staggerContainer, fadeUp } from "@/styles/theme/motion";

function Sparkle({ className, delay }: { className?: string; delay: number }) {
  return (
    <motion.svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      animate={{ opacity: [0.3, 1, 0.3], y: [0, -6, 0] }}
      transition={{ duration: 3.5, delay, repeat: Infinity, ease: "easeInOut" }}
    >
      <path d="M12 0C12.8 6.4 14.4 9.6 12 12C9.6 14.4 6.4 12.8 0 12C6.4 11.2 9.6 9.6 12 0Z" />
    </motion.svg>
  );
}

function RewardTree() {
  return (
    <motion.div
      className="relative"
      initial={{ scale: 0.85, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="w-56 h-56 rounded-full"
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          style={{
            background:
              "radial-gradient(circle, rgba(106,191,122,0.28) 0%, transparent 65%)",
          }}
        />
      </div>

      <svg width="220" height="240" viewBox="0 0 220 240" fill="none" className="relative overflow-visible">
        <ellipse cx="110" cy="216" rx="56" ry="12" fill="#6abf7a" opacity="0.12" />
        <path
          d="M110 214 C110 192 111 168 111 142"
          stroke="#8aa08d"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M111 170 C96 158 88 148 86 134 M111 156 C126 146 134 134 136 122"
          stroke="#8aa08d"
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="110" cy="96" r="34" fill="#6abf7a" opacity="0.9" />
        <circle cx="88" cy="116" r="24" fill="#7dcc8c" opacity="0.85" />
        <circle cx="134" cy="116" r="24" fill="#5fae6d" opacity="0.85" />
        <circle cx="110" cy="128" r="20" fill="#6abf7a" opacity="0.75" />
        <circle cx="74" cy="100" r="13" fill="#7dcc8c" opacity="0.55" />
        <circle cx="148" cy="98" r="13" fill="#6abf7a" opacity="0.55" />
        <circle cx="110" cy="72" r="12" fill="#7dcc8c" opacity="0.5" />
      </svg>

      <Sparkle className="absolute -top-2 left-6 text-[#e8d9a0] w-4 h-4" delay={0.4} />
      <Sparkle className="absolute top-6 right-4 text-[#6abf7a] w-3.5 h-3.5" delay={1.2} />
      <Sparkle className="absolute bottom-14 left-2 text-[#e8d9a0] w-3 h-3" delay={2.0} />
      <Sparkle className="absolute top-1/3 right-0 text-[#6abf7a] w-4 h-4" delay={0.8} />
    </motion.div>
  );
}

export default function OnboardingCompletePage() {
  const navigate = useNavigate();

  useEffect(() => {
    let cancelled = false;
    getSessionUser().then((user) => {
      if (!cancelled && !user) navigate("/login", { replace: true });
    });
    return () => {
      cancelled = true;
    };
  }, [navigate]);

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
          <motion.div variants={fadeUp} className="relative mb-10">
            <RewardTree />
          </motion.div>

          <motion.div variants={fadeUp} className="w-full text-center mb-10">
            <span className="inline-block px-4 py-1.5 rounded-full border border-[#6abf7a]/30 bg-[#6abf7a]/5 text-label-sm text-[#6abf7a] uppercase tracking-widest mb-5">
              Welcome to Zenith
            </span>
            <h1 className="text-display-lg-mobile text-white tracking-tight">
              Your <span className="text-[#6abf7a]">garden</span> is ready
            </h1>
            <p className="text-body-md text-white/75 mt-3 max-w-[300px] mx-auto leading-relaxed">
              Every habit you grow starts here. Welcome to your sanctuary.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="w-full mt-2 space-y-3 flex flex-col">
            <Button
              variant="primary"
              size="lg"
              className="w-full h-14 text-body-lg rounded-xl shadow-lg shadow-[#6abf7a]/20 bg-[#6abf7a] hover:bg-[#7dcc8c]"
              onClick={() => navigate("/garden")}
            >
              Enter Your Garden
            </Button>

            <button
              type="button"
              onClick={() => navigate("/onboarding/tree")}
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
