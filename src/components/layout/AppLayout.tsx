"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Compass, 
  Heart, 
  Users, 
  MessageCircle, 
  User, 
  SlidersHorizontal, 
  Sparkles, 
  Shield, 
  CreditCard, 
  Settings, 
  LogOut,
  Bell,
  MapPin
} from "lucide-react";
import { dbService } from "@/lib/db-client";
import { useState, useEffect } from "react";

export function AppSidebar() {
  const pathname = usePathname();
  const [likesCount, setLikesCount] = useState(0);
  const [matchesCount, setMatchesCount] = useState(0);
  const [unreadNotifs, setUnreadNotifs] = useState(0);
  const [userProfile, setUserProfile] = useState(() => dbService.getCurrentUser());

  useEffect(() => {
    setUserProfile(dbService.getCurrentUser());
    setLikesCount(dbService.getIncomingLikes().length);
    setMatchesCount(dbService.getMatches().length);
    setUnreadNotifs(dbService.getNotifications().filter(n => !n.is_read).length);
  }, [pathname]);

  const navItems = [
    { label: "Discover", href: "/discover", icon: Compass },
    { 
      label: "Incoming Likes", 
      href: "/likes", 
      icon: Heart, 
      badge: likesCount > 0 ? likesCount : undefined 
    },
    { 
      label: "Matches", 
      href: "/matches", 
      icon: Users, 
      badge: matchesCount > 0 ? matchesCount : undefined 
    },
    { label: "Messages", href: "/messages", icon: MessageCircle },
    { 
      label: "Notifications", 
      href: "/notifications", 
      icon: Bell, 
      badge: unreadNotifs > 0 ? unreadNotifs : undefined 
    },
    { label: "My Profile", href: "/profile", icon: User },
    { label: "Preferences", href: "/preferences", icon: SlidersHorizontal },
    { label: "Subscription", href: "/subscription", icon: CreditCard },
    { label: "Settings", href: "/settings", icon: Settings },
  ];

  return (
    <aside className="w-64 bg-cream-50 border-r border-burgundy-200/50 flex flex-col justify-between py-6 px-4 shrink-0 min-h-screen">
      {/* Brand Header */}
      <div className="space-y-8">
        <Link href="/discover" className="flex items-center gap-2.5 px-3">
          <div className="w-9 h-9 rounded-full bg-burgundy-700 flex items-center justify-center text-white shadow-sm">
            <Heart className="w-5 h-5 fill-rose-soft text-rose-soft" />
          </div>
          <div>
            <span className="font-editorial text-2xl font-bold tracking-tight text-burgundy-700 block leading-none">
              MINGLE
            </span>
            <span className="text-[10px] tracking-wide text-charcoal-500 uppercase font-medium">
              Intentional Dating
            </span>
          </div>
        </Link>

        {/* Navigation Items */}
        <nav className="space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center justify-between px-3.5 py-3 rounded-2xl text-xs font-semibold transition-all ${
                  isActive
                    ? "bg-burgundy-700 text-white shadow-sm"
                    : "text-charcoal-700 hover:bg-cream-200/80 hover:text-burgundy-800"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? "text-white" : "text-charcoal-500"}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      isActive
                        ? "bg-white text-burgundy-700"
                        : "bg-burgundy-100 text-burgundy-800"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer Profile Mini-card & Logout */}
      <div className="pt-6 border-t border-burgundy-200/50 space-y-3">
        <Link
          href="/profile"
          className="flex items-center gap-3 p-2.5 rounded-2xl hover:bg-cream-200/60 transition-all"
        >
          <div className="w-9 h-9 rounded-full bg-burgundy-100 border border-burgundy-300 flex items-center justify-center font-bold text-burgundy-800 text-xs overflow-hidden">
            {userProfile?.photos?.[0]?.photo_url ? (
              <img src={userProfile.photos[0].photo_url} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              userProfile?.first_name ? userProfile.first_name[0].toUpperCase() : "M"
            )}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-charcoal-900 truncate">
              {userProfile?.first_name ? `${userProfile.first_name}${userProfile.age ? `, ${userProfile.age}` : ""}` : "My Profile"}
            </p>
            <p className="text-[11px] text-charcoal-500 truncate">
              {userProfile?.city ? userProfile.city.split(",")[0] : "Set Location"} • Free Member
            </p>
          </div>
        </Link>

        <Link
          href="/"
          className="flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-charcoal-500 hover:text-red-700 rounded-xl hover:bg-red-50 transition-colors w-full"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </Link>
      </div>
    </aside>
  );
}

export function AppRightSidebar() {
  const [limits, setLimits] = useState({ used: 1, total: 5, unlimited: false });
  const [userCity, setUserCity] = useState("your location");

  useEffect(() => {
    setLimits(dbService.getDailyLikesRemaining());
    const cur = dbService.getCurrentUser();
    if (cur.city) {
      setUserCity(cur.city.split(",")[0]);
    }
  }, []);

  return (
    <aside className="w-72 bg-cream-50 border-l border-burgundy-200/50 p-6 hidden xl:flex flex-col gap-6 shrink-0 min-h-screen">
      {/* Daily Likes Meter */}
      <div className="bg-white p-5 rounded-3xl border border-burgundy-200/60 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-charcoal-800 uppercase tracking-wider">
            Daily Intentional Likes
          </span>
          <span className="text-xs font-bold text-burgundy-700">
            {limits.unlimited ? "Unlimited" : `${limits.used} / ${limits.total}`}
          </span>
        </div>

        <div className="w-full bg-cream-200 h-2 rounded-full overflow-hidden">
          <div
            className="bg-burgundy-700 h-full rounded-full transition-all duration-300"
            style={{ width: limits.unlimited ? "100%" : `${(limits.used / limits.total) * 100}%` }}
          />
        </div>

        <p className="text-[11px] text-charcoal-500 leading-snug">
          Controlled limits cultivate thoughtful consideration for each person. Resets at midnight.
        </p>

        <Link
          href="/subscription"
          className="inline-flex items-center justify-center gap-1.5 w-full py-2 bg-burgundy-50 hover:bg-burgundy-100 text-burgundy-800 rounded-xl text-xs font-semibold transition-all"
        >
          <Sparkles className="w-3.5 h-3.5 text-burgundy-700" />
          Get Unlimited with Plus
        </Link>
      </div>

      {/* Location Radius Widget */}
      <div className="bg-white p-5 rounded-3xl border border-burgundy-200/60 shadow-sm space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-charcoal-800 uppercase tracking-wider flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-burgundy-700" />
            Location Match
          </span>
          <span className="text-xs font-bold text-burgundy-700 bg-burgundy-50 px-2 py-0.5 rounded-full border border-burgundy-200">
            30 km
          </span>
        </div>
        <p className="text-[11px] text-charcoal-500 leading-snug">
          Matches restricted around {userCity} & neighboring hubs under 30 km.
        </p>
        <Link
          href="/preferences"
          className="text-[11px] font-semibold text-burgundy-700 hover:underline block text-right"
        >
          Configure Radius →
        </Link>
      </div>

      {/* Intentional Dating Tip */}
      <div className="bg-cream-100 p-5 rounded-3xl border border-burgundy-200/50 space-y-2">
        <span className="text-[11px] font-semibold text-burgundy-700 uppercase tracking-wide">
          Mingle Philosophy
        </span>
        <h4 className="font-editorial text-sm font-bold text-charcoal-900">
          "Don't just like photos—comment on ideas."
        </h4>
        <p className="text-xs text-charcoal-600 leading-relaxed">
          Profiles with specific prompt replies generate 3.4x more in-depth responses than standard heart likes.
        </p>
      </div>

      {/* Safety Quick Link */}
      <div className="bg-white p-4 rounded-2xl border border-burgundy-200/50 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Shield className="w-4 h-4 text-burgundy-700" />
          <span className="text-xs font-semibold text-charcoal-800">Safety & Verification</span>
        </div>
        <Link href="/safety" className="text-xs text-burgundy-700 hover:underline font-medium">
          View
        </Link>
      </div>
    </aside>
  );
}

export function MobileNavBar() {
  const pathname = usePathname();

  const navItems = [
    { label: "Discover", href: "/discover", icon: Compass },
    { label: "Likes", href: "/likes", icon: Heart },
    { label: "Matches", href: "/matches", icon: Users },
    { label: "Messages", href: "/messages", icon: MessageCircle },
    { label: "Profile", href: "/profile", icon: User },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-cream-50/95 backdrop-blur-md border-t border-burgundy-200/60 px-4 py-2 flex items-center justify-around shadow-lg">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-all ${
              isActive ? "text-burgundy-700 font-bold" : "text-charcoal-500 hover:text-charcoal-800"
            }`}
          >
            <Icon className={`w-5 h-5 ${isActive ? "text-burgundy-700" : "text-charcoal-400"}`} />
            <span className="text-[10px]">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
