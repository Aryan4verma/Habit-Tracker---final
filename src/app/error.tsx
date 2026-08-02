import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { staggerContainer, fadeUp } from "@/styles/theme/motion";

function CompassIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z" />
    </svg>
  );
}

function TreeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 21v-6" />
      <path d="M12 15c-2.5 0-5-1.8-5-5 0-2.5 2-4.5 5-4.5s5 2 5 4.5c0 3.2-2.5 5-5 5z" />
      <path d="M12 9c-1.8 0-3.5-1-4.5-3 1.8 0 3.5 1 4.5 3z" />
    </svg>
  );
}

export default function ErrorPage() {
  const navigate = useNavigate();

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
            <div className="absolute w-28 h-28 rounded-full bg-[#6abf7a]/10 blur-2xl" />
            <div className="relative w-20 h-20 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center">
              <span className="text-[#6abf7a]">
                <CompassIcon />
              </span>
            </div>
          </motion.div>

          <motion.h1 variants={fadeUp} className="text-headline-md text-white">
            This path doesn't exist yet
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-3 text-body-md text-white/60 max-w-xs leading-relaxed"
          >
            Looks like you wandered off the trail. Don't worry — your garden is right where you
            left it.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-10 w-full max-w-[280px] flex flex-col items-center gap-3"
          >
            <button
              type="button"
              onClick={() => navigate("/garden")}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#6abf7a] text-body-md font-medium text-[#0d1410] shadow-[0_8px_24px_rgba(106,191,122,0.25)] hover:bg-[#7ed08f] transition-colors active:scale-[0.98]"
            >
              <TreeIcon />
              Back to garden
            </button>
            <button
              type="button"
              onClick={() => navigate("/")}
              className="py-2 text-body-sm text-white/40 hover:text-white/70 transition-colors"
            >
              Go home
            </button>
          </motion.div>
        </motion.div>

        <motion.p
          className="text-label-sm text-white/30 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.4 }}
        >
          Error 404 · Nothing broke
        </motion.p>
      </main>
    </div>
  );
}
