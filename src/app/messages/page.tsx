"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import ProtectedAppLayout from "@/components/layout/DashboardShell";
import { dbService } from "@/lib/db-client";
import Link from "next/link";
import { MessageCircle, Sparkles } from "lucide-react";

export default function MessagesIndexPage() {
  const router = useRouter();

  useEffect(() => {
    const matches = dbService.getMatches();
    if (matches.length > 0) {
      router.replace(`/messages/${matches[0].conversation_id}`);
    }
  }, [router]);

  return (
    <ProtectedAppLayout>
      <div className="max-w-2xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="w-14 h-14 rounded-full bg-burgundy-50 text-burgundy-700 flex items-center justify-center mx-auto">
          <MessageCircle className="w-7 h-7" />
        </div>
        <h2 className="font-editorial text-2xl font-bold text-charcoal-900">
          Your Conversations
        </h2>
        <p className="text-xs text-charcoal-600 max-w-sm mx-auto">
          You don't have any active conversations yet. Match with someone from Discover or accept an incoming like.
        </p>
        <div className="pt-2">
          <Link
            href="/discover"
            className="inline-block px-6 py-2.5 bg-burgundy-700 text-white rounded-full text-xs font-semibold shadow-md"
          >
            Start Discovering
          </Link>
        </div>
      </div>
    </ProtectedAppLayout>
  );
}
