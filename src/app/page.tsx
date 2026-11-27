import Link from "next/link";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { 
  Heart, 
  MessageSquare, 
  ShieldCheck, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Compass, 
  Lock, 
  Users, 
  Eye, 
  SlidersHorizontal 
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream-100 text-charcoal-900 selection:bg-burgundy-700 selection:text-white">
      <Navbar />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden">
          {/* Subtle background ambient blur */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rose-soft/50 rounded-full blur-3xl pointer-events-none -z-10" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
              {/* Left Column: Editorial Headline & Copy */}
              <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-burgundy-50 border border-burgundy-200 text-burgundy-700 text-xs font-semibold tracking-wide uppercase">
                  <Sparkles className="w-3.5 h-3.5 text-burgundy-600" />
                  Less Swiping. More Meaningful Connections.
                </div>

                <h1 className="font-editorial text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-charcoal-900 leading-[1.08]">
                  Meet someone <br />
                  <span className="italic font-normal text-burgundy-700">who gets you.</span>
                </h1>

                <p className="text-lg sm:text-xl text-charcoal-700 max-w-2xl leading-relaxed mx-auto lg:mx-0">
                  Discover real connections through shared passions, nuanced conversations, and authentic personalities. No superficial card swipes—just intentional dating designed for genuine chemistry.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                  <Link
                    href="/register"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-burgundy-700 hover:bg-burgundy-800 text-white font-medium text-base px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 active:scale-95"
                  >
                    Join Mingle
                    <ArrowRight className="w-5 h-5" />
                  </Link>

                  <Link
                    href="/how-it-works"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-cream-200/80 hover:bg-cream-300 text-charcoal-900 font-medium text-base px-8 py-4 rounded-full border border-burgundy-200/60 transition-all duration-200"
                  >
                    Explore How It Works
                  </Link>
                </div>

                {/* Trust Proof Badges */}
                <div className="pt-6 border-t border-burgundy-200/60 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-charcoal-700">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-burgundy-700" />
                    <span>Strict 18+ Verified Profiles</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-burgundy-700" />
                    <span>No Algorithm Games</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Lock className="w-4 h-4 text-burgundy-700" />
                    <span>Private & Secure Messaging</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Interactive Editorial Card Mockup */}
              <div className="lg:col-span-5 relative">
                <div className="relative mx-auto max-w-sm sm:max-w-md">
                  {/* Outer Frame with Luxury Border */}
                  <div className="bg-white p-3 rounded-4xl shadow-editorial border border-burgundy-200/50">
                    <div className="relative h-[480px] sm:h-[520px] rounded-3xl overflow-hidden group">
                      <Image
                        src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80"
                        alt="Editorial Portrait"
                        fill
                        priority
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 via-charcoal-950/20 to-transparent" />

                      {/* Floating Prompt Card Overlay */}
                      <div className="absolute top-4 left-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-burgundy-100">
                        <div className="flex items-center justify-between text-xs text-burgundy-700 font-semibold mb-1">
                          <span>Personality Prompt</span>
                          <span className="flex items-center gap-1 text-[11px] bg-rose-soft px-2 py-0.5 rounded-full text-burgundy-800">
                            <Heart className="w-3 h-3 fill-burgundy-700 text-burgundy-700" /> 12 Likes
                          </span>
                        </div>
                        <p className="font-editorial text-sm font-bold text-charcoal-900 mb-1">
                          "My ideal Sunday looks like..."
                        </p>
                        <p className="text-xs text-charcoal-700 leading-snug">
                          Morning pour-over, browsing architectural books in Fort, and homemade sourdough focaccia.
                        </p>
                      </div>

                      {/* Bottom Profile Info */}
                      <div className="absolute bottom-4 left-4 right-4 text-white">
                        <div className="flex items-baseline gap-2">
                          <h2 className="font-editorial text-2xl font-bold">Meera</h2>
                          <span className="text-lg font-light text-rose-200">26</span>
                        </div>
                        <p className="text-xs text-rose-100/90 mt-0.5">
                          Product Strategist & Writer • Bengaluru, Indiranagar
                        </p>

                        <div className="flex flex-wrap gap-1.5 mt-3">
                          <span className="text-[11px] bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-full text-white">
                            Long-Term Partner
                          </span>
                          <span className="text-[11px] bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-full text-white">
                            Specialty Coffee
                          </span>
                          <span className="text-[11px] bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-full text-white">
                            Philosophy & Books
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Floating Action Badge */}
                  <div className="absolute -bottom-6 -right-4 sm:-right-6 bg-white p-4 rounded-2xl shadow-xl border border-burgundy-200 flex items-center gap-3 animate-bounce duration-1000">
                    <div className="w-10 h-10 rounded-full bg-burgundy-700 text-white flex items-center justify-center">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-charcoal-900">Introductory Message</p>
                      <p className="text-[11px] text-charcoal-500">"Which coffee roast is your go-to?"</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION A: HOW MINGLE WORKS */}
        <section className="py-24 bg-cream-200/50 border-y border-burgundy-200/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <h2 className="text-xs uppercase tracking-widest font-semibold text-burgundy-700">
                The Intentional Flow
              </h2>
              <p className="font-editorial text-3xl sm:text-5xl font-bold text-charcoal-900">
                How Mingle creates real chemistry
              </p>
              <p className="text-base sm:text-lg text-charcoal-700">
                We replaced mindless swiping with specific, content-driven appreciation so every match begins with an actual conversation starter.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Step 1 */}
              <div className="bg-white p-8 rounded-3xl border border-burgundy-200/50 shadow-sm hover:shadow-editorial transition-all space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-burgundy-50 text-burgundy-700 flex items-center justify-center font-bold text-lg font-editorial">
                  01
                </div>
                <h3 className="font-editorial text-xl font-bold text-charcoal-900">
                  Build Your Expressive Profile
                </h3>
                <p className="text-sm text-charcoal-700 leading-relaxed">
                  Upload up to six high-resolution portraits, select three distinct personality prompts from our library, and pick interests that truly define your everyday life.
                </p>
              </div>

              {/* Step 2 */}
              <div className="bg-white p-8 rounded-3xl border border-burgundy-200/50 shadow-sm hover:shadow-editorial transition-all space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-burgundy-50 text-burgundy-700 flex items-center justify-center font-bold text-lg font-editorial">
                  02
                </div>
                <h3 className="font-editorial text-xl font-bold text-charcoal-900">
                  Like Something Specific
                </h3>
                <p className="text-sm text-charcoal-700 leading-relaxed">
                  Don't just swipe on someone's appearance. Double-tap a quirky photo caption or reply directly to their prompt answer with an optional introductory note.
                </p>
              </div>

              {/* Step 3 */}
              <div className="bg-white p-8 rounded-3xl border border-burgundy-200/50 shadow-sm hover:shadow-editorial transition-all space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-burgundy-50 text-burgundy-700 flex items-center justify-center font-bold text-lg font-editorial">
                  03
                </div>
                <h3 className="font-editorial text-xl font-bold text-charcoal-900">
                  Mutual Match & Spark Conversation
                </h3>
                <p className="text-sm text-charcoal-700 leading-relaxed">
                  When interest is mutual, a private real-time chat unlocks seamlessly anchored to the exact comment that brought you two together.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION B: WHY MINGLE */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-6">
                <h2 className="text-xs uppercase tracking-widest font-semibold text-burgundy-700">
                  The Mingle Difference
                </h2>
                <h3 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal-900 leading-tight">
                  Designed for dates, not endless digital scrolling.
                </h3>
                <p className="text-base text-charcoal-700 leading-relaxed">
                  Mainstream apps reward speed, volume, and superficial attraction. Mingle was built on the belief that a relationship begins with understanding someone's worldview, passions, and sense of humor.
                </p>

                <div className="space-y-4 pt-2">
                  <div className="flex items-start gap-3.5">
                    <div className="w-6 h-6 rounded-full bg-burgundy-100 text-burgundy-700 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-charcoal-900 text-sm">Targeted Prompts</h4>
                      <p className="text-xs text-charcoal-700">Profiles display unedited answers to reveal how someone thinks, laughs, and spends their weekends.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-6 h-6 rounded-full bg-burgundy-100 text-burgundy-700 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-charcoal-900 text-sm">Zero Silent Matches</h4>
                      <p className="text-xs text-charcoal-700">Because 72% of likes include an intro comment, conversations start effortlessly without generic 'hey' messages.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-6 h-6 rounded-full bg-burgundy-100 text-burgundy-700 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-charcoal-900 text-sm">Curated Pacing</h4>
                      <p className="text-xs text-charcoal-700">Configurable daily limits prevent swipe fatigue and encourage users to genuinely evaluate every profile.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Side Graphic Gallery */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="relative h-64 rounded-3xl overflow-hidden shadow-md">
                    <Image
                      src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80"
                      alt="Member portrait"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="bg-white p-6 rounded-3xl border border-burgundy-200/60 shadow-sm">
                    <p className="text-xs text-burgundy-700 font-semibold">Shared Intent</p>
                    <p className="font-editorial text-lg font-bold text-charcoal-900 mt-1">94% Seeking Long-Term</p>
                    <p className="text-xs text-charcoal-700 mt-1">Clear relationship goals filter out ambiguity before you say hello.</p>
                  </div>
                </div>

                <div className="space-y-4 pt-8">
                  <div className="bg-burgundy-700 text-white p-6 rounded-3xl shadow-lg">
                    <Sparkles className="w-6 h-6 text-rose-soft mb-2" />
                    <p className="font-editorial text-lg font-bold">Explainable Compatibility</p>
                    <p className="text-xs text-rose-100 mt-1">We show exactly why someone was recommended to you.</p>
                  </div>
                  <div className="relative h-64 rounded-3xl overflow-hidden shadow-md">
                    <Image
                      src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80"
                      alt="Member portrait"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION C: FEATURES SHOWCASE */}
        <section className="py-24 bg-cream-200/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
              <h2 className="text-xs uppercase tracking-widest font-semibold text-burgundy-700">
                Thoughtful Capabilities
              </h2>
              <p className="font-editorial text-3xl sm:text-5xl font-bold text-charcoal-900">
                Everything you need for intentional dating
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-3xl border border-burgundy-200/50 shadow-sm space-y-3">
                <div className="w-10 h-10 rounded-xl bg-burgundy-50 text-burgundy-700 flex items-center justify-center">
                  <Heart className="w-5 h-5" />
                </div>
                <h3 className="font-editorial text-lg font-bold text-charcoal-900">Content-Specific Likes</h3>
                <p className="text-xs text-charcoal-700 leading-relaxed">
                  Pinpoint your compliment on a specific travel photograph or a witty book recommendation prompt.
                </p>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-burgundy-200/50 shadow-sm space-y-3">
                <div className="w-10 h-10 rounded-xl bg-burgundy-50 text-burgundy-700 flex items-center justify-center">
                  <SlidersHorizontal className="w-5 h-5" />
                </div>
                <h3 className="font-editorial text-lg font-bold text-charcoal-900">Granular Preferences</h3>
                <p className="text-xs text-charcoal-700 leading-relaxed">
                  Filter by age, radius, education, languages spoken, and exact relationship intentions.
                </p>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-burgundy-200/50 shadow-sm space-y-3">
                <div className="w-10 h-10 rounded-xl bg-burgundy-50 text-burgundy-700 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="font-editorial text-lg font-bold text-charcoal-900">Strict 18+ Verification</h3>
                <p className="text-xs text-charcoal-700 leading-relaxed">
                  Rigorous server-side birthdate validation and selfie moderation maintain member authenticity.
                </p>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-burgundy-200/50 shadow-sm space-y-3">
                <div className="w-10 h-10 rounded-xl bg-burgundy-50 text-burgundy-700 flex items-center justify-center">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <h3 className="font-editorial text-lg font-bold text-charcoal-900">Real-Time Messaging</h3>
                <p className="text-xs text-charcoal-700 leading-relaxed">
                  Encrypted, one-to-one messaging with read receipts, typing indicators, and immediate unmatch controls.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION D: SAFETY AND TRUST */}
        <section className="py-20 bg-charcoal-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-charcoal-800 text-rose-300 text-xs font-medium border border-charcoal-700">
                  <ShieldCheck className="w-4 h-4" />
                  Your Well-Being is Non-Negotiable
                </div>
                <h2 className="font-editorial text-3xl sm:text-5xl font-bold leading-tight">
                  A sanctuary for authentic romantic discovery.
                </h2>
                <p className="text-charcoal-300 text-base leading-relaxed">
                  We invest in proactive image moderation, human review queues, and instant reporting tools. Creepy behavior, harassment, and catfishing result in permanent hardware and account bans.
                </p>
                <div className="pt-2 flex flex-wrap gap-4">
                  <Link
                    href="/safety"
                    className="inline-flex items-center gap-2 bg-burgundy-700 hover:bg-burgundy-800 text-white text-sm font-medium px-6 py-3 rounded-full transition-all"
                  >
                    Visit Safety Center
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/guidelines"
                    className="inline-flex items-center gap-2 bg-charcoal-800 hover:bg-charcoal-700 text-cream-200 text-sm font-medium px-6 py-3 rounded-full border border-charcoal-700 transition-all"
                  >
                    Community Guidelines
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-charcoal-800 p-6 rounded-2xl border border-charcoal-700 space-y-2">
                  <Lock className="w-6 h-6 text-rose-300" />
                  <h3 className="font-editorial font-bold text-base">Privacy by Design</h3>
                  <p className="text-xs text-charcoal-400">
                    Your exact physical location, phone number, and private messages are never shared or sold.
                  </p>
                </div>

                <div className="bg-charcoal-800 p-6 rounded-2xl border border-charcoal-700 space-y-2">
                  <Users className="w-6 h-6 text-rose-300" />
                  <h3 className="font-editorial font-bold text-base">No Scammers or Bots</h3>
                  <p className="text-xs text-charcoal-400">
                    Dual verification gates and behavioral rate-limiting isolate malicious spam immediately.
                  </p>
                </div>

                <div className="bg-charcoal-800 p-6 rounded-2xl border border-charcoal-700 space-y-2">
                  <Eye className="w-6 h-6 text-rose-300" />
                  <h3 className="font-editorial font-bold text-base">Incognito Controls</h3>
                  <p className="text-xs text-charcoal-400">
                    Premium members can hide their profile completely except from the people they explicitly choose to like.
                  </p>
                </div>

                <div className="bg-charcoal-800 p-6 rounded-2xl border border-charcoal-700 space-y-2">
                  <ShieldCheck className="w-6 h-6 text-rose-300" />
                  <h3 className="font-editorial font-bold text-base">24/7 Moderation</h3>
                  <p className="text-xs text-charcoal-400">
                    Reported profiles enter a priority review queue handled by our dedicated safety specialists.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION E: TESTIMONIALS */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
              <h2 className="text-xs uppercase tracking-widest font-semibold text-burgundy-700">
                Stories from Mingle
              </h2>
              <p className="font-editorial text-3xl sm:text-5xl font-bold text-charcoal-900">
                Couples who stopped swiping
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-3xl border border-burgundy-200/50 shadow-sm space-y-4 flex flex-col justify-between">
                <p className="text-sm text-charcoal-700 leading-relaxed italic">
                  "I was exhausted by apps where guys just sent a wave emoji. On Mingle, Aniket commented on my prompt about obscure 70s rock vinyl. Our first date was four hours at a music cafe."
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-cream-200">
                  <div className="w-10 h-10 rounded-full bg-burgundy-100 flex items-center justify-center font-bold text-burgundy-800">
                    S
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-charcoal-900">Sneha & Aniket</h4>
                    <p className="text-xs text-charcoal-500">Together 18 months • Mumbai</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-3xl border border-burgundy-200/50 shadow-sm space-y-4 flex flex-col justify-between">
                <p className="text-sm text-charcoal-700 leading-relaxed italic">
                  "Knowing up front that we were both looking for a life partner took all the nervous guesswork out of the first month. We got engaged in Coonoor last October."
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-cream-200">
                  <div className="w-10 h-10 rounded-full bg-burgundy-100 flex items-center justify-center font-bold text-burgundy-800">
                    R
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-charcoal-900">Rhea & Vikram</h4>
                    <p className="text-xs text-charcoal-500">Engaged • Bengaluru</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-3xl border border-burgundy-200/50 shadow-sm space-y-4 flex flex-col justify-between">
                <p className="text-sm text-charcoal-700 leading-relaxed italic">
                  "The personality prompts let me show my dry sense of humor. Priya responded to my controversial opinion on cold brew, and we haven't stopped talking since."
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-cream-200">
                  <div className="w-10 h-10 rounded-full bg-burgundy-100 flex items-center justify-center font-bold text-burgundy-800">
                    K
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-charcoal-900">Kabir & Priya</h4>
                    <p className="text-xs text-charcoal-500">Together 1 year • New Delhi</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION F: FAQ */}
        <section className="py-20 bg-cream-200/40 border-t border-burgundy-200/50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14 space-y-3">
              <h2 className="text-xs uppercase tracking-widest font-semibold text-burgundy-700">
                Got Questions?
              </h2>
              <p className="font-editorial text-3xl sm:text-4xl font-bold text-charcoal-900">
                Frequently Asked Questions
              </p>
            </div>

            <div className="space-y-4">
              <div className="bg-white p-6 rounded-2xl border border-burgundy-200/50">
                <h3 className="font-editorial text-lg font-bold text-charcoal-900 mb-2">
                  How does liking work on Mingle?
                </h3>
                <p className="text-sm text-charcoal-700 leading-relaxed">
                  Instead of swiping left or right on a profile, you interact with an individual photo or answer to a prompt. You can attach an optional note to start the conversation before a match even occurs.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-burgundy-200/50">
                <h3 className="font-editorial text-lg font-bold text-charcoal-900 mb-2">
                  Why is 18+ verification mandatory?
                </h3>
                <p className="text-sm text-charcoal-700 leading-relaxed">
                  To protect our members and comply with child safety laws, every user must be at least 18 years of age. We validate birth dates securely on the server and require profile verification for trust badges.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-burgundy-200/50">
                <h3 className="font-editorial text-lg font-bold text-charcoal-900 mb-2">
                  Is Mingle free to use?
                </h3>
                <p className="text-sm text-charcoal-700 leading-relaxed">
                  Yes! Mingle is completely free for profile creation, standard discovery, mutual matching, and messaging. Mingle Plus and Mingle Premium offer elevated daily likes, advanced filters, and incognito controls.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-burgundy-200/50">
                <h3 className="font-editorial text-lg font-bold text-charcoal-900 mb-2">
                  Can people see my exact location?
                </h3>
                <p className="text-sm text-charcoal-700 leading-relaxed">
                  Never. We only display neighborhood or city-level designations (e.g., "Bandra West, Mumbai"). Your coordinates and residence are strictly confidential.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION G: FINAL CTA */}
        <section className="py-24 bg-gradient-to-br from-burgundy-900 via-burgundy-800 to-charcoal-950 text-white relative overflow-hidden">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 relative z-10">
            <h2 className="font-editorial text-4xl sm:text-6xl font-bold tracking-tight">
              Ready to meet someone who gets you?
            </h2>
            <p className="text-lg sm:text-xl text-rose-200 max-w-2xl mx-auto leading-relaxed">
              Join thousands of intentional singles in Mumbai, Bengaluru, Delhi, and beyond who are choosing authentic connections over mindless swiping.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/register"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-burgundy-800 hover:bg-cream-100 font-semibold text-base px-9 py-4 rounded-full shadow-2xl transition-all"
              >
                Join Mingle for Free
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/login"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-burgundy-950/60 hover:bg-burgundy-950 text-white font-medium text-base px-8 py-4 rounded-full border border-rose-300/30 transition-all"
              >
                Existing Member Login
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
