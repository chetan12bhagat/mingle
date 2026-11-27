"use client";

import { AppSidebar, AppRightSidebar, MobileNavBar } from "@/components/layout/AppLayout";

export default function ProtectedAppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex bg-cream-100 text-charcoal-900">
      {/* Desktop Left Navigation */}
      <div className="hidden md:block">
        <AppSidebar />
      </div>

      {/* Center Dynamic Work Area */}
      <main className="flex-1 max-w-full pb-20 md:pb-6 overflow-y-auto min-h-screen">
        {children}
      </main>

      {/* Desktop Right Insights Area */}
      <AppRightSidebar />

      {/* Mobile Bottom Navigation */}
      <MobileNavBar />
    </div>
  );
}
