"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import ProtectedAppLayout from "@/components/layout/DashboardShell";
import { dbService } from "@/lib/db-client";
import { MatchItem } from "@/types";
import { MessageCircle, Sparkles, UserX, Flag, Heart } from "lucide-react";
import { formatRelativeTime } from "@/lib/utils";

export default function MatchesPage() {
  const [matches, setMatches] = useState<MatchItem[]>([]);
  const [unmatchingId, setUnmatchingId] = useState<string | null>(null);

  useEffect(() => {
    setMatches(dbService.getMatches());
  }, []);

  const handleUnmatch = (matchId: string) => {
    setMatches(matches.filter(m => m.id !== matchId));
    setUnmatchingId(null);
  };

  return (
    <ProtectedAppLayout>
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        <div>
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-charcoal-900">
            Mutual Matches
          </h1>
          <p className="text-xs text-charcoal-600 mt-1">
            People who liked you back. Tap any card to continue your conversation.
          </p>
        </div>

        {matches.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {matches.map((item) => {
              const matched = item.matched_profile;

              return (
                <div
                  key={item.id}
                  className="bg-white rounded-4xl border border-burgundy-200/70 overflow-hidden shadow-sm hover:shadow-editorial transition-all group flex flex-col justify-between"
                >
                  <div>
                    {/* Portrait Photo */}
                    <div className="relative h-64 w-full">
                      <Image
                        src={matched.photos[0]?.photo_url || "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800"}
                        alt={matched.first_name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 via-transparent to-transparent" />
                      
                      <div className="absolute bottom-3 left-3 right-3 text-white">
                        <div className="flex items-baseline gap-1.5">
                          <h3 className="font-editorial text-xl font-bold">{matched.first_name}</h3>
                          <span className="text-sm font-light text-rose-200">{matched.age}</span>
                        </div>
                        <p className="text-[11px] text-rose-100 truncate">{matched.profession} • {matched.city}</p>
                      </div>

                      <span className="absolute top-3 right-3 bg-burgundy-700/80 backdrop-blur-md text-white text-[10px] font-semibold px-2.5 py-1 rounded-full flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-rose-soft" /> Match
                      </span>
                    </div>

                    {/* Content preview */}
                    <div className="p-4 space-y-2">
                      {item.last_message ? (
                        <div className="bg-cream-50 p-2.5 rounded-xl border border-burgundy-100 text-xs text-charcoal-700">
                          <p className="text-[10px] text-charcoal-400 font-semibold mb-0.5">Last Message</p>
                          <p className="truncate italic">"{item.last_message.content}"</p>
                        </div>
                      ) : (
                        <p className="text-xs text-charcoal-500 italic">No messages sent yet. Say hello!</p>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="p-4 pt-0 flex items-center gap-2">
                    <Link
                      href={`/messages/${item.conversation_id}`}
                      className="flex-1 py-2.5 bg-burgundy-700 hover:bg-burgundy-800 text-white rounded-2xl text-xs font-semibold shadow-sm flex items-center justify-center gap-1.5 transition-all"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      Chat
                    </Link>

                    <button
                      onClick={() => setUnmatchingId(item.id)}
                      className="p-2.5 border border-cream-300 hover:bg-red-50 hover:text-red-600 rounded-2xl text-charcoal-400 transition-colors"
                      title="Unmatch"
                    >
                      <UserX className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white p-12 rounded-4xl border border-burgundy-200 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-burgundy-50 text-burgundy-700 flex items-center justify-center mx-auto">
              <Sparkles className="w-7 h-7" />
            </div>
            <h3 className="font-editorial text-2xl font-bold text-charcoal-900">No mutual matches yet</h3>
            <p className="text-xs text-charcoal-600 max-w-sm mx-auto">
              Keep discovering people and leaving thoughtful comments. When interest is returned, your matches appear here.
            </p>
            <Link
              href="/discover"
              className="inline-block px-6 py-2.5 bg-burgundy-700 text-white rounded-full text-xs font-semibold shadow-md"
            >
              Explore Discover
            </Link>
          </div>
        )}

        {/* Unmatch Confirmation Modal */}
        {unmatchingId && (
          <div className="fixed inset-0 z-50 bg-charcoal-950/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-sm rounded-4xl p-6 border border-burgundy-200 space-y-4 text-center">
              <h3 className="font-editorial text-lg font-bold text-charcoal-900">Unmatch this connection?</h3>
              <p className="text-xs text-charcoal-600">
                You will no longer be able to message each other, and your conversation history will be permanently deleted.
              </p>
              <div className="flex gap-2 pt-2">
                <button
                  onClick={() => setUnmatchingId(null)}
                  className="w-1/2 py-2.5 border border-burgundy-200 rounded-2xl text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleUnmatch(unmatchingId)}
                  className="w-1/2 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-2xl text-xs font-semibold"
                >
                  Confirm Unmatch
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </ProtectedAppLayout>
  );
}
