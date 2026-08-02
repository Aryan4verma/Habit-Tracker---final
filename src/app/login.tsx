import { useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { supabase } from "@/lib/supabase";
import { signInWithPassword, signInWithGoogle, getAuthErrorMessage } from "@/lib/api";
import { createDemoSession } from "@/lib/demo-auth";
import { staggerContainer, fadeUp } from "@/styles/theme/motion";

function MailIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white/50 transition-colors">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white/50 transition-colors">
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

function EyeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function EyeOffIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
      <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
      <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
      <line x1="2" x2="22" y1="2" y2="22" />
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  );
}

type FormErrors = {
  email?: string;
  password?: string;
};

export default function LoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) navigate("/garden", { replace: true });
    });
    return () => data.subscription.unsubscribe();
  }, [navigate]);

  const validate = useCallback((): boolean => {
    const newErrors: FormErrors = {};

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [email, password]);

  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");

    if (!validate()) return;

    setIsLoading(true);

    try {
      await signInWithPassword(email.trim(), password);
      navigate("/garden", { replace: true });
    } catch (err) {
      setLoginError(getAuthErrorMessage(err, "Invalid email or password."));
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setLoginError("");
    setIsLoading(true);
    try {
      await signInWithGoogle();
    } catch (err) {
      setLoginError(getAuthErrorMessage(err));
      setIsLoading(false);
    }
  };

  const handleGuestSignIn = () => {
    createDemoSession({ name: "Guest", email: "guest@zenith.local" });
    navigate("/onboarding", { replace: true });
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
            <h1 className="text-headline-md text-primary tracking-tight">
              Zenith
            </h1>
            <p className="text-body-md text-white/60 mt-2 text-center">
              Nurture your potential, one habit at a time.
            </p>
          </motion.header>

          <motion.div variants={fadeUp} className="w-full space-y-6">
            {loginError && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-label-sm text-destructive text-center"
              >
                {loginError}
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="space-y-2">
                <label className="text-label-sm text-white/80 uppercase tracking-wider ml-1">
                  Email Address
                </label>
                <div
                  className={`relative flex items-center border-b transition-all duration-300 ${
                    errors.email && touched.email
                      ? "border-destructive"
                      : "border-white/20 focus-within:border-[#6abf7a]"
                  } ${errors.email && touched.email ? "shadow-[0_0_15px_rgba(255,75,75,0.1)]" : "focus-within:shadow-[0_0_15px_rgba(106,191,122,0.15)]"}`}
                >
                  <span className="absolute left-0 flex items-center pointer-events-none">
                    <MailIcon />
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    onBlur={() => handleBlur("email")}
                    placeholder="hello@zenith.com"
                    disabled={isLoading}
                    className="w-full bg-transparent border-none py-3 pl-8 pr-4 text-white text-body-md placeholder:text-white/30 focus:outline-none disabled:opacity-100 disabled:cursor-not-allowed"
                  />
                </div>
                {errors.email && touched.email && (
                  <p className="text-label-sm text-destructive mt-1 ml-1">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-label-sm text-white/80 uppercase tracking-wider ml-1">
                  Password
                </label>
                <div
                  className={`relative flex items-center border-b transition-all duration-300 ${
                    errors.password && touched.password
                      ? "border-destructive"
                      : "border-white/20 focus-within:border-[#6abf7a]"
                  } ${errors.password && touched.password ? "shadow-[0_0_15px_rgba(255,75,75,0.1)]" : "focus-within:shadow-[0_0_15px_rgba(106,191,122,0.15)]"}`}
                >
                  <span className="absolute left-0 flex items-center pointer-events-none">
                    <LockIcon />
                  </span>
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
                    }}
                    onBlur={() => handleBlur("password")}
                    placeholder="••••••••"
                    disabled={isLoading}
                    className="w-full bg-transparent border-none py-3 pl-8 pr-10 text-white text-body-md placeholder:text-white/30 focus:outline-none disabled:opacity-100 disabled:cursor-not-allowed"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-0 flex items-center text-white/60 hover:text-white transition-colors p-1"
                    tabIndex={-1}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                  </button>
                </div>
                {errors.password && touched.password && (
                  <p className="text-label-sm text-destructive mt-1 ml-1">
                    {errors.password}
                  </p>
                )}
              </div>

              <div className="pt-4">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={isLoading}
                  className="w-full h-14 text-body-lg rounded-xl shadow-lg shadow-[#6abf7a]/20 bg-[#6abf7a] hover:bg-[#7dcc8c] disabled:opacity-100 disabled:bg-[#6abf7a]/70"
                >
                  {isLoading ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Logging in...
                    </span>
                  ) : (
                    "Log In"
                  )}
                </Button>
              </div>
            </form>

            <div className="flex items-center gap-4 py-2">
              <div className="h-px flex-1 bg-outlineVariant/30" />
              <span className="text-label-sm text-white/40 uppercase tracking-wider">
                OR
              </span>
              <div className="h-px flex-1 bg-outlineVariant/30" />
            </div>

            <button
              type="button"
              disabled={isLoading}
              onClick={handleGoogleSignIn}
              className="w-full py-3.5 flex items-center justify-center gap-3 rounded-xl border border-white/20 hover:bg-white/5 text-white text-body-md transition-all duration-200 disabled:opacity-100 disabled:cursor-not-allowed"
            >
              <GoogleIcon />
              Sign in with Google
            </button>

            <button
              type="button"
              disabled={isLoading}
              onClick={handleGuestSignIn}
              className="w-full py-3.5 rounded-xl border border-[#6abf7a]/40 hover:bg-[#6abf7a]/10 text-[#6abf7a] text-body-md transition-all duration-200 disabled:opacity-100 disabled:cursor-not-allowed"
            >
              Continue as Guest
            </button>
          </motion.div>

          <motion.footer
            variants={fadeUp}
            className="mt-10 pt-6 text-center w-full space-y-4"
          >
            <button
              type="button"
              onClick={() => navigate("/forgot-password")}
              className="text-label-sm text-white/50 hover:text-[#6abf7a] transition-colors uppercase tracking-wider block mx-auto"
            >
              Forgot Password?
            </button>
            <p className="text-body-md text-white/60">
              Don't have an account?{" "}
              <button
                type="button"
                onClick={() => navigate("/signup")}
                className="text-[#6abf7a] font-semibold hover:text-[#7dcc8c] transition-colors"
              >
                Create one
              </button>
            </p>
          </motion.footer>
        </motion.div>
      </main>
    </div>
  );
}
