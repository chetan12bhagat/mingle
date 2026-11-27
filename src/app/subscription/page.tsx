"use client";

import { useState } from "react";
import ProtectedAppLayout from "@/components/layout/DashboardShell";
import { MOCK_SUBSCRIPTION_PLANS } from "@/lib/supabase/mock-data";
import { dbService } from "@/lib/db-client";
import { SubscriptionTier } from "@/types";
import { Check, Sparkles, ShieldCheck, Heart, CreditCard, ArrowRight } from "lucide-react";
import confetti from "canvas-confetti";

export default function SubscriptionPage() {
  const [currentTier, setCurrentTier] = useState<SubscriptionTier>(dbService.getCurrentTier());
  const [currency, setCurrency] = useState<"INR" | "USD">("INR");
  const [selectedPlan, setSelectedPlan] = useState<string>("plus");
  const [processing, setProcessing] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleCheckout = (tier: SubscriptionTier) => {
    setProcessing(true);

    // Simulate Payment Gateway (Razorpay for INR, Stripe for USD)
    setTimeout(() => {
      dbService.setSubscriptionTier(tier);
      setCurrentTier(tier);
      setProcessing(false);
      setSuccessMessage(`Congratulations! Your account has been upgraded to ${tier === 'plus' ? 'Mingle Plus' : 'Mingle Premium'}.`);
      confetti({ particleCount: 100, spread: 80 });
      setTimeout(() => setSuccessMessage(null), 5000);
    }, 1200);
  };

  return (
    <ProtectedAppLayout>
      <div className="max-w-5xl mx-auto px-4 py-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-widest font-semibold text-burgundy-700 bg-burgundy-50 px-3 py-1 rounded-full border border-burgundy-200">
            Membership Options
          </span>
          <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-charcoal-900 leading-tight">
            Elevate your romantic possibilities
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-600">
            Unlock higher intentional daily likes, full visibility into incoming admiration, and incognito controls.
          </p>

          {/* Currency Toggle */}
          <div className="inline-flex p-1 bg-cream-200 rounded-full border border-burgundy-200/60 text-xs font-semibold mt-2">
            <button
              onClick={() => setCurrency("INR")}
              className={`px-4 py-1.5 rounded-full transition-all ${
                currency === "INR" ? "bg-burgundy-700 text-white shadow-sm" : "text-charcoal-700"
              }`}
            >
              India (INR ₹)
            </button>
            <button
              onClick={() => setCurrency("USD")}
              className={`px-4 py-1.5 rounded-full transition-all ${
                currency === "USD" ? "bg-burgundy-700 text-white shadow-sm" : "text-charcoal-700"
              }`}
            >
              International (USD $)
            </button>
          </div>
        </div>

        {successMessage && (
          <div className="p-4 bg-burgundy-700 text-white rounded-3xl text-center text-xs font-semibold animate-in fade-in">
            {successMessage}
          </div>
        )}

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {MOCK_SUBSCRIPTION_PLANS.map((plan) => {
            const isCurrent = currentTier === plan.code;
            const isPopular = plan.code === "plus";
            const price = currency === "INR" ? `₹${plan.price_inr}` : `$${plan.price_usd}`;

            return (
              <div
                key={plan.id}
                className={`bg-white rounded-4xl p-6 sm:p-8 border flex flex-col justify-between transition-all relative ${
                  isPopular
                    ? "border-burgundy-700 shadow-editorial ring-2 ring-burgundy-700/20"
                    : "border-burgundy-200/60 shadow-sm"
                }`}
              >
                {isPopular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-burgundy-700 text-white text-[10px] uppercase font-bold tracking-wider px-3 py-1 rounded-full shadow-md">
                    Most Popular Choice
                  </span>
                )}

                <div className="space-y-4">
                  <div>
                    <h3 className="font-editorial text-2xl font-bold text-charcoal-900">{plan.name}</h3>
                    <div className="mt-3 flex items-baseline gap-1">
                      <span className="font-editorial text-4xl font-bold text-burgundy-800">{price}</span>
                      {plan.price_inr > 0 && <span className="text-xs text-charcoal-500">/ month</span>}
                    </div>
                  </div>

                  <p className="text-xs text-charcoal-600">
                    {plan.code === "free"
                      ? "Essential intentional dating tools for authentic connection."
                      : plan.code === "plus"
                      ? "Paced power features to see who admires you and send more notes."
                      : "The ultimate discretion, unlimited compliments, and curated picks."}
                  </p>

                  <div className="pt-4 border-t border-cream-200 space-y-2.5">
                    {plan.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-charcoal-700">
                        <Check className="w-4 h-4 text-burgundy-700 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-8">
                  {isCurrent ? (
                    <button
                      disabled
                      className="w-full py-3 bg-cream-200 text-charcoal-600 rounded-2xl text-xs font-semibold cursor-default"
                    >
                      Active Plan
                    </button>
                  ) : (
                    <button
                      onClick={() => handleCheckout(plan.code)}
                      disabled={processing}
                      className={`w-full py-3 rounded-2xl text-xs font-semibold shadow-md transition-all flex items-center justify-center gap-2 ${
                        isPopular
                          ? "bg-burgundy-700 hover:bg-burgundy-800 text-white"
                          : "bg-cream-200 hover:bg-cream-300 text-charcoal-900 border border-burgundy-200"
                      }`}
                    >
                      {processing ? "Processing..." : `Choose ${plan.name}`}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Security / Guarantee Callout */}
        <div className="p-6 bg-cream-200/60 rounded-3xl border border-burgundy-200/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-charcoal-600">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-burgundy-700 shrink-0" />
            <span>Secure 256-bit encryption. Handled via Razorpay (India) & Stripe. Cancel anytime in one tap.</span>
          </div>
          <span className="font-semibold text-burgundy-800">Auto-renews monthly</span>
        </div>
      </div>
    </ProtectedAppLayout>
  );
}
