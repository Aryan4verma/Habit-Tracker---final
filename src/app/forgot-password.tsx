import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { sendPasswordReset, getErrorMessage } from "@/lib/api";
import { staggerContainer, fadeUp } from "@/styles/theme/motion";

function MailIcon({ className }: { className?: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function CheckCircleIcon() {
  return (
    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

export default function ForgotPasswordPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<{ email?: string }>({});
  const [isLoading, setIsLoading] = useState(false);
  const [requestError, setRequestError] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [touched, setTouched] = useState(false);

  const validate = useCallback((): boolean => {
    if (!email.trim()) {
      setErrors({ email: "Email is required" });
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrors({ email: "Enter a valid email address" });
      return false;
    }
    setErrors({});
    return true;
  }, [email]);

  const handleBlur = () => {
    setTouched(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setRequestError("");

    if (!validate()) return;

    setIsLoading(true);

    try {
      await sendPasswordReset(email.trim());
      setIsSuccess(true);
    } catch (err) {
      setRequestError(
        getErrorMessage(err, "Could not send the reset link. Please try again."),
      );
    } finally {
      setIsLoading(false);
    }
  };

  if (isSuccess) {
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
        <div className="fixed bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-[#121413] to-transparent pointer-events-none" />

        <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 w-full max-w-[390px] mx-auto">
          <motion.div
            className="w-full flex flex-col items-center text-center"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={fadeUp} className="mb-6">
              <div className="inline-flex items-center justify-center p-4 rounded-full bg-primary/15 ring-2 ring-primary/30">
                <CheckCircleIcon />
              </div>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-headline-md text-white tracking-tight"
            >
              Check Your Email
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-body-md text-white/80 mt-3 max-w-[280px]"
            >
              We've sent a password reset link to{" "}
              <span className="text-primary font-medium">{email}</span>
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="text-body-md text-white/50 mt-2 max-w-[280px]"
            >
              Didn't receive it? Check your spam folder or try again.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-10 w-full">
              <Button
                variant="primary"
                size="lg"
                onClick={() => {
                  setIsSuccess(false);
                  setEmail("");
                  setTouched(false);
                }}
                className="w-full h-14 text-body-lg rounded-xl shadow-[0_0_20px_rgba(106,191,122,0.45)] hover:shadow-[0_0_30px_rgba(106,191,122,0.6)] transition-shadow duration-200"
              >
                Send Again
              </Button>
            </motion.div>

            <motion.footer variants={fadeUp} className="mt-6">
               <button
                type="button"
                onClick={() => navigate("/login")}
                className="text-label-sm text-white/60 hover:text-white transition-colors uppercase tracking-wider"
              >
                Back to Login
              </button>
            </motion.footer>
          </motion.div>
        </main>
      </div>
    );
  }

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

      <div className="fixed bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-[#121413] to-transparent pointer-events-none" />

      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 w-full max-w-[390px] mx-auto">
        <motion.div
          className="w-full flex flex-col items-center"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.header variants={fadeUp} className="flex flex-col items-center mb-12">
            <div className="mb-4 text-primary">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            <h1 className="text-headline-md text-white tracking-tight">
              Forgot Password
            </h1>
            <p className="text-body-md text-white/70 mt-2 text-center max-w-[280px]">
              Enter your email and we'll send you a reset link.
            </p>
          </motion.header>

          <motion.div variants={fadeUp} className="w-full space-y-6">
            {requestError && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-label-sm text-destructive text-center"
              >
                {requestError}
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="space-y-2">
                <label className="text-label-sm text-white/60 uppercase tracking-wider ml-1">
                  Email Address
                </label>
                <div
                  className={`relative flex items-center border-b transition-all duration-300 ${
                    errors.email && touched
                      ? "border-destructive"
                      : "border-secondary/20 focus-within:border-primary"
                  } ${errors.email && touched ? "shadow-[0_0_15px_rgba(255,75,75,0.1)]" : "focus-within:shadow-[0_0_15px_rgba(145,214,160,0.1)]"}`}
                >
                  <span className="absolute left-0 flex items-center pointer-events-none">
                    <MailIcon className="text-onSurfaceVariant group-focus-within:text-primary transition-colors" />
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors({});
                    }}
                    onBlur={handleBlur}
                     placeholder="hello@zenith.com"
                     disabled={isLoading}
                     className="w-full bg-transparent border-none py-3 pl-8 pr-4 text-white text-body-md placeholder:text-white/30 focus:outline-none disabled:opacity-50"
                  />
                </div>
                 {errors.email && touched && (
                   <p className="text-label-sm text-destructive mt-1 ml-1">
                     {errors.email}
                   </p>
                 )}
               </div>

              <div className="pt-4">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={isLoading}
                  className="w-full h-14 text-body-lg rounded-xl shadow-[0_0_20px_rgba(106,191,122,0.45)] hover:shadow-[0_0_30px_rgba(106,191,122,0.6)] transition-shadow duration-200"
                >
                  {isLoading ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    "Send Reset Link"
                  )}
                </Button>
              </div>
            </form>
          </motion.div>

          <motion.footer
            variants={fadeUp}
            className="mt-10 pt-6 text-center w-full"
          >
            <p className="text-body-md text-white/60">
              <button
                type="button"
                onClick={() => navigate("/login")}
                className="text-label-sm text-white/60 hover:text-white transition-colors uppercase tracking-wider"
              >
                Back to Login
              </button>
            </p>
          </motion.footer>
        </motion.div>
      </main>
    </div>
  );
}
