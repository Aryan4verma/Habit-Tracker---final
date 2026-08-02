import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { getSessionUser, updateSettings } from "@/lib/api";
import { staggerContainer, fadeUp } from "@/styles/theme/motion";

function ZenithMark({ className }: { className?: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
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

function DarkPreview() {
  return (
    <div className="w-24 h-28 rounded-lg bg-[#1a1c1b] border border-white/10 p-2.5 flex flex-col gap-1.5 shrink-0">
      <div className="flex items-center gap-1.5">
        <ZenithMark className="text-[#6abf7a]" />
        <div className="w-8 h-1 rounded-full bg-white/15" />
      </div>
      <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
        <div className="w-2/3 h-full rounded-full bg-[#6abf7a]" />
      </div>
      <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
        <div className="w-1/3 h-full rounded-full bg-[#6abf7a]/60" />
      </div>
      <div className="flex gap-1 mt-auto">
        <div className="flex-1 h-3.5 rounded-full bg-[#6abf7a]" />
        <div className="flex-1 h-3.5 rounded-full border border-white/20" />
        <div className="flex-1 h-3.5 rounded-full border border-white/20" />
      </div>
    </div>
  );
}

function LightPreview() {
  return (
    <div className="w-24 h-28 rounded-lg bg-[#f2f7f4] p-2.5 flex flex-col gap-1.5 shrink-0">
      <div className="flex items-center gap-1.5">
        <ZenithMark className="text-[#4a8c5c]" />
        <div className="w-8 h-1 rounded-full bg-neutral-800/20" />
      </div>
      <div className="w-full h-1.5 rounded-full bg-neutral-800/10 overflow-hidden">
        <div className="w-2/3 h-full rounded-full bg-[#6abf7a]" />
      </div>
      <div className="w-full h-1.5 rounded-full bg-neutral-800/10 overflow-hidden">
        <div className="w-1/3 h-full rounded-full bg-[#6abf7a]/70" />
      </div>
      <div className="flex gap-1 mt-auto">
        <div className="flex-1 h-3.5 rounded-full bg-[#6abf7a]" />
        <div className="flex-1 h-3.5 rounded-full border border-neutral-800/25" />
        <div className="flex-1 h-3.5 rounded-full border border-neutral-800/25" />
      </div>
    </div>
  );
}

type ThemeOption = {
  id: "dark" | "light";
  name: string;
  description: string;
  preview: () => React.ReactElement;
};

const themes: ThemeOption[] = [
  {
    id: "dark",
    name: "Dark Forest",
    description: "Deep greens and moonlit shadows",
    preview: DarkPreview,
  },
  {
    id: "light",
    name: "Morning Mist",
    description: "Soft creams and morning dew",
    preview: LightPreview,
  },
];

const dots = [true, true, true, true, true, true];

export default function OnboardingThemePage() {
  const navigate = useNavigate();

  const [selectedTheme, setSelectedTheme] = useState<"dark" | "light">("dark");
  const [saving, setSaving] = useState(false);

  const handleNext = async () => {
    if (saving) return;
    setSaving(true);
    try {
      await getSessionUser();
      await updateSettings({ dark_mode_enabled: selectedTheme === "dark" });
      navigate("/onboarding/tree");
    } catch {
      setSaving(false);
    }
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
              Step 6 of 6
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
              Choose your garden mood
            </h1>
            <p className="text-body-md text-white/75 mt-3 max-w-[300px] mx-auto">
              Pick the theme that feels right for your sanctuary.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="w-full flex flex-col gap-4">
            {themes.map((theme) => {
              const isSelected = selectedTheme === theme.id;
              const Preview = theme.preview;
              return (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => setSelectedTheme(theme.id)}
                  aria-pressed={isSelected}
                  className={`relative w-full flex items-center gap-4 rounded-2xl p-4 border text-left transition-all duration-200 active:scale-[0.99] ${
                    isSelected
                      ? "border-[#6abf7a] bg-[#6abf7a]/10 shadow-[0_0_24px_rgba(106,191,122,0.18)]"
                      : "border-white/15 bg-white/[0.04] hover:border-white/30"
                  }`}
                >
                  {isSelected && (
                    <span className="absolute top-3 right-3 flex items-center justify-center w-6 h-6 rounded-full bg-[#6abf7a] text-[#0d1410]">
                      <CheckIcon />
                    </span>
                  )}
                  <Preview />
                  <div className="flex-1 min-w-0 pr-8">
                    <span className="block text-body-lg font-semibold text-white">
                      {theme.name}
                    </span>
                    <span className="block text-body-md text-white/60 mt-1">
                      {theme.description}
                    </span>
                  </div>
                </button>
              );
            })}
          </motion.div>

          <motion.div variants={fadeUp} className="w-full mt-8 space-y-3">
            <Button
              variant="primary"
              size="lg"
              disabled={saving}
              className="w-full h-14 text-body-lg rounded-xl shadow-lg shadow-[#6abf7a]/20 bg-[#6abf7a] hover:bg-[#7dcc8c] disabled:opacity-60"
              onClick={handleNext}
            >
              {saving ? "Saving…" : "Next"}
            </Button>

            <button
              type="button"
              onClick={() => navigate("/onboarding/goal")}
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
