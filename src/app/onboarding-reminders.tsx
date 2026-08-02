import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { getSessionUser, updateSettings } from "@/lib/api";
import { staggerContainer, fadeUp } from "@/styles/theme/motion";

function BellIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white/60">
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
    </svg>
  );
}

function ChevronUpIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m18 15-6-6-6 6" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

const dots = [true, true, true, false];

const frequencyOptions = ["Daily", "Weekdays", "Custom"] as const;

type Frequency = (typeof frequencyOptions)[number];

export default function OnboardingRemindersPage() {
  const navigate = useNavigate();

  const [hour, setHour] = useState(8);
  const [minute, setMinute] = useState(0);
  const [period, setPeriod] = useState<"AM" | "PM">("AM");
  const [frequency, setFrequency] = useState<Frequency>("Daily");
  const [saving, setSaving] = useState(false);

  const handleNext = async () => {
    if (saving) return;
    setSaving(true);
    const hour24 = (hour % 12) + (period === "PM" ? 12 : 0);
    try {
      await getSessionUser();
      await updateSettings({
        daily_reset_time: `${String(hour24).padStart(2, "0")}:${String(minute).padStart(2, "0")}:00`,
      });
      navigate("/onboarding/categories");
    } catch {
      setSaving(false);
    }
  };

  const decrementHour = () => {
    setHour((prev) => (prev === 1 ? 12 : prev - 1));
  };

  const incrementHour = () => {
    setHour((prev) => (prev === 12 ? 1 : prev + 1));
  };

  const decrementMinute = () => {
    setMinute((prev) => (prev === 0 ? 55 : prev - 5));
  };

  const incrementMinute = () => {
    setMinute((prev) => (prev === 55 ? 0 : prev + 5));
  };

  const togglePeriod = () => {
    setPeriod((prev) => (prev === "AM" ? "PM" : "AM"));
  };

  const formattedTime = `${hour.toString().padStart(2, "0")}:${minute
    .toString()
    .padStart(2, "0")} ${period}`;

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
              Step 3 of 4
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
            className="w-full rounded-2xl bg-white/[0.04] backdrop-blur-lg border border-white/10 p-8 shadow-2xl"
          >
            <div className="flex flex-col items-center mb-8">
              <div className="inline-flex items-center justify-center p-3 rounded-full bg-white/5 ring-1 ring-[#6abf7a]/30 mb-4">
                <BellIcon />
              </div>
              <h1 className="text-display-lg-mobile text-white tracking-tight text-center">
                When should we remind you?
              </h1>
              <p className="text-body-md text-white/75 mt-3 text-center leading-relaxed max-w-[300px]">
                Choose a time and how often you'd like gentle nudges.
              </p>
            </div>

            <div className="flex flex-col items-center gap-8">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={decrementHour}
                  aria-label="Previous hour"
                  className="p-2 rounded-full text-white/40 hover:text-white hover:bg-white/5 transition-colors"
                >
                  <ChevronUpIcon />
                </button>

                <button
                  type="button"
                  onClick={togglePeriod}
                  aria-label="Toggle AM / PM"
                  className="px-8 py-4 rounded-2xl bg-white/5 border border-white/10 text-display-lg-mobile text-white font-semibold tracking-tight min-w-[200px] text-center transition-colors hover:bg-white/10 hover:border-[#6abf7a]/40"
                >
                  {formattedTime}
                </button>

                <button
                  type="button"
                  onClick={incrementHour}
                  aria-label="Next hour"
                  className="p-2 rounded-full text-white/40 hover:text-white hover:bg-white/5 transition-colors"
                >
                  <ChevronDownIcon />
                </button>
              </div>

              <div className="flex flex-col items-center gap-4 w-full">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={decrementMinute}
                    aria-label="Previous minute"
                    className="p-2 rounded-full text-white/40 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    <ChevronUpIcon />
                  </button>
                  <span className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-headline-md text-white min-w-[100px] text-center">
                    {minute.toString().padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    onClick={incrementMinute}
                    aria-label="Next minute"
                    className="p-2 rounded-full text-white/40 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    <ChevronDownIcon />
                  </button>
                </div>
                <span className="text-label-sm text-white/50 uppercase tracking-wider">
                  minutes (5 min steps)
                </span>
              </div>

              <div className="flex items-center justify-center gap-3 w-full">
                {frequencyOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setFrequency(option)}
                    className={`px-5 py-2.5 rounded-full text-body-md transition-all duration-200 ${
                      frequency === option
                        ? "bg-[#6abf7a] text-white shadow-lg shadow-[#6abf7a]/20"
                        : "bg-transparent text-white/80 border border-white/25 hover:border-white/40 hover:text-white"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <Button
                type="button"
                variant="primary"
                size="lg"
                disabled={saving}
                onClick={handleNext}
                className="w-full h-14 text-body-lg rounded-xl shadow-lg shadow-[#6abf7a]/20 bg-[#6abf7a] hover:bg-[#7dcc8c] disabled:opacity-60"
              >
                {saving ? "Saving…" : "Next"}
              </Button>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="w-full mt-8">
            <button
              type="button"
              onClick={() => navigate("/onboarding/name")}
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
