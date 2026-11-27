# MINGLE – Premium Intentional Dating Web Application

> **Tagline:** *"Meet someone who gets you."*  
> **Brand Promise:** *"Less swiping. More meaningful connections."*  
> **Audience:** Adults aged 18+ seeking intentional, authentic relationships.

---

## 1. Overview & Architecture

**MINGLE** is an original dating platform inspired by intentional, content-specific connection dynamics. Instead of generic card swipes, users express interest in **specific profile elements** (a photograph or an answer to a personality prompt) with an optional thoughtful introductory message.

### Tech Stack
- **Framework:** Next.js 15 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS, custom warm editorial palette, Lucide icons, Framer Motion
- **Database & Auth:** Supabase / PostgreSQL (23 normalized tables with Row Level Security)
- **Realtime:** Supabase Realtime WebSocket messaging
- **Payments:** Dual Gateway Support — Razorpay (India INR) & Stripe (International USD)

---

## 2. Color Palette & Brand Design System

| Role | Color | Hex Code |
| :--- | :--- | :--- |
| **Primary Burgundy** | Deep Burgundy | `#762D42` |
| **Background Cream** | Primary Warm Canvas | `#F7F1EA` |
| **Secondary Cream** | Surface & Nav Canvas | `#F1E9E2` |
| **Dusty Rose** | Soft Accent & Badges | `#D9A6A8` |
| **Primary Charcoal** | Editorial Typography | `#252323` |
| **Pure White** | Card Containers | `#FFFFFF` |

---

## 3. Implemented Routes & Features

### Public Marketing & Legal Pages
- **`/` (Landing Page):** Hero with editorial photography, "How Mingle Works", "The Mingle Difference", features showcase, safety standards, genuine testimonials, FAQ, and final CTA.
- **`/about`:** Foundational philosophy: "Less swiping. More meaningful connections."
- **`/how-it-works`:** Step-by-step walkthrough of intentional dating.
- **`/features`:** Content-specific likes, explainable compatibility, and pacing.
- **`/safety`:** Trust center, 18+ verification standards, and offline dating advice.
- **`/faq`:** Clear answers to common questions.
- **`/contact`:** Support and safety escalation form.
- **`/privacy`:** Privacy policy compliant with DPDP and modern data privacy laws.
- **`/terms`:** Terms of service and eligibility.
- **`/guidelines`:** Community standards for respect and authenticity.

### Authentication & Strict 18+ Validation
- **`/login`:** Email & password authentication, SMS OTP verification, and Google OAuth.
- **`/register`:** First name, email, password, and Date of Birth with **server-side 18+ calculation** (`/api/auth/age-check`).
- **`/forgot-password`:** Password reset workflow.

### 8-Step Onboarding Engine (`/onboarding`)
1. **Account:** Identity, DOB, 18+ verification confirmation.
2. **Personal Details:** Gender, Interested In, City/Neighborhood, Profession, Education, Languages.
3. **Relationship Goals:** Long-term, Life partner, Dating, Friendship, Still figuring it out + privacy toggles.
4. **Photos:** Upload up to 6 photos, primary photo selection, delete/reorder.
5. **Personality Prompts:** Choose 3 prompts from the prompt library and provide authentic responses.
6. **Passions:** Select 3+ core interests from the taxonomy.
7. **Discovery Preferences:** Set age range and maximum distance radius.
8. **Profile Preview:** Editorial card preview before publishing.

### Core Dating Application
- **`/discover`:** Rich profile cards. Like specific photos or prompts with intro comments, pass, filter, or report.
- **`/likes`:** Incoming likes dashboard. See who liked which photo or prompt; blurred preview for Free tier / full reveals for Plus/Premium.
- **`/matches`:** Mutual connections gallery with instant chat access and unmatch action.
- **`/messages` & `/messages/[id]`:** Real-time 1-on-1 chat, conversation anchor context, typing indicators, read receipts, and safety escalation tools.
- **`/profile` & `/profile/edit`:** View and edit public profile, photos, and answers.
- **`/preferences`:** Adjust discovery distance, age range, and intent.
- **`/notifications`:** In-app notification center.
- **`/subscription`:** Three tiers (Free, Mingle Plus, Mingle Premium) with INR/USD currency toggle.
- **`/settings`:** Incognito mode, pause discovery, personal data export, and deletion.

### Staff Administration Console (`/admin`)
- **`/admin`:** Platform KPIs (DAU, MAU, total likes, matches, messages, conversion rate, MRR).
- **`/admin/users`:** Member directory, audit tools, and ban actions.
- **`/admin/moderation`:** High-priority review queue for reported photos and content.
- **`/admin/subscriptions`:** Configure tier pricing (INR/USD) and daily like limits.
- **`/admin/settings`:** Curate the system personality prompt library.

---

## 4. Database Setup & PostgreSQL Migration

The complete schema containing all 23 tables, foreign keys, canonical match ordering, strict age check constraints, and Row Level Security (RLS) is located at:

```
supabase/migrations/20261127000000_mingle_complete_schema.sql
```

To apply to your Supabase project:
1. Open your **Supabase Dashboard** -> **SQL Editor**.
2. Paste the contents of `supabase/migrations/20261127000000_mingle_complete_schema.sql` and run it.

---

## 5. Getting Started Locally

```bash
# Install dependencies
npm install

# Run the development server
npm run dev

# Or build for production
npm run build
npm run start
```

Visit `http://localhost:3000` in your browser.
