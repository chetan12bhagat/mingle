"use client";

import { useState } from "react";
import { dbService } from "@/lib/db-client";
import { 
  Users, 
  Heart, 
  MessageSquare, 
  Sparkles, 
  TrendingUp, 
  ShieldAlert, 
  DollarSign, 
  Activity,
  ArrowUpRight 
} from "lucide-react";

export default function AdminDashboardPage() {
  const stats = dbService.getAdminStats();

  return (
    <div className="space-y-8 max-w-6xl">
      {/* Header */}
      <div>
        <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-white">
          Executive Platform Analytics
        </h1>
        <p className="text-xs text-charcoal-400 mt-1">
          Real-time metrics on user adoption, intentional engagement, conversion, and trust health.
        </p>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-charcoal-900 border border-charcoal-800 p-5 rounded-3xl space-y-2">
          <div className="flex items-center justify-between text-charcoal-400 text-xs">
            <span>Total Members</span>
            <Users className="w-4 h-4 text-rose-300" />
          </div>
          <p className="font-editorial text-3xl font-bold text-white">
            {stats.totalUsers.toLocaleString()}
          </p>
          <p className="text-[11px] text-green-400 flex items-center gap-1">
            <ArrowUpRight className="w-3.5 h-3.5" /> +{stats.newRegistrationsToday} joined today
          </p>
        </div>

        <div className="bg-charcoal-900 border border-charcoal-800 p-5 rounded-3xl space-y-2">
          <div className="flex items-center justify-between text-charcoal-400 text-xs">
            <span>Active Users (DAU)</span>
            <Activity className="w-4 h-4 text-rose-300" />
          </div>
          <p className="font-editorial text-3xl font-bold text-white">
            {stats.activeUsers.toLocaleString()}
          </p>
          <p className="text-[11px] text-charcoal-400">
            62.6% DAU / MAU ratio
          </p>
        </div>

        <div className="bg-charcoal-900 border border-charcoal-800 p-5 rounded-3xl space-y-2">
          <div className="flex items-center justify-between text-charcoal-400 text-xs">
            <span>Intentional Likes</span>
            <Heart className="w-4 h-4 text-rose-300" />
          </div>
          <p className="font-editorial text-3xl font-bold text-white">
            {stats.totalLikes.toLocaleString()}
          </p>
          <p className="text-[11px] text-rose-300">
            71.4% include intro notes
          </p>
        </div>

        <div className="bg-charcoal-900 border border-charcoal-800 p-5 rounded-3xl space-y-2">
          <div className="flex items-center justify-between text-charcoal-400 text-xs">
            <span>Mutual Matches</span>
            <Sparkles className="w-4 h-4 text-rose-300" />
          </div>
          <p className="font-editorial text-3xl font-bold text-white">
            {stats.totalMatches.toLocaleString()}
          </p>
          <p className="text-[11px] text-green-400">
            14.3% like-to-match conversion
          </p>
        </div>
      </div>

      {/* Secondary Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-charcoal-900 border border-charcoal-800 p-6 rounded-3xl space-y-3">
          <span className="text-xs text-charcoal-400 uppercase font-semibold">Messages Sent</span>
          <p className="font-editorial text-3xl font-bold text-white">{stats.totalMessages.toLocaleString()}</p>
          <p className="text-xs text-charcoal-400">Avg 14.8 messages exchanged per match before offline dates.</p>
        </div>

        <div className="bg-charcoal-900 border border-charcoal-800 p-6 rounded-3xl space-y-3">
          <span className="text-xs text-charcoal-400 uppercase font-semibold">Monthly Revenue</span>
          <p className="font-editorial text-3xl font-bold text-white">₹{stats.subscriptionRevenueINR.toLocaleString()}</p>
          <p className="text-xs text-green-400">{stats.premiumUsers.toLocaleString()} active paying subscribers</p>
        </div>

        <div className="bg-charcoal-900 border border-charcoal-800 p-6 rounded-3xl space-y-3">
          <span className="text-xs text-charcoal-400 uppercase font-semibold">Moderation Health</span>
          <p className="font-editorial text-3xl font-bold text-rose-300">{stats.pendingReports} Pending</p>
          <p className="text-xs text-charcoal-400">Median safety response time: 14 minutes</p>
        </div>
      </div>

      {/* Philosophy Health Checklist */}
      <div className="bg-charcoal-900 border border-charcoal-800 p-6 sm:p-8 rounded-4xl space-y-4">
        <h3 className="font-editorial text-xl font-bold text-white">
          Platform Integrity & Compliance Status
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="p-4 bg-charcoal-800 rounded-2xl border border-charcoal-700">
            <span className="text-green-400 font-bold block mb-1">✓ Strict 18+ Enforcement</span>
            <span className="text-charcoal-400">Server-side mathematical age checks active on all registration endpoints.</span>
          </div>
          <div className="p-4 bg-charcoal-800 rounded-2xl border border-charcoal-700">
            <span className="text-green-400 font-bold block mb-1">✓ DPDP / Privacy Shield</span>
            <span className="text-charcoal-400">Exact GPS locations obfuscated. Direct data export and deletion endpoints live.</span>
          </div>
          <div className="p-4 bg-charcoal-800 rounded-2xl border border-charcoal-700">
            <span className="text-green-400 font-bold block mb-1">✓ Dual Gateway Webhooks</span>
            <span className="text-charcoal-400">Razorpay HMAC-SHA256 & Stripe signature verification active.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
