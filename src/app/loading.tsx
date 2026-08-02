import { motion } from "framer-motion";

function SproutIcon() {
  return (
    <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22v-8" />
      <path d="M12 13c0-4.2 3.2-7.4 8.5-7.5 0 4.2-3.2 7.5-8.5 7.5z" />
      <path d="M12 11c0-3.2-2.4-5.6-6.4-5.6 0 3.2 2.4 5.6 6.4 5.6z" />
    </svg>
  );
}

export default function LoadingPage() {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-[#121413] select-none overflow-hidden">
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 42%, #1a2e21 0%, #121413 72%)",
        }}
      />

      <motion.div
        className="relative z-10 flex flex-col items-center"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="relative flex items-center justify-center">
          <motion.div
            className="absolute w-24 h-24 rounded-full border border-[#6abf7a]/20"
            animate={{ scale: [1, 1.08, 1], opacity: [1, 0.6, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="relative w-24 h-24 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center">
            <span className="text-[#6abf7a]">
              <SproutIcon />
            </span>
          </div>
        </div>

        <div className="mt-10 w-40 h-[2px] rounded-full bg-white/10 overflow-hidden">
          <motion.div
            className="h-full w-12 rounded-full bg-[#6abf7a] shadow-[0_0_8px_rgba(106,191,122,0.8)]"
            animate={{ x: [0, 112] }}
            transition={{
              duration: 1.6,
              repeat: Infinity,
              repeatType: "loop",
              ease: [0.4, 0, 0.2, 1],
            }}
          />
        </div>

        <p className="mt-8 text-body-md text-white/60">Cultivating your space…</p>
        <p className="mt-1.5 text-label-sm text-white/30">Grow with intention.</p>
      </motion.div>
    </div>
  );
}
