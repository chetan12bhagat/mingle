"use client";

import { useState } from "react";
import Link from "next/link";
import ProtectedAppLayout from "@/components/layout/DashboardShell";
import { CURRENT_USER_MOCK, MOCK_PROMPTS } from "@/lib/supabase/mock-data";
import { ArrowLeft, Save, CheckCircle2 } from "lucide-react";

export default function EditProfilePage() {
  const [profile, setProfile] = useState(CURRENT_USER_MOCK);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <ProtectedAppLayout>
      <div className="max-w-2xl mx-auto px-4 py-8 space-y-6">
        <div className="flex items-center justify-between">
          <Link
            href="/profile"
            className="flex items-center gap-1.5 text-xs font-semibold text-burgundy-700 hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Profile
          </Link>
          <h1 className="font-editorial text-2xl font-bold text-charcoal-900">
            Edit Profile
          </h1>
        </div>

        {saved && (
          <div className="p-3 bg-green-50 border border-green-200 text-green-800 rounded-2xl text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            Profile updates saved successfully.
          </div>
        )}

        <form onSubmit={handleSave} className="bg-white p-6 sm:p-8 rounded-4xl border border-burgundy-200 space-y-6 shadow-sm">
          <div>
            <label className="block text-xs font-semibold uppercase text-charcoal-700 mb-1.5">
              Profession / Occupation
            </label>
            <input
              type="text"
              value={profile.profession}
              onChange={(e) => setProfile({ ...profile, profession: e.target.value })}
              className="w-full px-4 py-3 bg-cream-50 border border-burgundy-200 rounded-2xl text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-charcoal-700 mb-1.5">
              Education / Alma Mater
            </label>
            <input
              type="text"
              value={profile.education}
              onChange={(e) => setProfile({ ...profile, education: e.target.value })}
              className="w-full px-4 py-3 bg-cream-50 border border-burgundy-200 rounded-2xl text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-charcoal-700 mb-1.5">
              Neighborhood & City
            </label>
            <input
              type="text"
              value={profile.city}
              onChange={(e) => setProfile({ ...profile, city: e.target.value })}
              className="w-full px-4 py-3 bg-cream-50 border border-burgundy-200 rounded-2xl text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-charcoal-700 mb-1.5">
              Bio / Short Summary
            </label>
            <textarea
              rows={3}
              value={profile.bio}
              onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
              className="w-full px-4 py-3 bg-cream-50 border border-burgundy-200 rounded-2xl text-xs"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-burgundy-700 hover:bg-burgundy-800 text-white rounded-2xl text-xs font-semibold shadow-md flex items-center justify-center gap-2"
          >
            <Save className="w-4 h-4" />
            Save Profile Changes
          </button>
        </form>
      </div>
    </ProtectedAppLayout>
  );
}
