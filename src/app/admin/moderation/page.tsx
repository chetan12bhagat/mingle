"use client";

import { useState } from "react";
import Image from "next/image";
import { ShieldAlert, Check, X, Ban, AlertTriangle } from "lucide-react";

export default function AdminModerationPage() {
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

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h1 className="font-editorial text-3xl font-bold text-white">
          Content Moderation Queue
        </h1>
        <p className="text-xs text-charcoal-400 mt-0.5">
          Review flagged profiles, user reports, and potential community standard violations.
        </p>
      </div>

      {notice && (
        <div className="p-3 bg-burgundy-900/60 border border-burgundy-700 text-rose-200 rounded-2xl text-xs font-semibold">
          {notice}
        </div>
      )}

      {reports.length > 0 ? (
        <div className="space-y-4">
          {reports.map((report) => (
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
          ))}
        </div>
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
  );
}
