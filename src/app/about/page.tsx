import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Heart, Compass, ShieldCheck, Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream-100 text-charcoal-900">
      <Navbar />

      <main className="flex-1 pt-32 pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Header */}
          <div className="text-center space-y-4">
            <span className="text-xs uppercase tracking-widest font-semibold text-burgundy-700 bg-burgundy-50 px-3 py-1 rounded-full border border-burgundy-200">
              Our Story & Ethos
            </span>
            <h1 className="font-editorial text-4xl sm:text-6xl font-bold text-charcoal-900 leading-tight">
              We built Mingle for people who value depth over volume.
            </h1>
            <p className="text-lg text-charcoal-700 max-w-2xl mx-auto leading-relaxed">
              Dating apps transformed modern romance into a slot machine. Mingle is the antidote: an intentional sanctuary designed for thoughtful, articulate individuals seeking authentic connection.
            </p>
          </div>

          {/* Hero Image */}
          <div className="relative h-[380px] sm:h-[450px] rounded-4xl overflow-hidden shadow-editorial border border-burgundy-200/50">
            <Image
              src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1600&q=80"
              alt="Two people engaged in deep conversation over coffee"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/70 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <p className="font-editorial text-2xl font-bold">"Meet someone who gets you."</p>
              <p className="text-xs text-rose-200">The founding principle behind every interaction on Mingle.</p>
            </div>
          </div>

          {/* Core Values */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-3xl border border-burgundy-200/50 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-burgundy-50 text-burgundy-700 flex items-center justify-center font-bold">
                <Heart className="w-5 h-5" />
              </div>
              <h3 className="font-editorial text-xl font-bold">Intentional Discovery</h3>
              <p className="text-xs text-charcoal-700 leading-relaxed">
                We believe you can't summarize a human soul in a two-second swipe. Our profiles highlight ideas, values, humor, and daily rituals.
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-burgundy-200/50 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-burgundy-50 text-burgundy-700 flex items-center justify-center font-bold">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="font-editorial text-xl font-bold">Content-Specific Likes</h3>
              <p className="text-xs text-charcoal-700 leading-relaxed">
                Matches are born from conversations. Liking a specific photo or answer allows you to leave a thoughtful introductory remark immediately.
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-burgundy-200/50 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-burgundy-50 text-burgundy-700 flex items-center justify-center font-bold">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-editorial text-xl font-bold">Uncompromising Safety</h3>
              <p className="text-xs text-charcoal-700 leading-relaxed">
                Strict 18+ verification, human moderation queues, and zero tolerance for impersonation create a protected, dignified environment.
              </p>
            </div>
          </div>

          {/* Philosophy Statement */}
          <div className="bg-cream-200/80 p-8 sm:p-12 rounded-4xl border border-burgundy-200/60 space-y-6">
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-charcoal-900">
              Our Promise: Less Swiping. More Meaningful Connections.
            </h2>
            <p className="text-charcoal-700 leading-relaxed text-sm sm:text-base">
              The modern dating ecosystem is fraught with burnout, ghosting, and superficial fatigue. Mingle is structured to pace interactions, reward authenticity, and celebrate individuality. We celebrate members who express vulnerability and provide transparent compatibility signals so you know whether your lives align from day one.
            </p>
            <div className="pt-2">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 bg-burgundy-700 hover:bg-burgundy-800 text-white font-medium text-sm px-6 py-3 rounded-full transition-all"
              >
                Join Our Community
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
