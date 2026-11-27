"use client";

import { useState, useEffect } from "react";
import ProtectedAppLayout from "@/components/layout/DashboardShell";
import { dbService } from "@/lib/db-client";
import { NotificationItem } from "@/types";
import { Bell, Heart, Users, MessageSquare, Check, Sparkles } from "lucide-react";
import { formatRelativeTime } from "@/lib/utils";

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);

  useEffect(() => {
    setNotifications(dbService.getNotifications());
  }, []);

  const handleMarkAllRead = () => {
    dbService.markAllNotificationsRead();
    setNotifications([...dbService.getNotifications()]);
  };

  return (
    <ProtectedAppLayout>
      <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-charcoal-900">
              Notification Center
            </h1>
            <p className="text-xs text-charcoal-600 mt-1">
              Stay informed of new likes, mutual matches, and message activities.
            </p>
          </div>

          <button
            onClick={handleMarkAllRead}
            className="flex items-center gap-1.5 px-4 py-2 border border-burgundy-200 hover:bg-cream-100 rounded-full text-xs font-semibold text-burgundy-700 transition-all"
          >
            <Check className="w-3.5 h-3.5" />
            Mark all read
          </button>
        </div>

        <div className="space-y-3">
          {notifications.map((n) => (
            <div
              key={n.id}
              className={`p-5 rounded-3xl border transition-all flex items-start gap-4 ${
                !n.is_read
                  ? "bg-white border-burgundy-300 shadow-sm"
                  : "bg-cream-50/70 border-burgundy-100 text-charcoal-600"
              }`}
            >
              <div className="w-10 h-10 rounded-2xl bg-burgundy-100 text-burgundy-800 flex items-center justify-center shrink-0 mt-0.5">
                {n.type === "like_received" && <Heart className="w-5 h-5 fill-burgundy-700" />}
                {n.type === "match_created" && <Sparkles className="w-5 h-5 text-burgundy-700" />}
                {n.type === "new_message" && <MessageSquare className="w-5 h-5 text-burgundy-700" />}
                {n.type === "system" && <Bell className="w-5 h-5 text-burgundy-700" />}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-charcoal-900">{n.title}</h4>
                  <span className="text-[10px] text-charcoal-400">
                    {formatRelativeTime(n.created_at)}
                  </span>
                </div>
                <p className="text-xs text-charcoal-700 mt-0.5">{n.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </ProtectedAppLayout>
  );
}
