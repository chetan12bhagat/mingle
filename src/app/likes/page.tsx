"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import ProtectedAppLayout from "@/components/layout/DashboardShell";
import { dbService } from "@/lib/db-client";
import { LikeItem, SubscriptionTier } from "@/types";
import { Heart, MessageSquare, Sparkles, Check, X, Lock, ShieldCheck } from "lucide-react";
import confetti from "canvas-confetti";

export default function LikesPage() {
  const [incomingLikes, setIncomingLikes] = useState<LikeItem[]>([]);
  const [currentTier, setCurrentTier] = useState<SubscriptionTier>("free");
  const [matchedName, setMatchedName] = useState<string | null>(null);

  useEffect(() => {
    setIncomingLikes(dbService.getIncomingLikes());
    setCurrentTier(dbService.getCurrentTier());
  }, []);

  const handleAcceptLike = (like: LikeItem) => {
    if (!like.sender_profile) return;
    const res = dbService.sendLike(like.sender_profile.id, "profile", undefined, "Excited to connect!");
    if (res.isMatch) {
      confetti({ particleCount: 80, spread: 70 });
      setMatchedName(like.sender_profile.first_name);
      setIncomingLikes(dbService.getIncomingLikes());
    }
  };

  const handleDeclineLike = (likeId: string) => {
    setIncomingLikes(incomingLikes.filter(l => l.id !== likeId));
  };

  const isFreeTier = currentTier === "free";

  return (
    <ProtectedAppLayout>
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        <div>
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-charcoal-900">
            Incoming Likes
          </h1>
          <p className="text-xs text-charcoal-600 mt-1">
            People who expressed interest in your photos or personality answers.
          </p>
        </div>

        {matchedName && (
          <div className="p-4 bg-burgundy-700 text-white rounded-3xl shadow-lg flex items-center justify-between animate-in fade-in duration-300">
            <div className="flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-rose-soft" />
              <div>
                <p className="font-bold text-sm">It's a Match with {matchedName}!</p>
                <p className="text-xs text-rose-100">A new private conversation has been unlocked in your Messages tab.</p>
              </div>
            </div>
            <Link
              href="/messages"
              className="px-4 py-2 bg-white text-burgundy-800 rounded-full text-xs font-bold hover:bg-cream-100 transition-all"
            >
              Open Chat
            </Link>
          </div>
        )}

        {/* Free Tier Notice Banner */}
        {isFreeTier && (
          <div className="p-6 bg-gradient-to-r from-cream-200 to-rose-soft/40 border border-burgundy-200/80 rounded-4xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-left">
              <span className="text-xs font-semibold uppercase text-burgundy-800 flex items-center justify-center sm:justify-start gap-1.5">
                <Sparkles className="w-4 h-4 text-burgundy-700" />
                Mingle Plus Upgrade
              </span>
              <p className="font-editorial text-lg font-bold text-charcoal-900">
                Unlock instant reveals for all incoming likes
              </p>
              <p className="text-xs text-charcoal-600">
                Free members match one-by-one through Discover. Upgrade to view full photos and intro notes instantly.
              </p>
            </div>
            <Link
              href="/subscription"
              className="px-6 py-3 bg-burgundy-700 hover:bg-burgundy-800 text-white text-xs font-bold rounded-full shadow-md shrink-0 transition-all"
            >
              Upgrade for ₹349
            </Link>
          </div>
        )}

        {/* Likes List */}
        {incomingLikes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {incomingLikes.map((item) => {
              const sender = item.sender_profile;
              if (!sender) return null;

              return (
                <div
                  key={item.id}
                  className="bg-white rounded-4xl border border-burgundy-200/70 p-5 shadow-sm space-y-4 hover:shadow-editorial transition-all"
                >
                  <div className="flex items-start gap-4">
                    {/* Sender Avatar / Photo */}
                    <div className="relative w-20 h-24 rounded-2xl overflow-hidden shrink-0 border border-burgundy-100">
                      <Image
                        src={sender.photos[0]?.photo_url || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400"}
                        alt={sender.first_name}
                        fill
                        className={`object-cover ${isFreeTier ? "blur-md scale-110" : ""}`}
                      />
                      {isFreeTier && (
                        <div className="absolute inset-0 bg-charcoal-900/30 flex items-center justify-center">
                          <Lock className="w-5 h-5 text-white" />
                        </div>
                      )}
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-baseline gap-2">
                        <h3 className="font-editorial text-xl font-bold text-charcoal-900">
                          {isFreeTier ? "Someone" : sender.first_name}
                        </h3>
                        {!isFreeTier && (
                          <span className="text-sm text-charcoal-500 font-light">{sender.age}</span>
                        )}
                      </div>
                      <p className="text-xs text-charcoal-500 truncate">
                        {isFreeTier ? "Liked your profile" : `${sender.profession} • ${sender.city}`}
                      </p>

                      <div className="pt-1">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-burgundy-50 text-burgundy-800 border border-burgundy-200">
                          <Heart className="w-3 h-3 fill-burgundy-700" />
                          Liked your {item.target_type}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Attached Intro Comment */}
                  {item.intro_message && (
                    <div className="p-3.5 bg-cream-50 rounded-2xl border border-burgundy-100 text-xs">
                      <p className="text-[10px] font-bold text-burgundy-700 uppercase tracking-wide mb-0.5">
                        Introductory Message
                      </p>
                      <p className="text-charcoal-800 italic leading-snug">
                        "{item.intro_message}"
                      </p>
                    </div>
                  )}

                  {/* Accept / Decline actions */}
                  <div className="flex items-center gap-3 pt-2">
                    <button
                      onClick={() => handleDeclineLike(item.id)}
                      className="w-1/2 py-2.5 border border-cream-300 hover:bg-cream-100 rounded-2xl text-xs font-semibold text-charcoal-600 flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <X className="w-3.5 h-3.5" />
                      Decline
                    </button>
                    <button
                      onClick={() => handleAcceptLike(item)}
                      className="w-1/2 py-2.5 bg-burgundy-700 hover:bg-burgundy-800 text-white rounded-2xl text-xs font-semibold shadow-sm flex items-center justify-center gap-1.5 transition-all"
                    >
                      <Heart className="w-3.5 h-3.5 fill-white" />
                      Like Back & Match
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white p-12 rounded-4xl border border-burgundy-200 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-burgundy-50 text-burgundy-700 flex items-center justify-center mx-auto">
              <Heart className="w-7 h-7" />
            </div>
            <h3 className="font-editorial text-2xl font-bold text-charcoal-900">No pending likes</h3>
            <p className="text-xs text-charcoal-600 max-w-sm mx-auto">
              As people discover your profile answers and photos, their intentional compliments will arrive here.
            </p>
          </div>
        )}
      </div>
    </ProtectedAppLayout>
  );
}
