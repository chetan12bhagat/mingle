import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Sparkles, SlidersHorizontal, Heart, Shield, MessageSquare, Zap } from "lucide-react";
import Link from "next/link";

export default function FeaturesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream-100 text-charcoal-900">
      <Navbar />

      <main className="flex-1 pt-32 pb-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-4">
            <span className="text-xs uppercase tracking-widest font-semibold text-burgundy-700 bg-burgundy-50 px-3 py-1 rounded-full border border-burgundy-200">
              Platform Architecture
            </span>
            <h1 className="font-editorial text-4xl sm:text-6xl font-bold text-charcoal-900 leading-tight">
              Features crafted for authentic romantic chemistry.
            </h1>
            <p className="text-lg text-charcoal-700 max-w-2xl mx-auto leading-relaxed">
              Explore how every single interaction in Mingle was carefully engineered to eliminate superficial friction and spotlight genuine compatibility.
            </p>
          </div>

          {/* Grid of features */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-3xl border border-burgundy-200/50 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-burgundy-50 text-burgundy-700 flex items-center justify-center">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="font-editorial text-2xl font-bold text-charcoal-900">Content-Specific Likes</h3>
              <p className="text-sm text-charcoal-700 leading-relaxed">
                Like an individual travel photograph, a witty reply to a Sunday routine prompt, or an obscure book interest. It shows that you paid attention to who they are.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-burgundy-200/50 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-burgundy-50 text-burgundy-700 flex items-center justify-center">
                <MessageSquare className="w-6 h-6" />
              </div>
              <h3 className="font-editorial text-2xl font-bold text-charcoal-900">Introductory Comments</h3>
              <p className="text-sm text-charcoal-700 leading-relaxed">
                Add an optional 250-character introductory comment with your like. When matched, your comment forms the opening anchor of your real-time conversation.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-burgundy-200/50 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-burgundy-50 text-burgundy-700 flex items-center justify-center">
                <SlidersHorizontal className="w-6 h-6" />
              </div>
              <h3 className="font-editorial text-2xl font-bold text-charcoal-900">Explainable Compatibility</h3>
              <p className="text-sm text-charcoal-700 leading-relaxed">
                We clearly label why someone appears in your recommendations: shared interests, identical relationship horizons, and mutual neighborhood proximity.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-burgundy-200/50 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-burgundy-50 text-burgundy-700 flex items-center justify-center">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="font-editorial text-2xl font-bold text-charcoal-900">Controlled Pacing</h3>
              <p className="text-sm text-charcoal-700 leading-relaxed">
                Default daily like limits curb robotic swiping, ensuring every like you send and receive comes from thoughtful, deliberate consideration.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
