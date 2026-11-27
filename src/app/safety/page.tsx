import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ShieldCheck, Lock, Eye, AlertTriangle, CheckCircle, UserX, FileCheck } from "lucide-react";
import Link from "next/link";

export default function SafetyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream-100 text-charcoal-900">
      <Navbar />

      <main className="flex-1 pt-32 pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-4">
            <span className="text-xs uppercase tracking-widest font-semibold text-burgundy-700 bg-burgundy-50 px-3 py-1 rounded-full border border-burgundy-200 flex items-center gap-1.5 w-fit mx-auto">
              <ShieldCheck className="w-4 h-4 text-burgundy-700" />
              Trust & Safety First
            </span>
            <h1 className="font-editorial text-4xl sm:text-6xl font-bold text-charcoal-900 leading-tight">
              Your safety and dignity are non-negotiable.
            </h1>
            <p className="text-lg text-charcoal-700 max-w-2xl mx-auto leading-relaxed">
              We engineer our systems, moderation pipelines, and verification protocols with proactive protections so you can date with absolute confidence.
            </p>
          </div>

          {/* Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-8 rounded-3xl border border-burgundy-200/50 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-burgundy-50 text-burgundy-700 flex items-center justify-center">
                <FileCheck className="w-6 h-6" />
              </div>
              <h3 className="font-editorial text-xl font-bold text-charcoal-900">Strict 18+ Verification</h3>
              <p className="text-sm text-charcoal-700 leading-relaxed">
                Minors are strictly prohibited from creating accounts. We perform server-side date-of-birth mathematical validation, rate-limiting, and verification checkpoints to safeguard our community.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-burgundy-200/50 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-burgundy-50 text-burgundy-700 flex items-center justify-center">
                <Lock className="w-6 h-6" />
              </div>
              <h3 className="font-editorial text-xl font-bold text-charcoal-900">Zero Exact Location Leaks</h3>
              <p className="text-sm text-charcoal-700 leading-relaxed">
                Mingle never displays your GPS coordinates or residential address. We only display broad neighborhoods or city centers to maintain complete physical privacy.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-burgundy-200/50 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-burgundy-50 text-burgundy-700 flex items-center justify-center">
                <UserX className="w-6 h-6" />
              </div>
              <h3 className="font-editorial text-xl font-bold text-charcoal-900">Instant Block & Report</h3>
              <p className="text-sm text-charcoal-700 leading-relaxed">
                You can block or report any profile in two taps from anywhere in the app. Blocking is bidirectional and immediate—the user will never see your profile again.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-burgundy-200/50 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-burgundy-50 text-burgundy-700 flex items-center justify-center">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="font-editorial text-xl font-bold text-charcoal-900">Human Moderation</h3>
              <p className="text-sm text-charcoal-700 leading-relaxed">
                Our administrative staff reviews reported photos, inappropriate prompts, and suspicious accounts with prompt action: warnings, temporary suspensions, or permanent bans.
              </p>
            </div>
          </div>

          {/* Practical Offline Safety Tips */}
          <div className="bg-white p-8 sm:p-12 rounded-4xl border border-burgundy-200/60 shadow-sm space-y-6">
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-charcoal-900">
              Essential In-Person Dating Safety Tips
            </h2>
            <ul className="space-y-4 text-sm text-charcoal-700">
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-burgundy-700 shrink-0 mt-0.5" />
                <span><strong>Always meet in well-lit public places:</strong> Coffee shops, galleries, and lively restaurants are ideal for first and second dates.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-burgundy-700 shrink-0 mt-0.5" />
                <span><strong>Tell a friend your plans:</strong> Share where you are going, who you are meeting, and have a designated check-in time.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-burgundy-700 shrink-0 mt-0.5" />
                <span><strong>Stay in control of your transportation:</strong> Have your own ride or taxi arranged so you can leave whenever you feel uncomfortable.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-burgundy-700 shrink-0 mt-0.5" />
                <span><strong>Never send financial aid:</strong> Anyone asking for money, wire transfers, or cryptocurrency should be reported immediately.</span>
              </li>
            </ul>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
