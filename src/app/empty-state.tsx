import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { AppBottomNav } from "@/components/ui/app-bottom-nav";
import { staggerContainer, fadeUp } from "@/styles/theme/motion";

function ChevronLeftIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 18 9 12l6-6" />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m9 18 6-6-6-6" />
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

function SeedlingIcon() {
  return (
    <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22v-8" />
      <path d="M12 13c0-4.2 3.2-7.4 8.5-7.5 0 4.2-3.2 7.5-8.5 7.5z" />
      <path d="M12 11c0-3.2-2.4-5.6-6.4-5.6 0 3.2 2.4 5.6 6.4 5.6z" />
      <path d="M7.5 22h9" />
    </svg>
  );
}

export default function EmptyStatePage() {
  const navigate = useNavigate();

  return (
    <div className="fixed inset-0 flex flex-col bg-[#121413] select-none overflow-y-auto">
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 20%, #1a2e21 0%, #121413 72%)",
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
          <h1 className="text-headline-md text-white">Your Garden</h1>
        </header>

        <motion.div
          className="flex-1 flex flex-col items-center justify-center px-6 text-center"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={fadeUp} className="relative mb-10 flex items-center justify-center">
            <motion.div
              className="absolute w-44 h-44 rounded-full bg-[#6abf7a]/15 blur-2xl"
              animate={{ scale: [1, 1.15, 1], opacity: [0.55, 0.9, 0.55] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute w-56 h-56 rounded-full border border-[#6abf7a]/15"
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            <span className="relative text-[#91d6a0]">
              <SeedlingIcon />
            </span>
          </motion.div>

          <motion.h2 variants={fadeUp} className="text-headline-md text-white max-w-[260px]">
            Your garden is waiting for its first seed
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-3 text-body-md text-white/60 max-w-xs leading-relaxed"
          >
            Plant your first habit and watch it grow. Every small step today becomes a tree
            tomorrow.
          </motion.p>

          <motion.button
            variants={fadeUp}
            type="button"
            onClick={() => navigate("/habits/new")}
            className="mt-10 w-full max-w-[280px] flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#6abf7a] text-body-md font-medium text-[#0d1410] shadow-[0_8px_24px_rgba(106,191,122,0.25)] hover:bg-[#7ed08f] transition-colors active:scale-[0.98]"
          >
            <PlusIcon />
            Plant your first habit
          </motion.button>

          <motion.button
            variants={fadeUp}
            type="button"
            className="mt-4 flex items-center gap-1.5 py-2 text-body-sm text-white/40 hover:text-white/70 transition-colors"
          >
            Browse 10 starter habits
            <ChevronRightIcon />
          </motion.button>
        </motion.div>

        <p className="text-label-sm text-white/30 text-center pb-4">
          No pressure. Start when you're ready.
        </p>
      </main>

      <AppBottomNav activeItem="garden" />
    </div>
  );
}
