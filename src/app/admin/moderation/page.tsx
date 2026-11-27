"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ShieldAlert, Check, X, Ban, AlertTriangle, ShieldCheck, Video, RefreshCw } from "lucide-react";
import { dbService } from "@/lib/db-client";
import { VideoVerificationSubmission } from "@/types";

export default function AdminModerationPage() {
  const [activeTab, setActiveTab] = useState<"reports" | "verifications">("verifications");
  const [verifications, setVerifications] = useState<VideoVerificationSubmission[]>([]);
  const [reports, setReports] = useState([
    {
      id: "rep_101",
      reported_name: "Karan",
      reported_age: 29,
      reporter_id: "usr_meera_02",
      reason: "Suspicious impersonation / stock photograph",
      details: "Profile photo resembles a commercial catalog model.",
      date: "14 mins ago",
      photo_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600",
      prompt_content: "I once spent three weeks in Ladakh filming snow leopards in -20°C."
    },
    {
      id: "rep_102",
      reported_name: "Rahul",
      reported_age: 26,
      reporter_id: "usr_ananya_04",
      reason: "Inappropriate introductory comment",
      details: "Attached remark felt aggressive and unwarranted.",
      date: "1 hour ago",
      photo_url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600",
      prompt_content: "My most controversial opinion: Meeting people online is a game."
    }
  ]);

  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    setVerifications(dbService.getPendingVerifications());
  }, []);

  const handleDismiss = (id: string) => {
    setReports(reports.filter(r => r.id !== id));
    setNotice("Report reviewed and dismissed as compliant with Community Guidelines.");
    setTimeout(() => setNotice(null), 3000);
  };

  const handleEnforceBan = (id: string, name: string) => {
    setReports(reports.filter(r => r.id !== id));
    setNotice(`Action executed: Account ${name} suspended and photos purged.`);
    setTimeout(() => setNotice(null), 3000);
  };

  const handleApproveVerification = (id: string, name: string) => {
    dbService.reviewVerification(id, "verified", "Approved by staff moderator.");
    setVerifications(dbService.getPendingVerifications());
    setNotice(`Video verification confirmed for ${name}. "Verified Profile" badge awarded.`);
    setTimeout(() => setNotice(null), 3500);
  };

  const handleRejectVerification = (id: string, name: string) => {
    dbService.reviewVerification(id, "rejected", "Rejected by moderator - Liveness prompt incomplete.");
    setVerifications(dbService.getPendingVerifications());
    setNotice(`Video verification rejected for ${name}. Badge revoked.`);
    setTimeout(() => setNotice(null), 3500);
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-editorial text-3xl font-bold text-white">
            Trust & Safety Moderation
          </h1>
          <p className="text-xs text-charcoal-400 mt-0.5">
            Audit live video verifications, investigate user reports, and maintain platform authenticity.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex items-center bg-charcoal-900 border border-charcoal-800 p-1 rounded-2xl">
          <button
            onClick={() => setActiveTab("verifications")}
            className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === "verifications"
                ? "bg-burgundy-700 text-white shadow-sm"
                : "text-charcoal-400 hover:text-white"
            }`}
          >
            <Video className="w-3.5 h-3.5" />
            <span>Video Verifications ({verifications.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("reports")}
            className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === "reports"
                ? "bg-burgundy-700 text-white shadow-sm"
                : "text-charcoal-400 hover:text-white"
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>User Reports ({reports.length})</span>
          </button>
        </div>
      </div>

      {notice && (
        <div className="p-3.5 bg-burgundy-900/60 border border-burgundy-700 text-rose-200 rounded-2xl text-xs font-semibold animate-in fade-in">
          {notice}
        </div>
      )}

      {/* TAB 1: VIDEO VERIFICATIONS */}
      {activeTab === "verifications" && (
        <div className="space-y-4">
          {verifications.length > 0 ? (
            verifications.map((item) => (
              <div
                key={item.id}
                className="bg-charcoal-900 border border-charcoal-800 rounded-3xl p-6 shadow-xl flex flex-col md:flex-row items-start gap-6"
              >
                {/* Video Playback Container */}
                <div className="relative w-44 h-60 rounded-2xl overflow-hidden shrink-0 border border-charcoal-700 bg-black shadow-md">
                  <video
                    src={item.video_url}
                    controls
                    playsInline
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[9px] font-bold bg-charcoal-900/80 text-white backdrop-blur-sm">
                    Selfie Video
                  </span>
                </div>

                {/* Verification Metadata & Actions */}
                <div className="flex-1 min-w-0 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-baseline gap-2">
                      <h3 className="font-editorial text-lg font-bold text-white flex items-center gap-1.5">
                        {item.user_name}
                        {item.status === "verified" && (
                          <ShieldCheck className="w-4 h-4 text-rose-300" />
                        )}
                      </h3>
                      <span className="text-xs text-charcoal-500 font-normal">
                        Submitted {new Date(item.submitted_at).toLocaleDateString()}
                      </span>
                    </div>

                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                      item.status === "verified"
                        ? "bg-green-950 text-green-400 border-green-800"
                        : item.status === "rejected"
                        ? "bg-red-950 text-red-400 border-red-800"
                        : "bg-amber-950 text-amber-400 border-amber-800"
                    }`}>
                      {item.status === "verified" ? "Verified" : item.status === "rejected" ? "Rejected" : "Pending Audit"}
                    </span>
                  </div>

                  <div className="p-3 bg-charcoal-950 rounded-2xl border border-charcoal-800 space-y-1 text-xs">
                    <p className="text-rose-300 font-bold uppercase tracking-wider text-[10px]">
                      Required Liveness Challenge
                    </p>
                    <p className="text-charcoal-200 font-medium">"{item.challenge_prompt}"</p>
                  </div>

                  {item.reviewer_notes && (
                    <p className="text-[11px] text-charcoal-400 italic">
                      Staff Note: {item.reviewer_notes}
                    </p>
                  )}

                  {/* Actions */}
                  <div className="flex items-center gap-3 pt-2">
                    {item.status !== "verified" ? (
                      <button
                        onClick={() => handleApproveVerification(item.id, item.user_name)}
                        className="px-4 py-2 bg-green-900/80 hover:bg-green-800 border border-green-700 text-green-200 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all"
                      >
                        <Check className="w-3.5 h-3.5" />
                        Approve & Award Badge
                      </button>
                    ) : (
                      <button
                        onClick={() => handleRejectVerification(item.id, item.user_name)}
                        className="px-4 py-2 bg-charcoal-800 hover:bg-charcoal-700 text-charcoal-300 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
                      >
                        <X className="w-3.5 h-3.5" />
                        Revoke Verification
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-charcoal-900 border border-charcoal-800 p-12 rounded-3xl text-center space-y-3">
              <ShieldCheck className="w-10 h-10 text-rose-300 mx-auto" />
              <h3 className="font-editorial text-xl font-bold text-white">No Verification Submissions</h3>
              <p className="text-xs text-charcoal-400 max-w-sm mx-auto">
                All submitted selfie videos have been processed and verified.
              </p>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: USER REPORTS */}
      {activeTab === "reports" && (
        <div className="space-y-4">
          {reports.length > 0 ? (
            reports.map((report) => (
              <div
                key={report.id}
                className="bg-charcoal-900 border border-charcoal-800 rounded-3xl p-6 shadow-xl flex flex-col md:flex-row items-start gap-6"
              >
                {/* Flagged Portrait Preview */}
                <div className="relative w-32 h-40 rounded-2xl overflow-hidden shrink-0 border border-charcoal-700">
                  <Image
                    src={report.photo_url}
                    alt={report.reported_name}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Report Information */}
                <div className="flex-1 min-w-0 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-baseline gap-2">
                      <h3 className="font-editorial text-lg font-bold text-white">
                        {report.reported_name}, {report.reported_age}
                      </h3>
                      <span className="text-xs text-charcoal-500 font-normal">Reported {report.date}</span>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-red-950 text-red-400 border border-red-800">
                      High Priority
                    </span>
                  </div>

                  <div className="p-3 bg-charcoal-950 rounded-2xl border border-charcoal-800 space-y-1 text-xs">
                    <p className="text-rose-300 font-bold">Reason: {report.reason}</p>
                    <p className="text-charcoal-300">"{report.details}"</p>
                  </div>

                  <div className="text-xs text-charcoal-400">
                    <span className="font-semibold text-charcoal-300">Sample prompt: </span>
                    "{report.prompt_content}"
                  </div>

                  {/* Staff Actions */}
                  <div className="flex items-center gap-3 pt-2">
                    <button
                      onClick={() => handleDismiss(report.id)}
                      className="px-4 py-2 bg-charcoal-800 hover:bg-charcoal-700 text-charcoal-300 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
                    >
                      <Check className="w-3.5 h-3.5" />
                      Dismiss (Compliant)
                    </button>

                    <button
                      onClick={() => handleEnforceBan(report.id, report.reported_name)}
                      className="px-4 py-2 bg-red-950 hover:bg-red-900 border border-red-800 text-red-200 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all"
                    >
                      <Ban className="w-3.5 h-3.5" />
                      Issue Suspension & Ban
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-charcoal-900 border border-charcoal-800 p-12 rounded-3xl text-center space-y-3">
              <ShieldAlert className="w-10 h-10 text-rose-300 mx-auto" />
              <h3 className="font-editorial text-xl font-bold text-white">Queue is Clear</h3>
              <p className="text-xs text-charcoal-400 max-w-sm mx-auto">
                All user reports and image reviews have been resolved.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
