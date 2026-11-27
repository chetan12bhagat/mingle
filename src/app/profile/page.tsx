"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import ProtectedAppLayout from "@/components/layout/DashboardShell";
import { CURRENT_USER_MOCK } from "@/lib/supabase/mock-data";
import { 
  Edit3, 
  MapPin, 
  Briefcase, 
  GraduationCap, 
  Heart, 
  ShieldCheck, 
  Settings, 
  Sparkles,
  Eye
} from "lucide-react";

export default function MyProfilePage() {
  const profile = CURRENT_USER_MOCK;

  return (
    <ProtectedAppLayout>
      <div className="max-w-3xl mx-auto px-4 py-8 space-y-8">
        {/* Profile Header Card */}
        <div className="bg-white rounded-4xl border border-burgundy-200/70 p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
            <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-3xl overflow-hidden border-2 border-burgundy-200 shadow-md">
              <Image
                src={profile.photos[0]?.photo_url || "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=600"}
                alt={profile.first_name}
                fill
                className="object-cover"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-charcoal-900">
                  {profile.first_name}, {profile.age}
                </h1>
                <span className="p-1 rounded-full bg-burgundy-50 text-burgundy-700" title="Verified Member">
                  <ShieldCheck className="w-4 h-4" />
                </span>
              </div>

              <p className="text-xs text-charcoal-600 flex items-center justify-center sm:justify-start gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-burgundy-700" />
                {profile.city}
              </p>

              <p className="text-xs text-charcoal-600 flex items-center justify-center sm:justify-start gap-1.5">
                <Briefcase className="w-3.5 h-3.5 text-burgundy-700" />
                {profile.profession}
              </p>

              <div className="pt-1">
                <span className="inline-block px-3 py-1 rounded-full text-[10px] font-semibold bg-burgundy-50 text-burgundy-800 border border-burgundy-200">
                  Seeking Long-Term Partnership
                </span>
              </div>
            </div>
          </div>

          <Link
            href="/profile/edit"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-burgundy-700 hover:bg-burgundy-800 text-white text-xs font-semibold shadow-sm transition-all"
          >
            <Edit3 className="w-3.5 h-3.5" />
            Edit Profile
          </Link>
        </div>

        {/* Gallery & Prompts Grid */}
        <div className="space-y-6">
          <h2 className="text-xs uppercase tracking-wider font-semibold text-charcoal-700">
            Public Card Layout
          </h2>

          {/* Primary Prompt */}
          {profile.answers[0] && (
            <div className="bg-white p-6 rounded-3xl border border-burgundy-200/60 shadow-sm space-y-2">
              <p className="text-[11px] font-semibold text-burgundy-700 uppercase">Personality Prompt</p>
              <h3 className="font-editorial text-lg font-bold text-charcoal-900">"{profile.answers[0].question}"</h3>
              <p className="text-sm text-charcoal-700 leading-relaxed">{profile.answers[0].answer_text}</p>
            </div>
          )}

          {/* Secondary Photo */}
          {profile.photos[1] && (
            <div className="relative h-80 w-full rounded-3xl overflow-hidden border border-burgundy-200/60 shadow-sm">
              <Image
                src={profile.photos[1].photo_url}
                alt="Secondary Photo"
                fill
                className="object-cover"
              />
            </div>
          )}

          {/* Secondary Prompt */}
          {profile.answers[1] && (
            <div className="bg-white p-6 rounded-3xl border border-burgundy-200/60 shadow-sm space-y-2">
              <p className="text-[11px] font-semibold text-burgundy-700 uppercase">Personality Prompt</p>
              <h3 className="font-editorial text-lg font-bold text-charcoal-900">"{profile.answers[1].question}"</h3>
              <p className="text-sm text-charcoal-700 leading-relaxed">{profile.answers[1].answer_text}</p>
            </div>
          )}

          {/* Passions */}
          <div className="bg-cream-50 p-6 rounded-3xl border border-burgundy-200/60 space-y-3">
            <p className="text-[11px] font-semibold text-charcoal-600 uppercase">Selected Passions</p>
            <div className="flex flex-wrap gap-2">
              {profile.interests.map(i => (
                <span key={i.id} className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white border border-burgundy-200 text-charcoal-800">
                  {i.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </ProtectedAppLayout>
  );
}
