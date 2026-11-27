import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream-100 text-charcoal-900">
      <Navbar />

      <main className="flex-1 pt-32 pb-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-3">
            <span className="text-xs uppercase tracking-widest font-semibold text-burgundy-700">
              Legal Transparency
            </span>
            <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-charcoal-900">
              Privacy Policy
            </h1>
            <p className="text-xs text-charcoal-500">
              Last updated: November 2026 • Compliant with Indian DPDP Act & international standards
            </p>
          </div>

          <div className="bg-white p-8 sm:p-12 rounded-4xl border border-burgundy-200/50 shadow-sm space-y-8 text-sm text-charcoal-700 leading-relaxed">
            <section className="space-y-3">
              <h2 className="font-editorial text-xl font-bold text-charcoal-900">1. Information We Collect</h2>
              <p>
                When you create an account on Mingle, we collect your name, email, date of birth (to enforce our strict 18+ eligibility requirement), gender, relationship intentions, profile photographs, personality prompt responses, and selected interests.
              </p>
              <p>
                We do not collect or store your precise real-time GPS coordinates. Only broad neighborhood or city designations are processed for distance-based discovery.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-editorial text-xl font-bold text-charcoal-900">2. How We Use Your Data</h2>
              <p>
                Your information is used solely to provide and improve the Mingle dating experience: matching recommendations, communication between mutual matches, safety verification, and fraud prevention. We never sell your personal data to third-party advertisers or data brokers.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-editorial text-xl font-bold text-charcoal-900">3. Real-Time Messaging & Privacy</h2>
              <p>
                Private messages are accessible exclusively by you and your matched partner. Messages are never published publicly or reviewed by administrators except when explicitly reported for safety violations.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-editorial text-xl font-bold text-charcoal-900">4. Data Retention & Deletion</h2>
              <p>
                You may request complete account deletion at any time under Settings. Upon deletion, your profile, photos, matches, and messages will be permanently expunged from our active databases in accordance with applicable retention schedules.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
