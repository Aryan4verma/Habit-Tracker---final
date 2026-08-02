import { useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabase";

export default function SplashPage() {
  const navigate = useNavigate();

  useEffect(() => {
    let cancelled = false;

    supabase.auth.getSession().then(({ data }) => {
      if (cancelled) return;
      setTimeout(() => {
        if (cancelled) return;
        if (data.session) {
          navigate("/garden", { replace: true });
        } else {
          navigate("/welcome", { replace: true });
        }
      }, 2000);
    });

    return () => {
      cancelled = true;
    };
  }, [navigate]);

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-[#0d0d0d] select-none">
      <div className="relative flex flex-col items-center">
        <div className="relative">
          <motion.div
            className="absolute inset-0 rounded-full"
            initial={{ scale: 0.6, opacity: 0.4 }}
            animate={{
              scale: [0.6, 1.3, 0.6],
              opacity: [0.15, 0.35, 0.15],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              background:
                "radial-gradient(circle, rgba(74,140,92,0.25) 0%, transparent 70%)",
            }}
          />
          <motion.div
            className="absolute inset-0 rounded-full"
            initial={{ scale: 0.8, opacity: 0.2 }}
            animate={{
              scale: [0.8, 1.5, 0.8],
              opacity: [0.08, 0.2, 0.08],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5,
            }}
            style={{
              background:
                "radial-gradient(circle, rgba(212,160,23,0.15) 0%, transparent 70%)",
            }}
          />
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-20 h-20 flex items-center justify-center"
          >
            <svg
              width="80"
              height="80"
              viewBox="0 0 80 80"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <motion.path
                d="M40 72 L40 40 M40 40 Q36 32 38 24 Q40 16 36 10 M32 30 L28 24 M36 28 L32 22 M42 26 L48 18 M46 22 L52 14"
                stroke="currentColor"
                className="text-[#4a8c5c]"
                strokeWidth="2.5"
                strokeLinecap="round"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              />
              <motion.circle
                cx="40"
                cy="8"
                r="5"
                fill="currentColor"
                className="text-[#4a8c5c]/60"
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1, 0.8, 1] }}
                transition={{ delay: 0.8, duration: 0.6 }}
              />
            </svg>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 text-center"
        >
          <h1 className="text-2xl font-light tracking-[0.15em] text-white/80">
            ZENITH
          </h1>
          <p className="text-xs tracking-[0.3em] text-white/30 mt-1.5 uppercase">
            Habit Garden
          </p>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-white/20"
              animate={{
                opacity: [0.2, 0.8, 0.2],
                scale: [1, 1.3, 1],
              }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                delay: i * 0.2,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}
