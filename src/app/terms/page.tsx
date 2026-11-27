import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream-100 text-charcoal-900">
      <Navbar />

      <main className="flex-1 pt-32 pb-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-3">
            <span className="text-xs uppercase tracking-widest font-semibold text-burgundy-700">
              Terms of Use
            </span>
            <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-charcoal-900">
              Terms and Conditions
            </h1>
            <p className="text-xs text-charcoal-500">
              Effective Date: November 2026
            </p>
          </div>

          <div className="bg-white p-8 sm:p-12 rounded-4xl border border-burgundy-200/50 shadow-sm space-y-8 text-sm text-charcoal-700 leading-relaxed">
            <section className="space-y-3">
              <h2 className="font-editorial text-xl font-bold text-charcoal-900">1. Eligibility</h2>
              <p>
                You must be at least 18 years old to access or use Mingle. By creating an account, you represent and warrant that you are at least 18 years of age and legally competent to enter into these terms.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-editorial text-xl font-bold text-charcoal-900">2. Account Responsibility</h2>
              <p>
                You are responsible for maintaining the confidentiality of your login credentials and for all activities that occur under your account. You agree to provide genuine, authentic photos and representations of yourself.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-editorial text-xl font-bold text-charcoal-900">3. Subscriptions & Payments</h2>
              <p>
                Mingle Plus and Mingle Premium are recurring or period-based subscriptions. All fees are displayed clearly before purchase in INR or USD. Cancellation takes effect at the conclusion of your current billing period.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-editorial text-xl font-bold text-charcoal-900">4. Termination</h2>
              <p>
                We reserve the right to suspend or permanently terminate accounts that violate our Community Guidelines, engage in harassment, solicit financial resources, or impersonate other persons.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
