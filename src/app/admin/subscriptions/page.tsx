"use client";

import { useState } from "react";
import { CreditCard, Save, CheckCircle2 } from "lucide-react";

export default function AdminSubscriptionsPage() {
  const [plans, setPlans] = useState([
    {
      code: "plus",
      name: "Mingle Plus",
      price_inr: 349,
      price_usd: 4.99,
      daily_likes: 25,
      active_subscribers: 1420
    },
    {
      code: "premium",
      name: "Mingle Premium",
      price_inr: 699,
      price_usd: 8.99,
      daily_likes: 9999,
      active_subscribers: 730
    }
  ]);

  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="font-editorial text-3xl font-bold text-white">
          Subscription Management & Pricing
        </h1>
        <p className="text-xs text-charcoal-400 mt-0.5">
          Configure tier pricing for domestic (INR) and international (USD) members.
        </p>
      </div>

      {saved && (
        <div className="p-3 bg-burgundy-900/60 border border-burgundy-700 text-rose-200 rounded-2xl text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          Pricing rules updated and applied to checkout sessions.
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        {plans.map((p, idx) => (
          <div key={p.code} className="bg-charcoal-900 border border-charcoal-800 p-6 rounded-3xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-charcoal-800">
              <h3 className="font-editorial text-xl font-bold text-white">{p.name}</h3>
              <span className="text-xs text-rose-300 font-semibold">{p.active_subscribers.toLocaleString()} Active Subscribers</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-[11px] font-semibold uppercase text-charcoal-400 mb-1">
                  Monthly Price (INR ₹)
                </label>
                <input
                  type="number"
                  value={p.price_inr}
                  onChange={(e) => {
                    const updated = [...plans];
                    updated[idx].price_inr = Number(e.target.value);
                    setPlans(updated);
                  }}
                  className="w-full px-4 py-2.5 bg-charcoal-950 border border-charcoal-700 rounded-xl text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase text-charcoal-400 mb-1">
                  Monthly Price (USD $)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={p.price_usd}
                  onChange={(e) => {
                    const updated = [...plans];
                    updated[idx].price_usd = Number(e.target.value);
                    setPlans(updated);
                  }}
                  className="w-full px-4 py-2.5 bg-charcoal-950 border border-charcoal-700 rounded-xl text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase text-charcoal-400 mb-1">
                  Daily Likes Limit
                </label>
                <input
                  type="number"
                  value={p.daily_likes}
                  onChange={(e) => {
                    const updated = [...plans];
                    updated[idx].daily_likes = Number(e.target.value);
                    setPlans(updated);
                  }}
                  className="w-full px-4 py-2.5 bg-charcoal-950 border border-charcoal-700 rounded-xl text-xs text-white"
                />
              </div>
            </div>
          </div>
        ))}

        <button
          type="submit"
          className="px-6 py-3 bg-burgundy-700 hover:bg-burgundy-800 text-white rounded-2xl text-xs font-semibold shadow-md flex items-center gap-2"
        >
          <Save className="w-4 h-4" />
          Update Membership Parameters
        </button>
      </form>
    </div>
  );
}
