"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import ProtectedAppLayout from "@/components/layout/DashboardShell";
import { dbService } from "@/lib/db-client";
import { Profile, ProfilePhoto, ProfileAnswer } from "@/types";
import { formatDistance } from "@/lib/utils";
import { detectUserLocation, DetectedLocation } from "@/lib/location";
import { 
  Heart, 
  X, 
  MessageSquare, 
  ShieldCheck, 
  Sparkles, 
  SlidersHorizontal, 
  MapPin, 
  Briefcase, 
  GraduationCap, 
  Flag, 
  CheckCircle2, 
  Send,
  AlertCircle,
  Navigation,
  Loader2
} from "lucide-react";
import confetti from "canvas-confetti";

export default function DiscoverPage() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeFilter, setActiveFilter] = useState({ 
    intent: "all", 
    city: "",
    maxDistanceKm: 30,
    strictRadius: true,
    onlyVerified: false 
  });
  const [showFilterModal, setShowFilterModal] = useState(false);

  // Auto-detect location state
  const [userLocation, setUserLocation] = useState<DetectedLocation | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const [locationToast, setLocationToast] = useState<{ type: "success" | "error"; message: string } | null>(null);

  // Like modal state
  const [likeTarget, setLikeTarget] = useState<{
    profile: Profile;
    targetType: "photo" | "answer" | "profile";
    targetId?: string;
    targetTitle: string;
    targetContent: string;
    targetImage?: string;
  } | null>(null);
  const [introComment, setIntroComment] = useState("");
  const [likeStatusMessage, setLikeStatusMessage] = useState<string | null>(null);

  // Report modal state
  const [reportingProfile, setReportingProfile] = useState<Profile | null>(null);
  const [reportReason, setReportReason] = useState("Inappropriate behavior or content");
  const [reportSubmitted, setReportSubmitted] = useState(false);

  useEffect(() => {
    const cur = dbService.getCurrentUser();
    if (cur.latitude && cur.longitude) {
      setUserLocation({
        latitude: cur.latitude,
        longitude: cur.longitude,
        city: cur.city || "Mumbai, Bandra West"
      });
    }
    loadProfiles();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeFilter]);

  const loadProfiles = () => {
    const list = dbService.getDiscoverProfiles(activeFilter);
    setProfiles(list);
    setCurrentIndex(0);
  };

  const handleAutoDetectLocation = async () => {
    setIsLocating(true);
    setLocationToast(null);
    try {
      const loc = await detectUserLocation();
      dbService.updateCurrentUserLocation(loc.latitude, loc.longitude, loc.city);
      setUserLocation(loc);
      setLocationToast({
        type: "success",
        message: `Location detected: ${loc.city}. Matches updated to your current 30 km radius!`
      });
      loadProfiles();
    } catch (err: any) {
      setLocationToast({
        type: "error",
        message: err.message || "Failed to auto-detect location. Please check browser permissions."
      });
    } finally {
      setIsLocating(false);
      setTimeout(() => {
        setLocationToast(null);
      }, 5000);
    }
  };

  const currentProfile = profiles[currentIndex];

  const handlePass = () => {
    if (currentIndex < profiles.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(profiles.length);
    }
  };

  const handleOpenLikeModal = (
    targetType: "photo" | "answer" | "profile",
    targetId: string | undefined,
    targetTitle: string,
    targetContent: string,
    targetImage?: string
  ) => {
    if (!currentProfile) return;
    setLikeTarget({
      profile: currentProfile,
      targetType,
      targetId,
      targetTitle,
      targetContent,
      targetImage,
    });
    setIntroComment("");
    setLikeStatusMessage(null);
  };

  const handleSubmitLike = () => {
    if (!likeTarget) return;

    const result = dbService.sendLike(
      likeTarget.profile.id,
      likeTarget.targetType,
      likeTarget.targetId,
      introComment.trim() || undefined
    );

    if (result.success) {
      if (result.isMatch) {
        // Trigger celebratory confetti!
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      }

      setLikeStatusMessage(result.message);
      setTimeout(() => {
        setLikeTarget(null);
        handlePass();
      }, 1400);
    } else {
      setLikeStatusMessage(result.message);
    }
  };

  const handleSubmitReport = () => {
    if (!reportingProfile) return;
    dbService.submitReport(reportingProfile.id, reportReason);
    setReportSubmitted(true);
    setTimeout(() => {
      setReportingProfile(null);
      setReportSubmitted(false);
      handlePass();
    }, 1500);
  };

  return (
    <ProtectedAppLayout>
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Top Discovery Action Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-charcoal-900">
              Discover
            </h1>
            <div className="flex flex-wrap items-center gap-2 mt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[11px] font-semibold bg-burgundy-50 text-burgundy-800 border border-burgundy-200">
                <MapPin className="w-3.5 h-3.5 text-burgundy-700" />
                {activeFilter.strictRadius ? `Within ${activeFilter.maxDistanceKm} km` : "Expanded Radius"}
              </span>
              <span className="text-[11px] text-charcoal-500">
                {profiles.length} compatible {profiles.length === 1 ? "match" : "matches"} nearby
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleAutoDetectLocation}
              disabled={isLocating}
              title="Auto-detect current location"
              className="flex items-center gap-1.5 px-3.5 py-2 bg-white hover:bg-cream-100 border border-burgundy-200/80 rounded-full text-xs font-semibold text-charcoal-800 shadow-sm transition-all disabled:opacity-50"
            >
              {isLocating ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-burgundy-700" />
                  <span>Locating...</span>
                </>
              ) : (
                <>
                  <Navigation className="w-3.5 h-3.5 text-burgundy-700" />
                  <span className="truncate max-w-[130px] sm:max-w-none">
                    {userLocation ? userLocation.city : "Auto-Detect"}
                  </span>
                </>
              )}
            </button>

            <button
              onClick={() => setShowFilterModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-white hover:bg-cream-100 border border-burgundy-200/60 rounded-full text-xs font-semibold text-charcoal-800 shadow-sm transition-all"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-burgundy-700" />
              <span>Filters</span>
            </button>
          </div>
        </div>

        {/* Location Detection Toast Notification */}
        {locationToast && (
          <div className={`mb-6 p-3.5 rounded-2xl border text-xs font-medium flex items-center gap-2.5 animate-in fade-in duration-200 ${
            locationToast.type === "success" 
              ? "bg-green-50 border-green-200 text-green-900" 
              : "bg-amber-50 border-amber-200 text-amber-900"
          }`}>
            {locationToast.type === "success" ? (
              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
            )}
            <span>{locationToast.message}</span>
          </div>
        )}

        {/* FEED / CARD VIEW */}
        {currentProfile ? (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            {/* Compatibility Insight Banner */}
            {currentProfile.shared_reasons && currentProfile.shared_reasons.length > 0 && (
              <div className="flex items-center gap-2 p-3 bg-burgundy-50 border border-burgundy-200/70 text-burgundy-800 rounded-2xl text-xs">
                <Sparkles className="w-4 h-4 text-burgundy-700 shrink-0" />
                <span className="font-semibold">{currentProfile.shared_reasons.join(" • ")}</span>
              </div>
            )}

            {/* 1. Primary Photo Card */}
            <div className="relative rounded-4xl overflow-hidden shadow-editorial border border-burgundy-200/60 bg-white">
              <div className="relative h-[480px] sm:h-[540px] w-full">
                <Image
                  src={currentProfile.photos[0]?.photo_url || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1200"}
                  alt={currentProfile.first_name}
                  fill
                  priority
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/85 via-charcoal-950/20 to-transparent" />

                {/* Profile Header Details */}
                <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                  <div className="flex items-center gap-2.5">
                    <h2 className="font-editorial text-3xl sm:text-4xl font-bold">
                      {currentProfile.first_name}
                    </h2>
                    <span className="text-2xl font-light text-rose-200">
                      {currentProfile.age}
                    </span>
                    {currentProfile.is_verified && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/25 backdrop-blur-md text-white text-[10px] font-bold shadow-sm" title="Video Verified Profile">
                        <ShieldCheck className="w-3.5 h-3.5 text-rose-soft" />
                        <span>Verified</span>
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-rose-100/90 font-medium">
                    {currentProfile.distance_km !== undefined && (
                      <span className="flex items-center gap-1 font-bold text-white bg-white/20 backdrop-blur-md px-2.5 py-0.5 rounded-full text-[11px]">
                        <MapPin className="w-3.5 h-3.5 text-rose-soft" />
                        {formatDistance(currentProfile.distance_km)}
                      </span>
                    )}
                    {currentProfile.city && (
                      <span className="flex items-center gap-1.5">
                        {currentProfile.city}
                      </span>
                    )}
                    {currentProfile.profession && (
                      <span className="flex items-center gap-1.5">
                        <Briefcase className="w-3.5 h-3.5" />
                        {currentProfile.profession}
                      </span>
                    )}
                    {currentProfile.education && (
                      <span className="flex items-center gap-1.5">
                        <GraduationCap className="w-3.5 h-3.5" />
                        {currentProfile.education}
                      </span>
                    )}
                  </div>
                </div>

                {/* Like Button on Photo */}
                <button
                  onClick={() =>
                    handleOpenLikeModal(
                      "photo",
                      currentProfile.photos[0]?.id,
                      `Photo of ${currentProfile.first_name}`,
                      "Primary Portrait",
                      currentProfile.photos[0]?.photo_url
                    )
                  }
                  className="absolute bottom-6 right-6 w-12 h-12 rounded-full bg-white/90 hover:bg-white text-burgundy-700 shadow-xl flex items-center justify-center transition-transform hover:scale-110 active:scale-95"
                  title="Like this photo"
                >
                  <Heart className="w-6 h-6 fill-burgundy-700" />
                </button>
              </div>
            </div>

            {/* 2. First Personality Prompt Card */}
            {currentProfile.answers[0] && (
              <div className="bg-white p-6 sm:p-8 rounded-4xl border border-burgundy-200/60 shadow-sm relative group hover:shadow-editorial transition-all">
                <span className="text-[11px] uppercase tracking-wider font-semibold text-burgundy-700 block mb-1">
                  Personality Prompt
                </span>
                <h3 className="font-editorial text-lg sm:text-xl font-bold text-charcoal-900 mb-3">
                  "{currentProfile.answers[0].question}"
                </h3>
                <p className="text-sm sm:text-base text-charcoal-700 leading-relaxed font-sans">
                  {currentProfile.answers[0].answer_text}
                </p>

                <button
                  onClick={() =>
                    handleOpenLikeModal(
                      "answer",
                      currentProfile.answers[0].id,
                      currentProfile.answers[0].question || "Prompt Answer",
                      currentProfile.answers[0].answer_text
                    )
                  }
                  className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-burgundy-50 hover:bg-burgundy-100 text-burgundy-800 text-xs font-semibold transition-all"
                >
                  <Heart className="w-4 h-4 fill-burgundy-700 text-burgundy-700" />
                  Like this answer
                </button>
              </div>
            )}

            {/* 3. Secondary Photo */}
            {currentProfile.photos[1] && (
              <div className="relative rounded-4xl overflow-hidden shadow-editorial border border-burgundy-200/60 bg-white">
                <div className="relative h-[420px] sm:h-[480px] w-full">
                  <Image
                    src={currentProfile.photos[1].photo_url}
                    alt={`${currentProfile.first_name} photo 2`}
                    fill
                    className="object-cover"
                  />
                  <button
                    onClick={() =>
                      handleOpenLikeModal(
                        "photo",
                        currentProfile.photos[1].id,
                        `Photo of ${currentProfile.first_name}`,
                        "Secondary Photo",
                        currentProfile.photos[1].photo_url
                      )
                    }
                    className="absolute bottom-6 right-6 w-12 h-12 rounded-full bg-white/90 hover:bg-white text-burgundy-700 shadow-xl flex items-center justify-center transition-transform hover:scale-110 active:scale-95"
                    title="Like this photo"
                  >
                    <Heart className="w-6 h-6 fill-burgundy-700" />
                  </button>
                </div>
              </div>
            )}

            {/* 4. Second Personality Prompt Card */}
            {currentProfile.answers[1] && (
              <div className="bg-white p-6 sm:p-8 rounded-4xl border border-burgundy-200/60 shadow-sm relative group hover:shadow-editorial transition-all">
                <span className="text-[11px] uppercase tracking-wider font-semibold text-burgundy-700 block mb-1">
                  Personality Prompt
                </span>
                <h3 className="font-editorial text-lg sm:text-xl font-bold text-charcoal-900 mb-3">
                  "{currentProfile.answers[1].question}"
                </h3>
                <p className="text-sm sm:text-base text-charcoal-700 leading-relaxed font-sans">
                  {currentProfile.answers[1].answer_text}
                </p>

                <button
                  onClick={() =>
                    handleOpenLikeModal(
                      "answer",
                      currentProfile.answers[1].id,
                      currentProfile.answers[1].question || "Prompt Answer",
                      currentProfile.answers[1].answer_text
                    )
                  }
                  className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-burgundy-50 hover:bg-burgundy-100 text-burgundy-800 text-xs font-semibold transition-all"
                >
                  <Heart className="w-4 h-4 fill-burgundy-700 text-burgundy-700" />
                  Like this answer
                </button>
              </div>
            )}

            {/* 5. Core Passions / Interests Chips */}
            {currentProfile.interests && currentProfile.interests.length > 0 && (
              <div className="bg-cream-50 p-6 rounded-4xl border border-burgundy-200/50 space-y-3">
                <span className="text-[11px] uppercase tracking-wider font-semibold text-charcoal-600 block">
                  Core Passions & Hobbies
                </span>
                <div className="flex flex-wrap gap-2">
                  {currentProfile.interests.map((interest) => (
                    <span
                      key={interest.id}
                      className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white border border-burgundy-200 text-charcoal-800 shadow-sm"
                    >
                      {interest.name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* 6. Third Prompt & Photo if present */}
            {currentProfile.answers[2] && (
              <div className="bg-white p-6 sm:p-8 rounded-4xl border border-burgundy-200/60 shadow-sm relative group hover:shadow-editorial transition-all">
                <span className="text-[11px] uppercase tracking-wider font-semibold text-burgundy-700 block mb-1">
                  Personality Prompt
                </span>
                <h3 className="font-editorial text-lg sm:text-xl font-bold text-charcoal-900 mb-3">
                  "{currentProfile.answers[2].question}"
                </h3>
                <p className="text-sm sm:text-base text-charcoal-700 leading-relaxed font-sans">
                  {currentProfile.answers[2].answer_text}
                </p>

                <button
                  onClick={() =>
                    handleOpenLikeModal(
                      "answer",
                      currentProfile.answers[2].id,
                      currentProfile.answers[2].question || "Prompt Answer",
                      currentProfile.answers[2].answer_text
                    )
                  }
                  className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-burgundy-50 hover:bg-burgundy-100 text-burgundy-800 text-xs font-semibold transition-all"
                >
                  <Heart className="w-4 h-4 fill-burgundy-700 text-burgundy-700" />
                  Like this answer
                </button>
              </div>
            )}

            {/* Bottom Floating Action Bar: Pass or Report */}
            <div className="sticky bottom-6 z-40 bg-white/90 backdrop-blur-md p-3 rounded-full border border-burgundy-200 shadow-2xl flex items-center justify-between max-w-sm mx-auto">
              <button
                onClick={() => setReportingProfile(currentProfile)}
                className="w-11 h-11 rounded-full hover:bg-red-50 text-charcoal-400 hover:text-red-600 flex items-center justify-center transition-colors"
                title="Report or Block"
              >
                <Flag className="w-4 h-4" />
              </button>

              <button
                onClick={handlePass}
                className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-cream-200 hover:bg-cream-300 text-charcoal-800 text-xs font-bold transition-all active:scale-95 shadow-sm"
              >
                <X className="w-4 h-4" />
                Pass on {currentProfile.first_name}
              </button>

              <button
                onClick={() =>
                  handleOpenLikeModal(
                    "profile",
                    currentProfile.id,
                    `Profile of ${currentProfile.first_name}`,
                    "Full Profile Match"
                  )
                }
                className="w-11 h-11 rounded-full bg-burgundy-700 hover:bg-burgundy-800 text-white flex items-center justify-center transition-transform hover:scale-105 active:scale-95 shadow-md"
                title="Like overall profile"
              >
                <Heart className="w-5 h-5 fill-white" />
              </button>
            </div>
          </div>
        ) : (
          /* Empty state */
          <div className="bg-white p-12 rounded-4xl border border-burgundy-200 text-center space-y-4 shadow-sm my-12">
            <div className="w-16 h-16 rounded-full bg-burgundy-50 text-burgundy-700 flex items-center justify-center mx-auto">
              <Sparkles className="w-8 h-8" />
            </div>
            <h3 className="font-editorial text-2xl font-bold text-charcoal-900">
              You're all caught up for today!
            </h3>
            <p className="text-sm text-charcoal-600 max-w-sm mx-auto">
              You have reviewed all compatible singles in your radius. Expand your discovery filters or check your incoming likes.
            </p>
            <div className="pt-2 flex justify-center gap-3">
              <button
                onClick={() => {
                  setActiveFilter({ intent: "all", city: "", maxDistanceKm: 30, strictRadius: true, onlyVerified: false });
                  loadProfiles();
                }}
                className="px-6 py-2.5 bg-burgundy-700 text-white rounded-full text-xs font-semibold shadow-md"
              >
                Reset Discovery Filters
              </button>
              <Link
                href="/likes"
                className="px-6 py-2.5 bg-cream-200 text-charcoal-900 rounded-full text-xs font-semibold"
              >
                View Incoming Likes
              </Link>
            </div>
          </div>
        )}

        {/* LIKE MODAL POPOVER WITH INTRO COMMENT */}
        {likeTarget && (
          <div className="fixed inset-0 z-50 bg-charcoal-950/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
            <div className="bg-white w-full max-w-md rounded-4xl p-6 sm:p-8 border border-burgundy-200 shadow-2xl space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-cream-200">
                <span className="text-xs uppercase font-semibold text-burgundy-700 tracking-wider">
                  Intentional Compliment
                </span>
                <button
                  onClick={() => setLikeTarget(null)}
                  className="p-1 rounded-full text-charcoal-400 hover:text-charcoal-800"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Target Preview Box */}
              <div className="bg-cream-50 p-4 rounded-2xl border border-burgundy-100 flex items-start gap-4">
                {likeTarget.targetImage ? (
                  <div className="relative w-16 h-20 rounded-xl overflow-hidden shrink-0 border border-burgundy-200">
                    <Image
                      src={likeTarget.targetImage}
                      alt="Target"
                      fill
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-10 h-10 rounded-xl bg-burgundy-100 text-burgundy-800 flex items-center justify-center shrink-0">
                    <Heart className="w-5 h-5 fill-burgundy-700" />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-charcoal-900 truncate">
                    {likeTarget.targetTitle}
                  </p>
                  <p className="text-xs text-charcoal-600 line-clamp-2 mt-0.5">
                    "{likeTarget.targetContent}"
                  </p>
                </div>
              </div>

              {/* Intro Comment Textarea */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-charcoal-800">
                  Attach an introductory note (Optional)
                </label>
                <textarea
                  rows={3}
                  maxLength={250}
                  value={introComment}
                  onChange={(e) => setIntroComment(e.target.value)}
                  placeholder="Share a thoughtful thought or ask a genuine question..."
                  className="w-full p-3.5 bg-cream-50 border border-burgundy-200 rounded-2xl text-xs focus:outline-none focus:ring-2 focus:ring-burgundy-700/20"
                />
                <div className="text-right text-[10px] text-charcoal-400">
                  {introComment.length}/250 characters
                </div>
              </div>

              {likeStatusMessage && (
                <div className="p-3 bg-burgundy-50 border border-burgundy-200 text-burgundy-800 rounded-2xl text-xs font-semibold flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-burgundy-700 shrink-0" />
                  <span>{likeStatusMessage}</span>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setLikeTarget(null)}
                  className="w-1/3 py-3 border border-burgundy-200 text-charcoal-700 hover:bg-cream-100 rounded-2xl text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSubmitLike}
                  className="w-2/3 py-3 bg-burgundy-700 hover:bg-burgundy-800 text-white rounded-2xl text-xs font-semibold shadow-md flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Send Like & Note
                </button>
              </div>
            </div>
          </div>
        )}

        {/* REPORT MODAL */}
        {reportingProfile && (
          <div className="fixed inset-0 z-50 bg-charcoal-950/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-md rounded-4xl p-6 sm:p-8 border border-burgundy-200 shadow-2xl space-y-4">
              <h3 className="font-editorial text-xl font-bold text-charcoal-900">
                Report {reportingProfile.first_name}
              </h3>
              <p className="text-xs text-charcoal-600">
                Help maintain Mingle's trusted community. Reports are reviewed with highest priority.
              </p>

              {reportSubmitted ? (
                <div className="p-4 bg-green-50 text-green-800 rounded-2xl text-xs font-semibold text-center">
                  Report submitted. This profile has been blocked from your feed.
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-charcoal-700 mb-1.5">
                      Violation Category
                    </label>
                    <select
                      value={reportReason}
                      onChange={(e) => setReportReason(e.target.value)}
                      className="w-full p-3 bg-cream-50 border border-burgundy-200 rounded-2xl text-xs"
                    >
                      <option value="Inappropriate behavior or content">Inappropriate behavior or content</option>
                      <option value="Fake profile or impersonation">Fake profile or impersonation</option>
                      <option value="Underage member (Under 18)">Underage member (Under 18)</option>
                      <option value="Harassment or abusive language">Harassment or abusive language</option>
                      <option value="Financial solicitation / scam">Financial solicitation / scam</option>
                    </select>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      onClick={() => setReportingProfile(null)}
                      className="w-1/2 py-2.5 border border-burgundy-200 rounded-2xl text-xs font-semibold"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSubmitReport}
                      className="w-1/2 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-2xl text-xs font-semibold"
                    >
                      Submit & Block
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* FILTER MODAL */}
        {showFilterModal && (
          <div className="fixed inset-0 z-50 bg-charcoal-950/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-md rounded-4xl p-6 sm:p-8 border border-burgundy-200 shadow-2xl space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-cream-200">
                <h3 className="font-editorial text-xl font-bold text-charcoal-900">
                  Discovery Filters
                </h3>
                <button
                  onClick={() => setShowFilterModal(false)}
                  className="p-1 text-charcoal-400 hover:text-charcoal-800"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-5">
                {/* 30 km Radius Filter Slider */}
                <div>
                  <div className="flex justify-between items-center text-xs font-semibold text-charcoal-800 mb-1.5">
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-burgundy-700" />
                      Maximum Radius
                    </span>
                    <span className="font-bold text-burgundy-700 bg-burgundy-50 px-2 py-0.5 rounded-full border border-burgundy-200">
                      {activeFilter.maxDistanceKm} km
                    </span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={100}
                    step={5}
                    value={activeFilter.maxDistanceKm}
                    onChange={(e) => setActiveFilter({ ...activeFilter, maxDistanceKm: Number(e.target.value) })}
                    className="w-full accent-burgundy-700 h-2 bg-cream-200 rounded-lg cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-charcoal-400 mt-1">
                    <span>5 km (Local)</span>
                    <span className="font-bold text-burgundy-800">30 km (Standard)</span>
                    <span>100 km (Regional)</span>
                  </div>
                </div>

                {/* Strict Location Boundary Toggle */}
                <div className="p-3 bg-cream-50 rounded-2xl border border-burgundy-200/60 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-charcoal-900">Strict 30 km Boundary</p>
                    <p className="text-[10px] text-charcoal-500">Only recommend people within your selected radius.</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={activeFilter.strictRadius}
                    onChange={(e) => setActiveFilter({ ...activeFilter, strictRadius: e.target.checked })}
                    className="w-4 h-4 text-burgundy-700 rounded accent-burgundy-700"
                  />
                </div>

                {/* Verified Profiles Only Toggle */}
                <div className="p-3 bg-cream-50 rounded-2xl border border-burgundy-200/60 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-burgundy-100 flex items-center justify-center text-burgundy-800 shrink-0">
                      <ShieldCheck className="w-4 h-4 text-burgundy-700" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-charcoal-900">Verified Profiles Only</p>
                      <p className="text-[10px] text-charcoal-500">Only recommend members with video verification.</p>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={activeFilter.onlyVerified}
                    onChange={(e) => setActiveFilter({ ...activeFilter, onlyVerified: e.target.checked })}
                    className="w-4 h-4 text-burgundy-700 rounded accent-burgundy-700"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-charcoal-700 mb-1.5">
                    Relationship Intent
                  </label>
                  <select
                    value={activeFilter.intent}
                    onChange={(e) => setActiveFilter({ ...activeFilter, intent: e.target.value })}
                    className="w-full p-3 bg-cream-50 border border-burgundy-200 rounded-2xl text-xs"
                  >
                    <option value="all">All Intentions</option>
                    <option value="long_term">Long-Term Relationship</option>
                    <option value="life_partner">Life Partner / Marriage</option>
                    <option value="dating">Dating with Intent</option>
                  </select>
                </div>

                {/* Auto-detect Location in Filter */}
                <div className="p-3 bg-burgundy-50/50 rounded-2xl border border-burgundy-200/70 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-charcoal-900 flex items-center gap-1.5">
                      <Navigation className="w-3.5 h-3.5 text-burgundy-700" />
                      Current Location
                    </p>
                    <p className="text-[11px] text-charcoal-600 mt-0.5">
                      {userLocation ? userLocation.city : "Mumbai, Bandra West"}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleAutoDetectLocation}
                    disabled={isLocating}
                    className="px-3 py-1.5 bg-burgundy-700 hover:bg-burgundy-800 text-white rounded-xl text-xs font-semibold shadow-sm transition-all disabled:opacity-50"
                  >
                    {isLocating ? "Locating..." : "Auto-Detect"}
                  </button>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-charcoal-700 mb-1.5">
                    Filter by City / Neighborhood
                  </label>
                  <input
                    type="text"
                    value={activeFilter.city}
                    onChange={(e) => setActiveFilter({ ...activeFilter, city: e.target.value })}
                    placeholder="e.g. Bandra, Mumbai, Thane"
                    className="w-full p-3 bg-cream-50 border border-burgundy-200 rounded-2xl text-xs"
                  />
                </div>
              </div>

              <button
                onClick={() => setShowFilterModal(false)}
                className="w-full py-3 bg-burgundy-700 text-white rounded-2xl text-xs font-semibold shadow-md"
              >
                Apply Filters
              </button>
            </div>
          </div>
        )}
      </div>
    </ProtectedAppLayout>
  );
}
