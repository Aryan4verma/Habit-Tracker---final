import { useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { supabase } from "@/lib/supabase";
import { signUpWithName, signInWithGoogle, getAuthErrorMessage } from "@/lib/api";
import { createDemoSession } from "@/lib/demo-auth";
import { staggerContainer, fadeUp } from "@/styles/theme/motion";

function PersonIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white/50">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white/50">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white/50">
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
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
};

export default function SignUpPage() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [signupError, setSignupError] = useState("");
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) navigate("/onboarding", { replace: true });
    });
    return () => data.subscription.unsubscribe();
  }, [navigate]);

  const validate = useCallback((): boolean => {
    const newErrors: FormErrors = {};

    if (!name.trim()) {
      newErrors.name = "Name is required";
    } else if (name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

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

    if (!confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (confirmPassword !== password) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [name, email, password, confirmPassword]);

  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSignupError("");

    if (!validate()) return;

    setIsLoading(true);

    try {
      const result = await signUpWithName(email.trim(), password, name.trim());
      if (!result.session) {
        setIsLoading(false);
        setSignupError(
          "Account created! Check your email to confirm your address, then log in.",
        );
        return;
      }
      navigate("/onboarding", { replace: true });
    } catch (err) {
      setIsLoading(false);
      setSignupError(getAuthErrorMessage(err, "Could not create your account. Please try again."));
    }
  };

  const handleGoogleSignUp = async () => {
    setSignupError("");
    setIsLoading(true);
    try {
      await signInWithGoogle();
    } catch (err) {
      setSignupError(getAuthErrorMessage(err));
      setIsLoading(false);
    }
  };

  const handleGuestSignUp = () => {
    createDemoSession({ name: name.trim() || "Guest", email: "guest@zenith.local" });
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
      <div className="fixed bottom-0 right-0 w-1/2 aspect-square bg-secondary/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="fixed bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-[#121413] to-transparent pointer-events-none" />

      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-10 w-full max-w-[440px] mx-auto">
        <motion.div
          className="w-full flex flex-col items-center"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.header variants={fadeUp} className="text-center mb-8">
            <div className="inline-flex items-center justify-center p-3 rounded-full bg-white/5 mb-4 ring-1 ring-[#6abf7a]/30">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" className="text-[#6abf7a]">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            <h1 className="text-display-lg-mobile text-white tracking-tight">
              Zenith
            </h1>
            <p className="text-body-md text-white/60 mt-2 max-w-[280px] mx-auto">
              Nurture your potential, one habit at a time.
            </p>
          </motion.header>

          <motion.div
            variants={fadeUp}
            className="w-full rounded-2xl bg-white/[0.04] backdrop-blur-lg border border-white/10 p-8 shadow-2xl"
          >
            {signupError && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-5 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-label-sm text-destructive text-center"
              >
                {signupError}
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="space-y-1.5">
                <label className="text-label-sm text-white/80 uppercase tracking-wider ml-1">
                  Full Name
                </label>
                <div
                  className={`flex items-center border-b transition-all duration-300 py-2 ${
                    errors.name && touched.name
                      ? "border-destructive"
                      : "border-white/20 focus-within:border-[#6abf7a]"
                  }`}
                >
                  <span className={`transition-colors ${errors.name && touched.name ? "text-destructive" : "text-white/50"}`}>
                    <PersonIcon />
                  </span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    onBlur={() => handleBlur("name")}
                    placeholder="Enter your name"
                    disabled={isLoading}
                    className="w-full bg-transparent border-none focus:ring-0 text-white text-body-md placeholder:text-white/30 ml-3 disabled:opacity-100 disabled:cursor-not-allowed"
                  />
                </div>
                {errors.name && touched.name && (
                  <p className="text-label-sm text-destructive mt-1 ml-1">{errors.name}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="text-label-sm text-white/80 uppercase tracking-wider ml-1">
                  Email Address
                </label>
                <div
                  className={`flex items-center border-b transition-all duration-300 py-2 ${
                    errors.email && touched.email
                      ? "border-destructive"
                      : "border-white/20 focus-within:border-[#6abf7a]"
                  }`}
                >
                  <span className={`transition-colors ${errors.email && touched.email ? "text-destructive" : "text-white/50"}`}>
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
                    placeholder="zenith@garden.com"
                    disabled={isLoading}
                    className="w-full bg-transparent border-none focus:ring-0 text-white text-body-md placeholder:text-white/30 ml-3 disabled:opacity-100 disabled:cursor-not-allowed"
                  />
                </div>
                {errors.email && touched.email && (
                  <p className="text-label-sm text-destructive mt-1 ml-1">{errors.email}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="text-label-sm text-white/80 uppercase tracking-wider ml-1">
                  Password
                </label>
                <div
                  className={`flex items-center border-b transition-all duration-300 py-2 ${
                    errors.password && touched.password
                      ? "border-destructive"
                      : "border-white/20 focus-within:border-[#6abf7a]"
                  }`}
                >
                  <span className={`transition-colors ${errors.password && touched.password ? "text-destructive" : "text-white/50"}`}>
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
                    className="w-full bg-transparent border-none focus:ring-0 text-white text-body-md placeholder:text-white/30 ml-3 disabled:opacity-100 disabled:cursor-not-allowed"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="text-white/60 hover:text-white transition-colors p-1"
                    tabIndex={-1}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                  </button>
                </div>
                {errors.password && touched.password && (
                  <p className="text-label-sm text-destructive mt-1 ml-1">{errors.password}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="text-label-sm text-white/80 uppercase tracking-wider ml-1">
                  Confirm Password
                </label>
                <div
                  className={`flex items-center border-b transition-all duration-300 py-2 ${
                    errors.confirmPassword && touched.confirmPassword
                      ? "border-destructive"
                      : "border-white/20 focus-within:border-[#6abf7a]"
                  }`}
                >
                  <span className={`transition-colors ${errors.confirmPassword && touched.confirmPassword ? "text-destructive" : "text-white/50"}`}>
                    <LockIcon />
                  </span>
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value);
                      if (errors.confirmPassword) setErrors((prev) => ({ ...prev, confirmPassword: undefined }));
                    }}
                    onBlur={() => handleBlur("confirmPassword")}
                    placeholder="••••••••"
                    disabled={isLoading}
                    className="w-full bg-transparent border-none focus:ring-0 text-white text-body-md placeholder:text-white/30 ml-3 disabled:opacity-100 disabled:cursor-not-allowed"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    className="text-white/60 hover:text-white transition-colors p-1"
                    tabIndex={-1}
                    aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
                  >
                    {showConfirmPassword ? <EyeOffIcon /> : <EyeIcon />}
                  </button>
                </div>
                {errors.confirmPassword && touched.confirmPassword && (
                  <p className="text-label-sm text-destructive mt-1 ml-1">{errors.confirmPassword}</p>
                )}
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                disabled={isLoading}
                className="w-full h-14 text-body-lg rounded-xl shadow-lg shadow-[#6abf7a]/20 bg-[#6abf7a] hover:bg-[#7dcc8c] disabled:opacity-100 disabled:bg-[#6abf7a]/70 mt-2"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Creating account...
                  </span>
                ) : (
                  "Create Account"
                )}
              </Button>
            </form>

            <div className="flex items-center gap-4 my-6">
              <div className="h-px flex-1 bg-white/10" />
              <span className="text-label-sm text-white/40 uppercase tracking-wider">OR</span>
              <div className="h-px flex-1 bg-white/10" />
            </div>

            <button
              type="button"
              disabled={isLoading}
              onClick={handleGoogleSignUp}
              className="w-full h-14 rounded-xl border border-white/20 flex items-center justify-center gap-3 hover:bg-white/5 transition-colors active:scale-[0.98] disabled:opacity-100 disabled:cursor-not-allowed"
            >
              <GoogleIcon />
              <span className="text-body-md text-white">Sign up with Google</span>
            </button>

            <button
              type="button"
              disabled={isLoading}
              onClick={handleGuestSignUp}
              className="w-full h-14 rounded-xl border border-[#6abf7a]/40 hover:bg-[#6abf7a]/10 text-[#6abf7a] text-body-md transition-colors active:scale-[0.98] disabled:opacity-100 disabled:cursor-not-allowed"
            >
              Continue as Guest
            </button>
          </motion.div>

          <motion.footer variants={fadeUp} className="mt-8 text-center space-y-4">
            <p className="text-[10px] text-white/40 max-w-[300px] leading-relaxed mx-auto px-4 uppercase tracking-wider">
              By creating an account, you agree to our{" "}
              <a href="#" className="text-[#6abf7a] hover:underline underline-offset-4">
                Terms of Service
              </a>{" "}
              and{" "}
              <a href="#" className="text-[#6abf7a] hover:underline underline-offset-4">
                Privacy Policy
              </a>
              .
            </p>
            <div className="h-px w-12 bg-white/10 mx-auto" />
            <p className="text-body-md text-white/60">
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => navigate("/login")}
                className="text-[#6abf7a] font-semibold hover:text-[#7dcc8c] transition-colors"
              >
                Log in
              </button>
            </p>
          </motion.footer>
        </motion.div>
      </main>
    </div>
  );
}
