"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Heart, Menu, X, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-cream-100/90 backdrop-blur-md shadow-sm border-b border-burgundy-200/50 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-full bg-burgundy-700 flex items-center justify-center text-white shadow-md transition-transform group-hover:scale-105">
              <Heart className="w-5 h-5 fill-rose-soft text-rose-soft" />
            </div>
            <span className="font-editorial text-2xl font-bold tracking-tight text-burgundy-700">
              MINGLE
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-charcoal-700">
            <Link
              href="/how-it-works"
              className="hover:text-burgundy-700 transition-colors"
            >
              How It Works
            </Link>
            <Link
              href="/features"
              className="hover:text-burgundy-700 transition-colors"
            >
              Discover
            </Link>
            <Link
              href="/safety"
              className="hover:text-burgundy-700 transition-colors flex items-center gap-1.5"
            >
              <ShieldCheck className="w-4 h-4 text-burgundy-600" />
              Safety
            </Link>
            <Link
              href="/about"
              className="hover:text-burgundy-700 transition-colors"
            >
              About
            </Link>
          </nav>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/login"
              className="text-sm font-medium text-charcoal-900 hover:text-burgundy-700 transition-colors px-3 py-2"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center gap-2 bg-burgundy-700 hover:bg-burgundy-800 text-white text-sm font-medium px-5 py-2.5 rounded-full shadow-md transition-all hover:shadow-lg active:scale-95"
            >
              Join Mingle
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-charcoal-700 hover:text-burgundy-700 rounded-lg"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-6 pt-2 bg-cream-50 rounded-2xl border border-burgundy-200/60 p-5 shadow-xl space-y-4 animate-in fade-in slide-in-from-top-4 duration-200">
            <Link
              href="/how-it-works"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-medium text-charcoal-800 hover:text-burgundy-700 py-2 border-b border-cream-200"
            >
              How It Works
            </Link>
            <Link
              href="/features"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-medium text-charcoal-800 hover:text-burgundy-700 py-2 border-b border-cream-200"
            >
              Discover
            </Link>
            <Link
              href="/safety"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-medium text-charcoal-800 hover:text-burgundy-700 py-2 border-b border-cream-200"
            >
              Safety Center
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-medium text-charcoal-800 hover:text-burgundy-700 py-2 border-b border-cream-200"
            >
              About Mingle
            </Link>
            <div className="pt-2 flex flex-col gap-3">
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2.5 text-sm font-medium text-charcoal-900 bg-cream-200 rounded-xl"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2.5 text-sm font-medium text-white bg-burgundy-700 rounded-xl shadow-md"
              >
                Join Mingle
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
