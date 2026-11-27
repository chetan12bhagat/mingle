import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Link from "next/link";

export default function FAQPage() {
  const faqs = [
    {
      q: "What makes Mingle different from traditional dating apps?",
      a: "Mingle discards generic card swiping in favor of content-specific likes. You express interest in a specific photograph or an answer to a personality prompt, and can attach an introductory comment directly."
    },
    {
      q: "Is Mingle strictly for adults aged 18 and older?",
      a: "Yes. Safety and child protection are paramount. We require birthdate input at registration with strict server-side calculation. Anyone under 18 is prohibited from using our services."
    },
    {
      q: "How does mutual matching work?",
      a: "When User A likes an item on User B's profile, User B sees the specific item liked and any attached intro message. If User B likes User A back or accepts the comment, a match is instantly made and a conversation opens."
    },
    {
      q: "What is included in the free tier?",
      a: "Free members can complete full profiles, browse recommendations, send 5 intentional likes per day, match mutually, and send unlimited real-time messages with their matches."
    },
    {
      q: "What are Mingle Plus and Mingle Premium?",
      a: "Mingle Plus offers 25 daily likes, the ability to see who liked you, and advanced filters. Mingle Premium offers unlimited daily likes, full incoming likes access, curated daily recommendations, and an incognito mode."
    },
    {
      q: "Can I delete or pause my account?",
      a: "Yes. You have full sovereignty over your data. Under Settings, you can pause discovery at any time or permanently delete your account, which purges your photos and messages."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-cream-100 text-charcoal-900">
      <Navbar />

      <main className="flex-1 pt-32 pb-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-4">
            <span className="text-xs uppercase tracking-widest font-semibold text-burgundy-700 bg-burgundy-50 px-3 py-1 rounded-full border border-burgundy-200">
              Clear Answers
            </span>
            <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-charcoal-900 leading-tight">
              Frequently Asked Questions
            </h1>
            <p className="text-base text-charcoal-700 leading-relaxed">
              Everything you need to know about Mingle's philosophy, features, safety standards, and membership options.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white p-6 sm:p-8 rounded-3xl border border-burgundy-200/50 shadow-sm space-y-2">
                <h3 className="font-editorial text-lg sm:text-xl font-bold text-charcoal-900">
                  {faq.q}
                </h3>
                <p className="text-sm text-charcoal-700 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center p-8 bg-cream-200/70 rounded-3xl border border-burgundy-200/50 space-y-3">
            <h3 className="font-editorial text-xl font-bold text-charcoal-900">Still have questions?</h3>
            <p className="text-sm text-charcoal-700">Our member experience team is here to assist you.</p>
            <Link
              href="/contact"
              className="inline-block bg-burgundy-700 hover:bg-burgundy-800 text-white font-medium text-xs px-6 py-2.5 rounded-full transition-all"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
