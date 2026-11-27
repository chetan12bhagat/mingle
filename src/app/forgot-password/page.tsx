"use client";

import Link from "next/link";
import { useState } from "react";
import { Heart, Mail, ArrowRight, CheckCircle2 } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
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
          Reset password
        </h2>
        <p className="text-sm text-charcoal-600">
          We will send secure instructions to reset your password.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4">
        <div className="bg-white py-8 px-6 sm:px-10 rounded-4xl border border-burgundy-200/60 shadow-editorial space-y-6">
          {sent ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-14 h-14 bg-burgundy-50 text-burgundy-700 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="font-editorial text-xl font-bold text-charcoal-900">Check your inbox</h3>
              <p className="text-xs text-charcoal-600 leading-relaxed">
                If an account exists for <strong>{email}</strong>, you will receive a secure password reset link shortly.
              </p>
              <Link
                href="/login"
                className="inline-block mt-4 text-xs font-semibold text-burgundy-700 hover:underline"
              >
                Return to Login
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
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

              <button
                type="submit"
                className="w-full py-3.5 bg-burgundy-700 hover:bg-burgundy-800 text-white font-medium rounded-2xl shadow-md transition-all flex items-center justify-center gap-2 text-sm"
              >
                Send Reset Link
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-center pt-2">
                <Link href="/login" className="text-xs text-charcoal-600 hover:text-burgundy-700">
                  Remember your password? Sign in
                </Link>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
