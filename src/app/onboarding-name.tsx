import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { getSessionUser, updateProfile } from "@/lib/api";
import { staggerContainer, fadeUp } from "@/styles/theme/motion";

function PersonIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white/50">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

const dots = [true, true, false, false];

export default function OnboardingNamePage() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [touched, setTouched] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleBlur = () => {
    setTouched(true);
    if (!name.trim()) {
      setError("Please enter your name");
    } else {
      setError("");
    }
  };

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setTouched(true);

      if (!name.trim()) {
        setError("Please enter your name");
        return;
      }

      if (name.trim().length < 2) {
        setError("Name must be at least 2 characters");
        return;
      }

      setError("");
      setSaving(true);
      try {
        const user = await getSessionUser();
        if (!user) {
          navigate("/login", { replace: true });
          return;
        }
        await updateProfile(user.id, { name: name.trim() });
        navigate("/onboarding/reminders");
      } catch {
        setError("Couldn't save your name. Please try again.");
        setSaving(false);
      }
    },
    [name, navigate],
  );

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
              Step 2 of 4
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
                <PersonIcon />
              </div>
              <h1 className="text-display-lg-mobile text-white tracking-tight text-center">
                What should we call you?
              </h1>
              <p className="text-body-md text-white/75 mt-3 text-center leading-relaxed max-w-[300px]">
                Your name will appear in your garden and on your profile.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="space-y-1.5">
                <label className="text-label-sm text-white/80 uppercase tracking-wider ml-1">
                  Full Name
                </label>
                <div
                  className={`flex items-center border-b transition-all duration-300 py-2 ${
                    error && touched
                      ? "border-destructive shadow-[0_0_15px_rgba(255,75,75,0.1)]"
                      : "border-white/20 focus-within:border-[#6abf7a] focus-within:shadow-[0_0_15px_rgba(106,191,122,0.15)]"
                  }`}
                >
                  <span className={`transition-colors ${error && touched ? "text-destructive" : "text-white/50"}`}>
                    <PersonIcon />
                  </span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (error) setError("");
                    }}
                    onBlur={handleBlur}
                    placeholder="Enter your name"
                    autoFocus
                    className="w-full bg-transparent border-none focus:ring-0 text-white text-body-md placeholder:text-white/30 ml-3 disabled:opacity-100"
                  />
                </div>
                {error && touched && (
                  <p className="text-label-sm text-destructive mt-1 ml-1">{error}</p>
                )}
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                disabled={saving}
                className="w-full h-14 text-body-lg rounded-xl shadow-lg shadow-[#6abf7a]/20 bg-[#6abf7a] hover:bg-[#7dcc8c] mt-6 disabled:opacity-60"
              >
                {saving ? "Saving…" : "Next"}
              </Button>
            </form>
          </motion.div>

          <motion.div variants={fadeUp} className="w-full mt-8">
            <button
              type="button"
              onClick={() => navigate("/onboarding")}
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
