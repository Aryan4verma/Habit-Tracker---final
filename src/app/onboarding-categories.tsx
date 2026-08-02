import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { staggerContainer, fadeUp } from "@/styles/theme/motion";

type CategoryIconProps = {
  className?: string;
};

function HeartIcon({ className }: CategoryIconProps) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}

function LeafIcon({ className }: CategoryIconProps) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </svg>
  );
}

function BookIcon({ className }: CategoryIconProps) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
    </svg>
  );
}

function BrushIcon({ className }: CategoryIconProps) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m9.06 11.9 8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08" />
      <path d="M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z" />
    </svg>
  );
}

function AppleIcon({ className }: CategoryIconProps) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z" />
      <path d="M10 2c1 .5 2 2 2 5" />
    </svg>
  );
}

function LightningIcon({ className }: CategoryIconProps) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

type Category = {
  id: string;
  label: string;
  icon: (props: CategoryIconProps) => React.ReactElement;
};

const categories: Category[] = [
  { id: "fitness", label: "Fitness", icon: HeartIcon },
  { id: "mindfulness", label: "Mindfulness", icon: LeafIcon },
  { id: "learning", label: "Learning", icon: BookIcon },
  { id: "creativity", label: "Creativity", icon: BrushIcon },
  { id: "health", label: "Health", icon: AppleIcon },
  { id: "productivity", label: "Productivity", icon: LightningIcon },
];

const dots = [true, true, true, true];

export default function OnboardingCategoriesPage() {
  const navigate = useNavigate();

  const [selected, setSelected] = useState<Set<string>>(new Set());

  const toggleCategory = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleFinish = () => {
    if (selected.size === 0) return;
    navigate("/onboarding/goal");
  };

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
              Step 4 of 4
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
              What will you grow?
            </h1>
            <p className="text-body-md text-white/75 mt-3 max-w-[300px] mx-auto">
              Pick a few categories to shape your garden.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="w-full grid grid-cols-2 gap-4">
            {categories.map((category) => {
              const isSelected = selected.has(category.id);
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => toggleCategory(category.id)}
                  aria-pressed={isSelected}
                  className={`relative flex flex-col items-center gap-3 rounded-2xl p-6 border transition-all duration-200 ${
                    isSelected
                      ? "border-[#6abf7a] bg-[#6abf7a]/10 shadow-[0_0_20px_rgba(106,191,122,0.15)]"
                      : "border-white/10 bg-white/[0.03] hover:border-white/25"
                  }`}
                >
                  {isSelected && (
                    <span className="absolute top-3 right-3 flex items-center justify-center w-6 h-6 rounded-full bg-[#6abf7a] text-white">
                      <CheckIcon />
                    </span>
                  )}
                  <span
                    className={`transition-colors ${
                      isSelected ? "text-[#6abf7a]" : "text-white/60"
                    }`}
                  >
                    <Icon />
                  </span>
                  <span
                    className={`text-body-md font-medium transition-colors ${
                      isSelected ? "text-white" : "text-white/80"
                    }`}
                  >
                    {category.label}
                  </span>
                </button>
              );
            })}
          </motion.div>

          <motion.div variants={fadeUp} className="w-full mt-8 space-y-3">
            <Button
              type="button"
              variant="primary"
              size="lg"
              disabled={selected.size === 0}
              onClick={handleFinish}
              className="w-full h-14 text-body-lg rounded-xl shadow-lg shadow-[#6abf7a]/20 bg-[#6abf7a] hover:bg-[#7dcc8c] disabled:opacity-40 disabled:bg-[#6abf7a]"
            >
              {selected.size > 0
                ? `Next (${selected.size} selected)`
                : "Select at least one"}
            </Button>

            <button
              type="button"
              onClick={() => navigate("/onboarding/reminders")}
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
