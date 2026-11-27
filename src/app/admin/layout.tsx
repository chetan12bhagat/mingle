import Link from "next/link";
import { 
  BarChart3, 
  Users, 
  ShieldAlert, 
  CreditCard, 
  Sliders, 
  Heart, 
  LogOut, 
  ArrowLeft,
  Lock
} from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex bg-charcoal-950 text-cream-100 font-sans selection:bg-rose-400 selection:text-charcoal-950">
      {/* Admin Sidebar */}
      <aside className="w-64 bg-charcoal-900 border-r border-charcoal-800 flex flex-col justify-between py-6 px-4 shrink-0 min-h-screen">
        <div className="space-y-8">
          {/* Logo & Badge */}
          <div className="px-3 space-y-1">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-burgundy-700 flex items-center justify-center text-white">
                <Heart className="w-4 h-4 fill-rose-soft text-rose-soft" />
              </div>
              <span className="font-editorial text-2xl font-bold tracking-tight text-white">
                MINGLE
              </span>
            </div>
            <div className="flex items-center gap-1.5 pt-1">
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-burgundy-900 text-rose-300 border border-burgundy-700 flex items-center gap-1">
                <Lock className="w-2.5 h-2.5" /> Staff Console
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5 text-xs font-semibold">
            <Link
              href="/admin"
              className="flex items-center gap-3 px-3.5 py-3 rounded-2xl text-charcoal-300 hover:bg-charcoal-800 hover:text-white transition-all"
            >
              <BarChart3 className="w-4 h-4 text-rose-300" />
              <span>Platform KPIs</span>
            </Link>

            <Link
              href="/admin/users"
              className="flex items-center gap-3 px-3.5 py-3 rounded-2xl text-charcoal-300 hover:bg-charcoal-800 hover:text-white transition-all"
            >
              <Users className="w-4 h-4 text-rose-300" />
              <span>User Accounts</span>
            </Link>

            <Link
              href="/admin/moderation"
              className="flex items-center gap-3 px-3.5 py-3 rounded-2xl text-charcoal-300 hover:bg-charcoal-800 hover:text-white transition-all"
            >
              <ShieldAlert className="w-4 h-4 text-rose-300" />
              <span>Moderation Queue</span>
            </Link>

            <Link
              href="/admin/subscriptions"
              className="flex items-center gap-3 px-3.5 py-3 rounded-2xl text-charcoal-300 hover:bg-charcoal-800 hover:text-white transition-all"
            >
              <CreditCard className="w-4 h-4 text-rose-300" />
              <span>Plans & Pricing</span>
            </Link>

            <Link
              href="/admin/settings"
              className="flex items-center gap-3 px-3.5 py-3 rounded-2xl text-charcoal-300 hover:bg-charcoal-800 hover:text-white transition-all"
            >
              <Sliders className="w-4 h-4 text-rose-300" />
              <span>Prompt Library</span>
            </Link>
          </nav>
        </div>

        {/* Return to App */}
        <div className="pt-6 border-t border-charcoal-800 space-y-2">
          <Link
            href="/discover"
            className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-charcoal-400 hover:text-rose-300 rounded-xl hover:bg-charcoal-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Member App</span>
          </Link>
        </div>
      </aside>

      {/* Main Admin Content Container */}
      <main className="flex-1 overflow-y-auto p-6 sm:p-10">
        {children}
      </main>
    </div>
  );
}
