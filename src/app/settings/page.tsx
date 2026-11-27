"use client";

import { useState } from "react";
import ProtectedAppLayout from "@/components/layout/DashboardShell";
import { Lock, Eye, Download, Trash2, Bell, ShieldCheck, CheckCircle2 } from "lucide-react";

export default function SettingsPage() {
  const [incognito, setIncognito] = useState(false);
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [inAppNotifs, setInAppNotifs] = useState(true);
  const [paused, setPaused] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleExportData = () => {
    setMessage("Your data export bundle has been queued and will be emailed within 24 hours.");
    setTimeout(() => setMessage(null), 3000);
  };

  const handlePauseAccount = () => {
    setPaused(!paused);
    setMessage(!paused ? "Your profile has been hidden from new discovery feeds." : "Your profile is active in discovery again.");
    setTimeout(() => setMessage(null), 3000);
  };

  return (
    <ProtectedAppLayout>
      <div className="max-w-2xl mx-auto px-4 py-8 space-y-6">
        <div>
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-charcoal-900">
            Account Settings
          </h1>
          <p className="text-xs text-charcoal-600 mt-1">
            Privacy controls, notifications, data sovereignty, and security.
          </p>
        </div>

        {message && (
          <div className="p-3 bg-burgundy-50 border border-burgundy-200 text-burgundy-800 rounded-2xl text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            {message}
          </div>
        )}

        <div className="bg-white p-6 sm:p-8 rounded-4xl border border-burgundy-200 space-y-6 shadow-sm">
          {/* Privacy Controls */}
          <div className="space-y-4">
            <h3 className="font-editorial text-lg font-bold text-charcoal-900">Privacy & Visibility</h3>

            <div className="flex items-center justify-between py-2 border-b border-cream-200">
              <div>
                <p className="text-xs font-semibold text-charcoal-800">Pause Discovery</p>
                <p className="text-[11px] text-charcoal-500">Temporarily hide your profile from new recommendations while keeping matches.</p>
              </div>
              <input
                type="checkbox"
                checked={paused}
                onChange={handlePauseAccount}
                className="w-4 h-4 text-burgundy-700 rounded"
              />
            </div>

            <div className="flex items-center justify-between py-2 border-b border-cream-200">
              <div>
                <p className="text-xs font-semibold text-charcoal-800">Incognito Mode (Premium)</p>
                <p className="text-[11px] text-charcoal-500">Only people you explicitly like can ever view your profile.</p>
              </div>
              <input
                type="checkbox"
                checked={incognito}
                onChange={(e) => setIncognito(e.target.checked)}
                className="w-4 h-4 text-burgundy-700 rounded"
              />
            </div>
          </div>

          {/* Notifications */}
          <div className="space-y-4 pt-2">
            <h3 className="font-editorial text-lg font-bold text-charcoal-900">Notification Preferences</h3>

            <div className="flex items-center justify-between py-2 border-b border-cream-200">
              <div>
                <p className="text-xs font-semibold text-charcoal-800">In-App Alerts</p>
                <p className="text-[11px] text-charcoal-500">Instant notification badges for new likes and incoming messages.</p>
              </div>
              <input
                type="checkbox"
                checked={inAppNotifs}
                onChange={(e) => setInAppNotifs(e.target.checked)}
                className="w-4 h-4 text-burgundy-700 rounded"
              />
            </div>

            <div className="flex items-center justify-between py-2 border-b border-cream-200">
              <div>
                <p className="text-xs font-semibold text-charcoal-800">Email Digest</p>
                <p className="text-[11px] text-charcoal-500">Weekly curated highlights and account safety updates.</p>
              </div>
              <input
                type="checkbox"
                checked={emailNotifs}
                onChange={(e) => setEmailNotifs(e.target.checked)}
                className="w-4 h-4 text-burgundy-700 rounded"
              />
            </div>
          </div>

          {/* Data Sovereignty */}
          <div className="space-y-4 pt-2">
            <h3 className="font-editorial text-lg font-bold text-charcoal-900">Data Sovereignty & Legal</h3>

            <button
              type="button"
              onClick={handleExportData}
              className="w-full py-2.5 px-4 bg-cream-50 hover:bg-cream-100 border border-burgundy-200 rounded-2xl text-xs font-semibold text-charcoal-800 flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
              Download My Personal Data Export (JSON)
            </button>

            <button
              type="button"
              onClick={() => alert("To permanently delete your account and all associated messages/photos, please confirm with our member safety team.")}
              className="w-full py-2.5 px-4 bg-red-50 hover:bg-red-100 border border-red-200 rounded-2xl text-xs font-semibold text-red-700 flex items-center justify-center gap-2"
            >
              <Trash2 className="w-4 h-4" />
              Permanently Delete Account
            </button>
          </div>
        </div>
      </div>
    </ProtectedAppLayout>
  );
}
