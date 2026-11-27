"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Heart, Lock, Mail, ArrowRight, ShieldCheck, Phone, CheckCircle2 } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [authMode, setAuthMode] = useState<"password" | "otp">("password");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePasswordLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Simulate/Trigger login, persist session, redirect to discover or onboarding
      if (!email || !password) {
        throw new Error("Please enter both email and password.");
      }

      // Store demo active user in localStorage for instant frontend flow
      localStorage.setItem("mingle_auth_user", JSON.stringify({
        email,
        name: "Dev",
        isLoggedIn: true,
      }));

      router.push("/discover");
    } catch (err: any) {
      setError(err.message || "Failed to sign in. Please verify your credentials.");
    } finally {
      setLoading(false);
    }
  };

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone || phone.length < 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }
    setError(null);
    setOtpSent(true);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp !== "123456" && otp.length < 4) {
      setError("Please enter the 6-digit OTP sent to your phone (Demo code: 123456).");
      return;
    }
    localStorage.setItem("mingle_auth_user", JSON.stringify({
      phone,
      name: "Dev",
      isLoggedIn: true,
    }));
    router.push("/discover");
  };

  return (
    <div className="min-h-screen bg-cream-100 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center space-y-3">
        <Link href="/" className="inline-flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-full bg-burgundy-700 flex items-center justify-center text-white shadow-md">
            <Heart className="w-5 h-5 fill-rose-soft text-rose-soft" />
          </div>
          <span className="font-editorial text-3xl font-bold tracking-tight text-burgundy-700">
            MINGLE
          </span>
        </Link>
        <h2 className="font-editorial text-3xl font-bold text-charcoal-900">
          Welcome back
        </h2>
        <p className="text-sm text-charcoal-600">
          Sign in to connect with someone who gets you.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4">
        <div className="bg-white py-8 px-6 sm:px-10 rounded-4xl border border-burgundy-200/60 shadow-editorial space-y-6">
          {/* Auth mode toggle */}
          <div className="grid grid-cols-2 p-1 bg-cream-100 rounded-2xl border border-burgundy-200/40 text-xs font-semibold">
            <button
              type="button"
              onClick={() => { setAuthMode("password"); setError(null); }}
              className={`py-2 rounded-xl transition-all ${
                authMode === "password"
                  ? "bg-white text-burgundy-700 shadow-sm"
                  : "text-charcoal-600 hover:text-charcoal-900"
              }`}
            >
              Email & Password
            </button>
            <button
              type="button"
              onClick={() => { setAuthMode("otp"); setError(null); }}
              className={`py-2 rounded-xl transition-all ${
                authMode === "otp"
                  ? "bg-white text-burgundy-700 shadow-sm"
                  : "text-charcoal-600 hover:text-charcoal-900"
              }`}
            >
              Phone & OTP
            </button>
          </div>

          {error && (
            <div className="p-3.5 bg-red-50 border border-red-200 text-red-700 rounded-2xl text-xs font-medium">
              {error}
            </div>
          )}

          {authMode === "password" ? (
            <form onSubmit={handlePasswordLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-charcoal-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full pl-10 pr-4 py-3 bg-cream-50 border border-burgundy-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-burgundy-700/20"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700">
                    Password
                  </label>
                  <Link
                    href="/forgot-password"
                    className="text-xs text-burgundy-700 hover:underline font-medium"
                  >
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-charcoal-400">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-3 bg-cream-50 border border-burgundy-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-burgundy-700/20"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 bg-burgundy-700 hover:bg-burgundy-800 text-white font-medium rounded-2xl shadow-md transition-all flex items-center justify-center gap-2 text-sm disabled:opacity-50"
              >
                {loading ? "Signing in..." : "Sign In to Mingle"}
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <div>
              {!otpSent ? (
                <form onSubmit={handleSendOtp} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
                      Phone Number (India / Global)
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-charcoal-400">
                        <Phone className="w-4 h-4" />
                      </div>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full pl-10 pr-4 py-3 bg-cream-50 border border-burgundy-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-burgundy-700/20"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-burgundy-700 hover:bg-burgundy-800 text-white font-medium rounded-2xl shadow-md transition-all text-sm"
                  >
                    Send One-Time Code
                  </button>
                </form>
              ) : (
                <form onSubmit={handleVerifyOtp} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
                      Enter 6-Digit OTP (Demo: 123456)
                    </label>
                    <input
                      type="text"
                      maxLength={6}
                      required
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      placeholder="123456"
                      className="w-full px-4 py-3 text-center tracking-widest font-mono text-lg bg-cream-50 border border-burgundy-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-burgundy-700/20"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-burgundy-700 hover:bg-burgundy-800 text-white font-medium rounded-2xl shadow-md transition-all text-sm"
                  >
                    Verify & Enter
                  </button>

                  <button
                    type="button"
                    onClick={() => setOtpSent(false)}
                    className="w-full text-center text-xs text-charcoal-500 hover:text-burgundy-700"
                  >
                    Change phone number
                  </button>
                </form>
              )}
            </div>
          )}

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-cream-300" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-3 text-charcoal-400">Or continue with</span>
            </div>
          </div>

          {/* Social OAuth */}
          <button
            type="button"
            onClick={() => {
              localStorage.setItem("mingle_auth_user", JSON.stringify({ email: "google.user@mingle.dating", name: "Dev", isLoggedIn: true }));
              router.push("/discover");
            }}
            className="w-full py-3 bg-cream-50 hover:bg-cream-100 border border-burgundy-200/60 rounded-2xl text-xs font-semibold text-charcoal-800 transition-all flex items-center justify-center gap-2.5"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            Sign in with Google
          </button>

          <p className="text-center text-xs text-charcoal-600">
            Don't have an account?{" "}
            <Link href="/register" className="font-semibold text-burgundy-700 hover:underline">
              Join Mingle today
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
