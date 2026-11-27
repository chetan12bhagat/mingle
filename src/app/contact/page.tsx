"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useState } from "react";
import { Mail, MessageCircle, Send, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", subject: "support", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream-100 text-charcoal-900">
      <Navbar />

      <main className="flex-1 pt-32 pb-24">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-4">
            <span className="text-xs uppercase tracking-widest font-semibold text-burgundy-700 bg-burgundy-50 px-3 py-1 rounded-full border border-burgundy-200">
              We're Here For You
            </span>
            <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-charcoal-900 leading-tight">
              Get in touch with Mingle
            </h1>
            <p className="text-base text-charcoal-700 leading-relaxed">
              Have questions regarding verification, subscription management, or safety concerns? Send us a message and our team will get back to you within 24 hours.
            </p>
          </div>

          <div className="bg-white p-8 sm:p-10 rounded-4xl border border-burgundy-200/60 shadow-editorial">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 bg-burgundy-50 text-burgundy-700 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-editorial text-2xl font-bold text-charcoal-900">Message Received</h3>
                <p className="text-sm text-charcoal-700 max-w-sm mx-auto">
                  Thank you for reaching out. A Mingle support specialist will review your inquiry and follow up shortly at <strong>{formData.email}</strong>.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 text-xs font-semibold text-burgundy-700 hover:underline"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl border border-burgundy-200 bg-cream-50 focus:outline-none focus:ring-2 focus:ring-burgundy-700/20 text-sm"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl border border-burgundy-200 bg-cream-50 focus:outline-none focus:ring-2 focus:ring-burgundy-700/20 text-sm"
                    placeholder="you@domain.com"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-2">
                    Topic
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl border border-burgundy-200 bg-cream-50 focus:outline-none focus:ring-2 focus:ring-burgundy-700/20 text-sm"
                  >
                    <option value="support">Account & Login Support</option>
                    <option value="safety">Trust & Safety Escalation</option>
                    <option value="billing">Billing & Subscriptions</option>
                    <option value="press">Press & Partnerships</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-2">
                    Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl border border-burgundy-200 bg-cream-50 focus:outline-none focus:ring-2 focus:ring-burgundy-700/20 text-sm"
                    placeholder="How can our team help you?"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-burgundy-700 hover:bg-burgundy-800 text-white font-medium rounded-2xl shadow-md transition-all flex items-center justify-center gap-2 text-sm"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
