"use client";

import { useState } from "react";
import ProtectedAppLayout from "@/components/layout/DashboardShell";
import { SlidersHorizontal, Save, CheckCircle2 } from "lucide-react";

export default function PreferencesPage() {
  const [minAge, setMinAge] = useState(23);
  const [maxAge, setMaxAge] = useState(32);
  const [maxDistance, setMaxDistance] = useState(30);
  const [intent, setIntent] = useState("long_term");
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <ProtectedAppLayout>
      <div className="max-w-2xl mx-auto px-4 py-8 space-y-6">
        <div>
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-charcoal-900">
            Discovery Preferences
          </h1>
          <p className="text-xs text-charcoal-600 mt-1">
            Configure the parameters for compatible profiles in your recommendation feed.
          </p>
        </div>

        {saved && (
          <div className="p-3 bg-green-50 border border-green-200 text-green-800 rounded-2xl text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            Preferences updated. Your Discover feed will refresh accordingly.
          </div>
        )}

        <form onSubmit={handleSave} className="bg-white p-6 sm:p-8 rounded-4xl border border-burgundy-200 space-y-6 shadow-sm">
          <div>
            <div className="flex justify-between text-xs font-semibold text-charcoal-800 mb-1.5">
              <span>Age Range</span>
              <span className="text-burgundy-700">{minAge} – {maxAge} years old</span>
            </div>
            <div className="flex gap-4">
              <input
                type="range"
                min={18}
                max={55}
                value={minAge}
                onChange={(e) => setMinAge(Number(e.target.value))}
                className="w-full accent-burgundy-700"
              />
              <input
                type="range"
                min={18}
                max={55}
                value={maxAge}
                onChange={(e) => setMaxAge(Number(e.target.value))}
                className="w-full accent-burgundy-700"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold text-charcoal-800 mb-1.5">
              <span>Maximum Match Distance Radius</span>
              <span className="font-bold text-burgundy-700 bg-burgundy-50 px-2.5 py-0.5 rounded-full border border-burgundy-200">
                {maxDistance} km radius
              </span>
            </div>
            <input
              type="range"
              min={5}
              max={100}
              step={5}
              value={maxDistance}
              onChange={(e) => setMaxDistance(Number(e.target.value))}
              className="w-full accent-burgundy-700"
            />
            <div className="flex justify-between text-[10px] text-charcoal-400 mt-1">
              <span>5 km (Local)</span>
              <span className="font-bold text-burgundy-800">30 km (Standard)</span>
              <span>100 km (Regional)</span>
            </div>
            <p className="text-[11px] text-charcoal-500 mt-1.5">
              Optimal 30 km radius ensures matches are close enough for genuine real-world dates.
            </p>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-charcoal-700 mb-1.5">
              Relationship Goal
            </label>
            <select
              value={intent}
              onChange={(e) => setIntent(e.target.value)}
              className="w-full p-3 bg-cream-50 border border-burgundy-200 rounded-2xl text-xs"
            >
              <option value="long_term">Long-Term Relationship</option>
              <option value="life_partner">Life Partner / Marriage</option>
              <option value="dating">Dating with Intent</option>
              <option value="friendship">Meaningful Friendship</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-burgundy-700 hover:bg-burgundy-800 text-white rounded-2xl text-xs font-semibold shadow-md flex items-center justify-center gap-2"
          >
            <Save className="w-4 h-4" />
            Save Preferences
          </button>
        </form>
      </div>
    </ProtectedAppLayout>
  );
}
