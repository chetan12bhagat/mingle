"use client";

import { useState, useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import ProtectedAppLayout from "@/components/layout/DashboardShell";
import { dbService } from "@/lib/db-client";
import { Message, MatchItem } from "@/types";
import { 
  Send, 
  Smile, 
  Paperclip, 
  ShieldAlert, 
  MoreVertical, 
  CheckCheck, 
  Check, 
  ArrowLeft,
  Sparkles,
  UserX,
  Flag
} from "lucide-react";

export default function ConversationPage() {
  const params = useParams();
  const router = useRouter();
  const convId = params?.id as string;

  const [matches, setMatches] = useState<MatchItem[]>([]);
  const [activeMatch, setActiveMatch] = useState<MatchItem | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const allMatches = dbService.getMatches();
    setMatches(allMatches);

    const found = allMatches.find(m => m.conversation_id === convId);
    if (found) {
      setActiveMatch(found);
      setMessages(dbService.getConversationMessages(convId));
    }
  }, [convId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMsg = dbService.sendMessage(convId, inputText.trim());
    setMessages([...messages, newMsg]);
    setInputText("");

    // Simulate thoughtful partner typing and auto-reply after 2.5 seconds
    if (messages.length < 6) {
      setTimeout(() => {
        setIsTyping(true);
        setTimeout(() => {
          setIsTyping(false);
          const reply = dbService.sendMessage(
            convId,
            "That's so interesting! I completely agree with your take. What time are you thinking for the weekend?"
          );
          setMessages(prev => [...prev, reply]);
        }, 2200);
      }, 1000);
    }
  };

  const matched = activeMatch?.matched_profile;

  return (
    <ProtectedAppLayout>
      <div className="h-[calc(100vh-4rem)] md:h-screen flex flex-col md:flex-row overflow-hidden bg-cream-100">
        {/* Left Conversations List (Desktop & Tablet) */}
        <div className="w-full md:w-80 bg-cream-50 border-r border-burgundy-200/50 flex flex-col shrink-0 hidden md:flex">
          <div className="p-4 border-b border-burgundy-200/50">
            <h2 className="font-editorial text-xl font-bold text-charcoal-900">
              Messages
            </h2>
            <p className="text-[11px] text-charcoal-500">Only matched singles can message you.</p>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-cream-200">
            {matches.map((item) => {
              const isSelected = item.conversation_id === convId;
              const p = item.matched_profile;

              return (
                <Link
                  key={item.id}
                  href={`/messages/${item.conversation_id}`}
                  className={`p-4 flex items-center gap-3 transition-colors ${
                    isSelected ? "bg-white border-l-4 border-burgundy-700 shadow-sm" : "hover:bg-cream-100"
                  }`}
                >
                  <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0 border border-burgundy-200">
                    <Image
                      src={p.photos[0]?.photo_url || "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200"}
                      alt={p.first_name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold text-charcoal-900 truncate">
                        {p.first_name}, {p.age}
                      </h4>
                      <span className="text-[10px] text-charcoal-400">active</span>
                    </div>
                    <p className="text-xs text-charcoal-500 truncate mt-0.5">
                      {item.last_message?.content || "Matched! Say hello."}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Right Active Chat Pane */}
        {matched ? (
          <div className="flex-1 flex flex-col h-full bg-cream-100 min-w-0">
            {/* Chat Top Header */}
            <div className="px-6 py-3.5 bg-white border-b border-burgundy-200/50 flex items-center justify-between shadow-sm shrink-0">
              <div className="flex items-center gap-3">
                <Link href="/matches" className="md:hidden p-1 text-charcoal-600">
                  <ArrowLeft className="w-5 h-5" />
                </Link>

                <div className="relative w-10 h-10 rounded-full overflow-hidden border border-burgundy-200">
                  <Image
                    src={matched.photos[0]?.photo_url || "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200"}
                    alt={matched.first_name}
                    fill
                    className="object-cover"
                  />
                </div>

                <div>
                  <h3 className="font-editorial text-base font-bold text-charcoal-900 leading-none">
                    {matched.first_name}, {matched.age}
                  </h3>
                  <p className="text-[11px] text-charcoal-500 mt-0.5 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-green-500 inline-block" />
                    Online • {matched.city}
                  </p>
                </div>
              </div>

              {/* Safety & Action Controls */}
              <div className="relative">
                <button
                  onClick={() => setShowMenu(!showMenu)}
                  className="p-2 text-charcoal-500 hover:text-charcoal-800 rounded-full hover:bg-cream-100"
                >
                  <MoreVertical className="w-5 h-5" />
                </button>

                {showMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl border border-burgundy-200 shadow-xl py-2 z-50 animate-in fade-in duration-150">
                    <button
                      onClick={() => {
                        alert("Safety escalation logged. You can report inappropriate messages to our 24/7 moderation team.");
                        setShowMenu(false);
                      }}
                      className="w-full px-4 py-2 text-left text-xs text-charcoal-700 hover:bg-cream-100 flex items-center gap-2"
                    >
                      <Flag className="w-3.5 h-3.5 text-burgundy-700" />
                      Report Messages
                    </button>
                    <button
                      onClick={() => {
                        alert("Unmatched. This chat thread is now closed.");
                        router.push("/matches");
                      }}
                      className="w-full px-4 py-2 text-left text-xs text-red-600 hover:bg-red-50 flex items-center gap-2"
                    >
                      <UserX className="w-3.5 h-3.5" />
                      Unmatch User
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Conversation Anchor Context */}
            <div className="bg-cream-200/70 px-6 py-2.5 border-b border-burgundy-200/40 flex items-center justify-between text-xs text-charcoal-700">
              <div className="flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-burgundy-700 shrink-0" />
                <span className="font-semibold text-burgundy-900">Connection Spark:</span>
                <span className="truncate italic">"My ideal Sunday looks like..."</span>
              </div>
              <span className="text-[10px] text-charcoal-500 hidden sm:inline">Encrypted one-to-one</span>
            </div>

            {/* Messages Scroll Area */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
              {messages.map((msg) => {
                const isMe = msg.sender_id === "usr_current_user";

                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isMe ? "items-end" : "items-start"}`}
                  >
                    <div
                      className={`max-w-xs sm:max-w-md px-4 py-3 rounded-3xl text-xs sm:text-sm leading-relaxed shadow-sm ${
                        isMe
                          ? "bg-burgundy-700 text-white rounded-br-sm"
                          : "bg-white text-charcoal-900 border border-burgundy-200/60 rounded-bl-sm"
                      }`}
                    >
                      {msg.content}
                    </div>

                    <div className="flex items-center gap-1 text-[10px] text-charcoal-400 mt-1 px-1">
                      <span>{new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      {isMe && (
                        <span>
                          {msg.is_read ? (
                            <CheckCheck className="w-3.5 h-3.5 text-burgundy-600 inline" />
                          ) : (
                            <Check className="w-3 h-3 text-charcoal-400 inline" />
                          )}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}

              {isTyping && (
                <div className="flex items-center gap-1.5 bg-white border border-burgundy-200 px-3 py-2 rounded-2xl w-fit text-xs text-charcoal-500">
                  <span className="font-semibold">{matched.first_name} is typing</span>
                  <span className="animate-pulse">...</span>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Bar */}
            <form
              onSubmit={handleSendMessage}
              className="p-3 sm:p-4 bg-white border-t border-burgundy-200/50 flex items-center gap-2 sm:gap-3"
            >
              <button
                type="button"
                className="p-2 text-charcoal-400 hover:text-burgundy-700 rounded-full hover:bg-cream-100"
                title="Send Photo"
              >
                <Paperclip className="w-4 h-4" />
              </button>

              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={`Write to ${matched.first_name}...`}
                className="flex-1 px-4 py-3 bg-cream-50 border border-burgundy-200 rounded-2xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-burgundy-700/20"
              />

              <button
                type="submit"
                disabled={!inputText.trim()}
                className="p-3 bg-burgundy-700 hover:bg-burgundy-800 text-white rounded-2xl shadow-sm transition-all disabled:opacity-40"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center p-8 text-center text-xs text-charcoal-500">
            Select a match to start chatting.
          </div>
        )}
      </div>
    </ProtectedAppLayout>
  );
}
