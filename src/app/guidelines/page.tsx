import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ShieldCheck, HeartHandshake, UserCheck, AlertOctagon } from "lucide-react";

export default function GuidelinesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream-100 text-charcoal-900">
      <Navbar />

      <main className="flex-1 pt-32 pb-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-3">
            <span className="text-xs uppercase tracking-widest font-semibold text-burgundy-700">
              Our Community Standards
            </span>
            <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-charcoal-900">
              Community Guidelines
            </h1>
            <p className="text-base text-charcoal-700 leading-relaxed">
              Mingle is a space for mutual respect, kindness, and honest intentions. To preserve this sanctuary, all members must abide by these non-negotiable principles.
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-white p-8 rounded-3xl border border-burgundy-200/50 shadow-sm space-y-3">
              <div className="flex items-center gap-3 text-burgundy-700">
                <HeartHandshake className="w-6 h-6" />
                <h3 className="font-editorial text-xl font-bold text-charcoal-900">Be Respectful & Kind</h3>
              </div>
              <p className="text-sm text-charcoal-700 leading-relaxed">
                Treat every member with the same warmth and dignity you would expect in person. Rejection is natural; accept it gracefully without anger or entitlement.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-burgundy-200/50 shadow-sm space-y-3">
              <div className="flex items-center gap-3 text-burgundy-700">
                <UserCheck className="w-6 h-6" />
                <h3 className="font-editorial text-xl font-bold text-charcoal-900">Be Authentic</h3>
              </div>
              <p className="text-sm text-charcoal-700 leading-relaxed">
                Upload recent photographs that accurately portray who you are. Impersonation, heavily deceptive filters, or using photographs of other individuals will result in an immediate permanent ban.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-burgundy-200/50 shadow-sm space-y-3">
              <div className="flex items-center gap-3 text-red-600">
                <AlertOctagon className="w-6 h-6" />
                <h3 className="font-editorial text-xl font-bold text-charcoal-900">Zero Tolerance for Harassment</h3>
              </div>
              <p className="text-sm text-charcoal-700 leading-relaxed">
                Hate speech, unsolicited explicit photographs, non-consensual sexual content, stalking, extortion, and verbal abuse are strictly forbidden and reported to law enforcement where required.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
