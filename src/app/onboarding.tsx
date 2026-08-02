import { useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { getSessionUser } from "@/lib/api";
import { staggerContainer, fadeUp } from "@/styles/theme/motion";

function SeedlingIllustration() {
  return (
    <motion.svg
      width="160"
      height="160"
      viewBox="0 0 160 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="overflow-visible"
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.ellipse
        cx="80"
        cy="130"
        rx="50"
        ry="14"
        fill="currentColor"
        className="text-[#6abf7a]/15"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.path
        d="M80 130 L80 60"
        stroke="currentColor"
        className="text-[#6abf7a]"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.path
        d="M80 60 Q56 44 44 28"
        stroke="currentColor"
        className="text-[#6abf7a]"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.4, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.path
        d="M80 60 Q104 44 116 28"
        stroke="currentColor"
        className="text-[#6abf7a]"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.5, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.ellipse
        cx="44"
        cy="28"
        rx="14"
        ry="9"
        fill="currentColor"
        className="text-[#6abf7a]/30"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.7, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.ellipse
        cx="116"
        cy="28"
        rx="14"
        ry="9"
        fill="currentColor"
        className="text-[#6abf7a]/25"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.8, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      />
    </motion.svg>
  );
}

const dots = [true, false, false, false];

export default function OnboardingPage() {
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
          <motion.header variants={fadeUp} className="flex flex-col items-center mb-8">
            <span className="text-label-sm text-white/70 uppercase tracking-widest mb-3">
              Step 1 of 4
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

          <motion.div
            variants={fadeUp}
            className="w-full rounded-2xl bg-white/[0.04] backdrop-blur-lg border border-white/10 p-8 shadow-2xl flex flex-col items-center"
          >
            <div className="relative mb-6">
              <div className="absolute inset-0 bg-[#6abf7a]/10 blur-[60px] rounded-full scale-150" />
              <SeedlingIllustration />
            </div>

            <h1 className="text-display-lg-mobile text-white tracking-tight text-center">
              Welcome to Zenith
            </h1>

            <p className="text-body-md text-white/75 mt-4 text-center leading-relaxed max-w-[320px]">
              Grow a living garden by building habits. Each habit you complete
              waters your tree. Every streak makes it bloom.
            </p>

            <div className="mt-6 px-4 py-3 rounded-lg bg-[#6abf7a]/5 border border-[#6abf7a]/20">
              <p className="text-label-sm text-[#6abf7a] text-center tracking-wide">
                Watch your consistency come to life
              </p>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="w-full mt-8 space-y-3">
            <Button
              variant="primary"
              size="lg"
              className="w-full h-14 text-body-lg rounded-xl shadow-lg shadow-[#6abf7a]/20 bg-[#6abf7a] hover:bg-[#7dcc8c]"
              onClick={() => navigate("/onboarding/name")}
            >
              Next
            </Button>

            <button
              type="button"
              onClick={() => navigate("/login")}
              className="w-full py-3 text-label-sm text-white/50 hover:text-[#6abf7a] transition-colors uppercase tracking-wider"
            >
              Back
            </button>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
}
