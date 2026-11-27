import Link from "next/link";
import { Heart, ShieldCheck, Lock, Sparkles } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-charcoal-900 text-cream-100 border-t border-burgundy-900/40 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 pb-12 border-b border-charcoal-700">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-burgundy-700 flex items-center justify-center text-white">
                <Heart className="w-4 h-4 fill-rose-soft text-rose-soft" />
              </div>
              <span className="font-editorial text-2xl font-bold tracking-tight text-white">
                MINGLE
              </span>
            </Link>
            <p className="text-charcoal-300 text-sm max-w-sm leading-relaxed">
              Meet someone who gets you. An intentional dating platform designed for genuine connections, thoughtful conversations, and authentic personalities.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-charcoal-800 text-rose-300 border border-charcoal-700">
                <ShieldCheck className="w-3.5 h-3.5" />
                Strictly 18+ Only
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-charcoal-800 text-cream-300 border border-charcoal-700">
                <Lock className="w-3.5 h-3.5" />
                Verified & Encrypted
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="text-xs uppercase tracking-wider font-semibold text-rose-300 mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-charcoal-300">
              <li>
                <Link href="/how-it-works" className="hover:text-white transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/features" className="hover:text-white transition-colors">
                  Discovery Experience
                </Link>
              </li>
              <li>
                <Link href="/safety" className="hover:text-white transition-colors">
                  Safety Center
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  Our Philosophy
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Safety & Guidelines */}
          <div>
            <h4 className="text-xs uppercase tracking-wider font-semibold text-rose-300 mb-4">
              Trust & Community
            </h4>
            <ul className="space-y-2.5 text-sm text-charcoal-300">
              <li>
                <Link href="/guidelines" className="hover:text-white transition-colors">
                  Community Guidelines
                </Link>
              </li>
              <li>
                <Link href="/safety" className="hover:text-white transition-colors">
                  Dating Advice & Safety
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Member Support
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-white transition-colors text-xs text-charcoal-500 hover:text-rose-300">
                  Staff Admin Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-xs uppercase tracking-wider font-semibold text-rose-300 mb-4">
              Legal & Privacy
            </h4>
            <ul className="space-y-2.5 text-sm text-charcoal-300">
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/privacy#cookies" className="hover:text-white transition-colors">
                  Cookie Settings
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-charcoal-300 gap-4">
          <p>© {new Date().getFullYear()} MINGLE Inc. All rights reserved. Less swiping. More meaningful connections.</p>
          <p className="text-charcoal-300">
            Crafted for discerning singles seeking authentic partnership.
          </p>
        </div>
      </div>
    </footer>
  );
}
