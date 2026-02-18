import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, Shield, Loader2, AlertCircle, ChevronRight } from "lucide-react";
import { useAuth, MOCK_USERS } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";

/* ── Credential helper shown only in dev ── */
function DevCredentialHint() {
  const [open, setOpen] = useState(false);
  return (
    <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50 dark:border-amber-800/40 dark:bg-amber-900/20 text-xs">
      <button
        onClick={() => setOpen((p) => !p)}
        className="w-full flex items-center justify-between px-3 py-2 text-amber-700 dark:text-amber-400 font-medium"
      >
        <span>🔑 Dev Test Credentials</span>
        <ChevronRight size={13} className={cn("transition-transform", open && "rotate-90")} />
      </button>
      {open && (
        <div className="border-t border-amber-200 dark:border-amber-800/40 px-3 py-2 space-y-1.5">
          {MOCK_USERS.map((u) => (
            <div key={u.id} className="flex items-center justify-between gap-2">
              <span className="text-amber-800 dark:text-amber-300 font-semibold w-36 truncate">{u.roleLabel}</span>
              <span className="text-amber-700 dark:text-amber-400 truncate flex-1">{u.email}</span>
              <span className="font-mono text-amber-900 dark:text-amber-200 bg-amber-100 dark:bg-amber-800/40 px-1 rounded">{u.password}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) return;
    setError(null);
    setLoading(true);
    const result = await login(email.trim(), password, remember);
    setLoading(false);
    if (result.success) {
      navigate("/", { replace: true });
    } else {
      setError(result.error ?? "Authentication failed.");
    }
  };

  return (
    <div className="min-h-screen flex bg-background">
      {/* ── Left Brand Panel ── */}
      <div
        className="hidden lg:flex lg:w-[45%] xl:w-[40%] flex-col justify-between p-10 xl:p-14 relative overflow-hidden"
        style={{ background: "linear-gradient(145deg, hsl(240 62% 18%) 0%, hsl(240 55% 30%) 60%, hsl(22 83% 35%) 100%)" }}
      >
        {/* Decorative circles */}
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full opacity-10"
          style={{ background: "hsl(22 83% 49%)" }} />
        <div className="absolute -bottom-32 -left-16 w-96 h-96 rounded-full opacity-10"
          style={{ background: "hsl(240 62% 60%)" }} />
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-40 h-40 rounded-full opacity-5"
          style={{ background: "white" }} />

        {/* Logo */}
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center"
              style={{ background: "hsl(22 83% 49%)" }}>
              <Shield size={22} className="text-white" />
            </div>
            <div>
              <div className="flex items-baseline gap-0.5">
                <span className="text-white font-black text-2xl leading-none tracking-tight">Niyam</span>
                <span className="font-black text-2xl leading-none tracking-tight" style={{ color: "hsl(22 83% 70%)" }}>IQ</span>
              </div>
              <p className="text-white/50 text-2xs font-medium uppercase tracking-[0.15em] mt-0.5 leading-none">
                Compliance Suite
              </p>
            </div>
          </div>

          <h1 className="text-white text-3xl xl:text-4xl font-black leading-tight max-w-sm">
            AI-First Compliance Intelligence
          </h1>
          <p className="text-white/65 mt-4 text-base leading-relaxed max-w-xs">
            Purpose-built for Indian BFSI institutions — Banks, NBFCs, Insurance, Stockbrokers & Mutual Funds.
          </p>
        </div>

        {/* Feature list */}
        <div className="relative z-10 space-y-3">
          {[
            { icon: "🛡️", label: "AML & Transaction Monitoring" },
            { icon: "🔍", label: "Name Screening & Risk Rating" },
            { icon: "📋", label: "STR / CTR Filing & KYC" },
            { icon: "⚖️", label: "Insider Trading (PIT) Compliance" },
            { icon: "🏛️", label: "FATCA / CRS / NESL Operations" },
          ].map((f) => (
            <div key={f.label} className="flex items-center gap-3">
              <span className="text-lg leading-none">{f.icon}</span>
              <span className="text-white/75 text-sm font-medium">{f.label}</span>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="relative z-10">
          <div className="border-t border-white/10 pt-4">
            <p className="text-white/35 text-xs">
              © 2025 NiyamIQ Technologies Pvt. Ltd. · FIU-IND Compliant · IRDAI Ready
            </p>
          </div>
        </div>
      </div>

      {/* ── Right: Login Form ── */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="flex lg:hidden items-center gap-3 mb-8">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center"
              style={{ background: "hsl(240 62% 26%)" }}>
              <Shield size={18} className="text-white" />
            </div>
            <div className="flex items-baseline gap-0.5">
              <span className="font-black text-xl leading-none tracking-tight" style={{ color: "hsl(240 62% 26%)" }}>Niyam</span>
              <span className="font-black text-xl leading-none tracking-tight" style={{ color: "hsl(22 83% 49%)" }}>IQ</span>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl font-black text-foreground tracking-tight">
              Sign in to NiyamIQ
            </h2>
            <p className="text-muted-foreground mt-2 text-sm">
              Enter your corporate credentials to access your compliance workspace.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            {/* Error banner */}
            {error && (
              <div className="flex items-start gap-3 p-3 rounded-lg bg-destructive/10 border border-destructive/30 text-destructive text-sm animate-fade-in">
                <AlertCircle size={16} className="mt-0.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Email */}
            <div className="space-y-1.5">
              <label htmlFor="email" className="block text-sm font-semibold text-foreground">
                Corporate Email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="username"
                placeholder="you@institution.in"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
                onKeyDown={(e) => e.key === "Enter" && passwordRef.current?.focus()}
                className={cn(
                  "w-full h-11 px-3.5 rounded-lg border bg-background text-foreground text-sm",
                  "placeholder:text-muted-foreground/60",
                  "focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary",
                  "transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
                  "border-border"
                )}
              />
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label htmlFor="password" className="block text-sm font-semibold text-foreground">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  ref={passwordRef}
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={loading}
                  className={cn(
                    "w-full h-11 pl-3.5 pr-11 rounded-lg border bg-background text-foreground text-sm",
                    "placeholder:text-muted-foreground/60",
                    "focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary",
                    "transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
                    "border-border"
                  )}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  tabIndex={-1}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            {/* Remember device */}
            <div className="flex items-center gap-2.5">
              <input
                id="remember"
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                disabled={loading}
                className="w-4 h-4 rounded accent-primary cursor-pointer"
              />
              <label htmlFor="remember" className="text-sm text-muted-foreground cursor-pointer select-none">
                Remember this device
              </label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading || !email || !password}
              className={cn(
                "w-full h-11 rounded-lg text-sm font-bold text-white transition-all",
                "flex items-center justify-center gap-2",
                "disabled:opacity-50 disabled:cursor-not-allowed",
                "focus:outline-none focus:ring-2 focus:ring-primary/40 focus:ring-offset-2"
              )}
              style={{
                background: loading || !email || !password
                  ? "hsl(240 62% 26% / 0.6)"
                  : "linear-gradient(135deg, hsl(240 62% 26%) 0%, hsl(240 55% 38%) 100%)",
              }}
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  <span>Authenticating…</span>
                </>
              ) : (
                "Sign In to NiyamIQ"
              )}
            </button>
          </form>

          {/* Contact admin */}
          <p className="text-center text-xs text-muted-foreground mt-5">
            Access issues?{" "}
            <button className="font-semibold underline underline-offset-2 hover:text-foreground transition-colors">
              Contact your administrator
            </button>
          </p>

          {/* Dev credentials */}
          <DevCredentialHint />
        </div>
      </div>
    </div>
  );
}
