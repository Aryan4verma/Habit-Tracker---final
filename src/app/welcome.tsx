import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { staggerContainer, fadeUp } from "@/styles/theme/motion";

function TreeIllustration() {
  return (
    <motion.svg
      width="200"
      height="240"
      viewBox="0 0 200 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="overflow-visible"
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.path
        d="M100 240 L100 140 M100 140 Q90 120 96 100 Q102 80 94 60 M80 110 L64 96 M86 106 L68 88 M104 100 L124 86 M108 94 L128 78 M92 64 L76 48 M98 58 L82 40"
        stroke="currentColor"
        className="text-primary"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.circle
        cx="96"
        cy="68"
        r="20"
        fill="currentColor"
        className="text-primary/20"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.circle
        cx="120"
        cy="60"
        r="16"
        fill="currentColor"
        className="text-secondary/20"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.8, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.circle
        cx="80"
        cy="48"
        r="14"
        fill="currentColor"
        className="text-primary/15"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.0, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.circle
        cx="140"
        cy="50"
        r="12"
        fill="currentColor"
        className="text-secondary/15"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.1, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.circle
        cx="68"
        cy="76"
        r="10"
        fill="currentColor"
        className="text-primary/10"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.2, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.circle
        cx="102"
        cy="50"
        r="8"
        fill="currentColor"
        className="text-accent/30"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.3, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      />
    </motion.svg>
  );
}

export default function WelcomePage() {
  const navigate = useNavigate();

  return (
    <div className="fixed inset-0 flex flex-col bg-[#0d0d0d] select-none">
      <motion.div
        className="flex-1 flex flex-col items-center justify-center px-6"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <div className="relative mb-8">
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              className="w-64 h-64 rounded-full"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.12 }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              style={{
                background:
                  "radial-gradient(circle, rgba(74,140,92,0.3) 0%, transparent 70%)",
              }}
            />
          </div>
          <TreeIllustration />
        </div>

        <motion.div variants={fadeUp} className="text-center max-w-sm">
          <h1 className="text-[40px] font-semibold leading-[48px] tracking-[-0.02em] text-white">
            Grow Your Garden
          </h1>
          <p className="mt-3 text-body-lg text-white/50 leading-relaxed">
            Build habits that last. Watch your tree thrive with every day of consistency.
          </p>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="mt-10 w-full max-w-xs flex flex-col gap-3"
        >
          <Button
            variant="primary"
            size="lg"
            className="w-full h-13 text-body-md bg-[#6abf7a] hover:bg-[#7dcc8c] text-white shadow-lg shadow-primary/20"
            onClick={() => navigate("/login")}
          >
            Get Started
          </Button>
          <Button
            variant="ghost"
            size="lg"
            className="w-full h-13 text-white/50 hover:text-white/80"
            onClick={() => navigate("/login")}
          >
            I Already Have an Account
          </Button>
        </motion.div>
      </motion.div>

      <motion.p
        className="pb-8 text-center text-label-sm text-white/20 tracking-[0.05em]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
      >
        Zenith — Habit Garden
      </motion.p>
    </div>
  );
}
