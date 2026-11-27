import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Heart, MessageSquare, CheckCircle2, ShieldCheck, ArrowRight, UserCheck } from "lucide-react";
import Link from "next/link";

export default function HowItWorksPage() {
  const steps = [
    {
      num: "01",
      title: "Build your authentic profile",
      description: "Upload up to six genuine photographs that represent your everyday life, choose three personality prompts, and select your core passions."
    },
    {
      num: "02",
      title: "Discover nuanced people",
      description: "Scroll through rich, editorial cards. See where someone studied, what they read, their relationship intentions, and their favorite weekend spots."
    },
    {
      num: "03",
      title: "Like something specific",
      description: "Tap the like icon on a specific photo or prompt response. Leave an optional intro note (e.g., 'That bookstore in Fort is my absolute favorite!')."
    },
    {
      num: "04",
      title: "Form a mutual connection",
      description: "When the other person likes you back or accepts your note, a match is confirmed and a private chat thread opens anchored to that original comment."
    },
    {
      num: "05",
      title: "Start an effortless conversation",
      description: "No awkward 'Hey' or dry small talk. Because your match started with a shared interest, conversations flow naturally into memorable dates."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-cream-100 text-charcoal-900">
      <Navbar />

      <main className="flex-1 pt-32 pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-4">
            <span className="text-xs uppercase tracking-widest font-semibold text-burgundy-700 bg-burgundy-50 px-3 py-1 rounded-full border border-burgundy-200">
              The Journey
            </span>
            <h1 className="font-editorial text-4xl sm:text-6xl font-bold text-charcoal-900 leading-tight">
              Dating designed to be human again.
            </h1>
            <p className="text-lg text-charcoal-700 max-w-2xl mx-auto leading-relaxed">
              Step-by-step, see how Mingle helps you skip the superficial games and connect with someone who truly matches your rhythm.
            </p>
          </div>

          {/* Stepper Breakdown */}
          <div className="space-y-6">
            {steps.map((step, idx) => (
              <div
                key={idx}
                className="bg-white p-8 rounded-3xl border border-burgundy-200/50 shadow-sm flex flex-col sm:flex-row items-start sm:items-center gap-6"
              >
                <div className="w-14 h-14 rounded-2xl bg-burgundy-50 text-burgundy-700 flex items-center justify-center font-bold text-xl font-editorial shrink-0">
                  {step.num}
                </div>
                <div className="space-y-1.5 flex-1">
                  <h3 className="font-editorial text-xl font-bold text-charcoal-900">
                    {step.title}
                  </h3>
                  <p className="text-sm text-charcoal-700 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Callout */}
          <div className="bg-burgundy-700 text-white p-8 sm:p-12 rounded-4xl text-center space-y-6 shadow-xl">
            <h2 className="font-editorial text-3xl font-bold">
              Ready to meet someone who gets you?
            </h2>
            <p className="text-rose-100 text-sm max-w-xl mx-auto">
              Registration takes less than 3 minutes. Verify your 18+ eligibility and start connecting with intention.
            </p>
            <div>
              <Link
                href="/register"
                className="inline-flex items-center gap-2 bg-white text-burgundy-800 hover:bg-cream-100 font-semibold px-8 py-3.5 rounded-full transition-all"
              >
                Get Started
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
