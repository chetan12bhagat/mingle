"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Heart, Lock, Mail, User, Calendar, ArrowRight, ShieldCheck, AlertCircle } from "lucide-react";
import { calculateAge } from "@/lib/utils";

export default function RegisterPage() {
  const router = useRouter();
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (!firstName || !email || !password || !dateOfBirth) {
        throw new Error("Please fill in all required fields.");
      }

      if (!agreeTerms) {
        throw new Error("You must agree to the Terms of Service and Community Guidelines.");
      }

      // Strict client-side check
      const clientAge = calculateAge(dateOfBirth);
      if (clientAge < 18) {
        throw new Error("You must be at least 18 years old to join Mingle.");
      }

      // Mandatory Server-Side Age Check
      const ageRes = await fetch("/api/auth/age-check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dateOfBirth }),
      });

      const ageData = await ageRes.json();
      if (!ageRes.ok || !ageData.eligible) {
        throw new Error(ageData.error || "Strict 18+ eligibility validation failed.");
      }

      // Store initial user and redirect to multi-step onboarding
      localStorage.setItem("mingle_auth_user", JSON.stringify({
        email,
        name: firstName,
        dateOfBirth,
        age: ageData.age,
        isLoggedIn: true,
      }));

      router.push("/onboarding");
    } catch (err: any) {
      setError(err.message || "Failed to register. Please check your information.");
    } finally {
      setLoading(false);
    }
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
          Create your account
        </h2>
        <p className="text-sm text-charcoal-600">
          Begin your journey to genuine, intentional connection.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4">
        <div className="bg-white py-8 px-6 sm:px-10 rounded-4xl border border-burgundy-200/60 shadow-editorial space-y-6">
          <div className="flex items-center gap-2 p-3 bg-burgundy-50 border border-burgundy-200 text-burgundy-800 rounded-2xl text-xs">
            <ShieldCheck className="w-4 h-4 text-burgundy-700 shrink-0" />
            <span>Strictly 18+ community. Age is securely verified on our servers.</span>
          </div>

          {error && (
            <div className="flex items-start gap-2 p-3.5 bg-red-50 border border-red-200 text-red-700 rounded-2xl text-xs font-medium">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
                First Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-charcoal-400">
                  <User className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="e.g. Maya"
                  className="w-full pl-10 pr-4 py-3 bg-cream-50 border border-burgundy-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-burgundy-700/20"
                />
              </div>
            </div>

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
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
                Date of Birth (Must be 18+)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-charcoal-400">
                  <Calendar className="w-4 h-4" />
                </div>
                <input
                  type="date"
                  required
                  value={dateOfBirth}
                  onChange={(e) => setDateOfBirth(e.target.value)}
                  max={new Date().toISOString().split("T")[0]}
                  className="w-full pl-10 pr-4 py-3 bg-cream-50 border border-burgundy-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-burgundy-700/20"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-charcoal-400">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type="password"
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 8 characters"
                  className="w-full pl-10 pr-4 py-3 bg-cream-50 border border-burgundy-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-burgundy-700/20"
                />
              </div>
            </div>

            <div className="flex items-start gap-3 pt-2">
              <input
                id="terms"
                type="checkbox"
                required
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                className="w-4 h-4 text-burgundy-700 rounded border-burgundy-300 focus:ring-burgundy-700 mt-0.5"
              />
              <label htmlFor="terms" className="text-xs text-charcoal-600 leading-snug">
                I certify that I am at least 18 years of age and agree to Mingle's{" "}
                <Link href="/terms" className="text-burgundy-700 underline">Terms of Service</Link>,{" "}
                <Link href="/privacy" className="text-burgundy-700 underline">Privacy Policy</Link>, and{" "}
                <Link href="/guidelines" className="text-burgundy-700 underline">Community Guidelines</Link>.
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-burgundy-700 hover:bg-burgundy-800 text-white font-medium rounded-2xl shadow-md transition-all flex items-center justify-center gap-2 text-sm disabled:opacity-50 pt-3"
            >
              {loading ? "Verifying Eligibility..." : "Continue to Onboarding"}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <p className="text-center text-xs text-charcoal-600">
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-burgundy-700 hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
