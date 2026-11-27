"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import ProtectedAppLayout from "@/components/layout/DashboardShell";
import { dbService } from "@/lib/db-client";
import { Profile } from "@/types";
import { 
  Edit3, 
  MapPin, 
  Briefcase, 
  ShieldCheck, 
  Sparkles,
  ImagePlus,
  ArrowRight
} from "lucide-react";

export default function MyProfilePage() {
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    const cur = dbService.getCurrentUser();
    setProfile(cur);
  }, []);

  if (!profile) return null;

  const hasPhotos = profile.photos && profile.photos.length > 0;
  const primaryPhoto = profile.photos?.find(p => p.is_primary) || profile.photos?.[0];

  // If user hasn't onboarded or has no data
  if (!profile.first_name || !hasPhotos) {
    return (
      <ProtectedAppLayout>
        <div className="max-w-2xl mx-auto px-4 py-16 text-center space-y-6">
          <div className="w-20 h-20 bg-burgundy-50 border border-burgundy-200 text-burgundy-700 rounded-3xl flex items-center justify-center mx-auto shadow-sm">
            <ImagePlus className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <h1 className="font-editorial text-3xl font-bold text-charcoal-900">
              Welcome to Mingle
            </h1>
            <p className="text-sm text-charcoal-600 max-w-md mx-auto">
              Your profile is currently waiting for your authentic photos and personality prompts.
            </p>
          </div>

          <Link
            href="/onboarding"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-burgundy-700 hover:bg-burgundy-800 text-white rounded-full text-xs font-semibold shadow-md transition-all"
          >
            <span>Start Onboarding & Upload Photos</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </ProtectedAppLayout>
    );
  }

  return (
    <ProtectedAppLayout>
      <div className="max-w-3xl mx-auto px-4 py-8 space-y-8">
        {/* Profile Header Card */}
        <div className="bg-white rounded-4xl border border-burgundy-200/70 p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
            <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-3xl overflow-hidden border-2 border-burgundy-200 shadow-md bg-charcoal-900">
              {primaryPhoto ? (
                <Image
                  src={primaryPhoto.photo_url}
                  alt={profile.first_name}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-charcoal-400">
                  <ImagePlus className="w-8 h-8" />
                </div>
              )}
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

              {profile.city && (
                <p className="text-xs text-charcoal-600 flex items-center justify-center sm:justify-start gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-burgundy-700" />
                  {profile.city}
                </p>
              )}

              {profile.profession && (
                <p className="text-xs text-charcoal-600 flex items-center justify-center sm:justify-start gap-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-burgundy-700" />
                  {profile.profession}
                </p>
              )}

              <div className="pt-1">
                <span className="inline-block px-3 py-1 rounded-full text-[10px] font-semibold bg-burgundy-50 text-burgundy-800 border border-burgundy-200">
                  {profile.relationship_intent ? profile.relationship_intent.replace("_", " ").toUpperCase() : "INTENTIONAL CONNECTIONS"}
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
          <div className="flex items-center justify-between">
            <h2 className="text-xs uppercase tracking-wider font-semibold text-charcoal-700">
              Your Public Dating Card
            </h2>
            <span className="text-[11px] text-charcoal-500 font-medium">
              {profile.photos?.length || 0} Gallery Photos Active
            </span>
          </div>

          {/* Primary Prompt */}
          {profile.answers && profile.answers[0] && (
            <div className="bg-white p-6 rounded-3xl border border-burgundy-200/60 shadow-sm space-y-2">
              <p className="text-[11px] font-semibold text-burgundy-700 uppercase">Personality Prompt</p>
              <h3 className="font-editorial text-lg font-bold text-charcoal-900">"{profile.answers[0].question || "My ideal Sunday looks like..."}"</h3>
              <p className="text-sm text-charcoal-700 leading-relaxed">{profile.answers[0].answer_text}</p>
            </div>
          )}

          {/* Additional Photos from Gallery */}
          {profile.photos && profile.photos.length > 1 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {profile.photos.slice(1).map((photo, idx) => (
                <div key={photo.id || idx} className="relative h-80 rounded-3xl overflow-hidden border border-burgundy-200/60 shadow-sm bg-charcoal-900">
                  <Image
                    src={photo.photo_url}
                    alt={`Gallery Photo ${idx + 2}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          )}

          {/* Secondary Prompts */}
          {profile.answers && profile.answers.slice(1).map((ans, idx) => (
            <div key={ans.id || idx} className="bg-white p-6 rounded-3xl border border-burgundy-200/60 shadow-sm space-y-2">
              <p className="text-[11px] font-semibold text-burgundy-700 uppercase">Personality Prompt</p>
              <h3 className="font-editorial text-lg font-bold text-charcoal-900">"{ans.question || "A random fact about me..."}"</h3>
              <p className="text-sm text-charcoal-700 leading-relaxed">{ans.answer_text}</p>
            </div>
          ))}

          {/* Passions */}
          {profile.interests && profile.interests.length > 0 && (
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
          )}
        </div>
      </div>
    </ProtectedAppLayout>
  );
}
