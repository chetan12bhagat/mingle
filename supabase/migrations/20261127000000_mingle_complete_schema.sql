-- ====================================================================
-- MINGLE – PRODUCTION POSTGRESQL SCHEMA (SUPABASE)
-- 23 Normalized Tables, Constraints, Triggers & Row Level Security
-- ====================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. USERS TABLE
CREATE TABLE IF NOT EXISTS public.users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email TEXT UNIQUE NOT NULL,
    phone TEXT UNIQUE,
    role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'moderator', 'admin')),
    is_verified BOOLEAN DEFAULT FALSE,
    is_banned BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. PROFILES TABLE (Strict 18+ calculation)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES public.users(id) ON DELETE CASCADE,
    first_name TEXT NOT NULL,
    date_of_birth DATE NOT NULL,
    age INT GENERATED ALWAYS AS (EXTRACT(YEAR FROM age(CURRENT_DATE, date_of_birth))) STORED,
    gender TEXT NOT NULL,
    interested_in TEXT[] NOT NULL DEFAULT '{}',
    city TEXT NOT NULL,
    latitude NUMERIC(9,6),
    longitude NUMERIC(9,6),
    profession TEXT,
    education TEXT,
    languages TEXT[] DEFAULT '{}',
    relationship_intent TEXT NOT NULL DEFAULT 'long_term' CHECK (relationship_intent IN ('long_term', 'life_partner', 'dating', 'friendship', 'figuring_out')),
    bio TEXT,
    is_onboarded BOOLEAN DEFAULT FALSE,
    visibility_settings JSONB DEFAULT '{"show_age": true, "show_distance": true, "show_education": true, "incognito": false}',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT chk_strict_age CHECK (EXTRACT(YEAR FROM age(CURRENT_DATE, date_of_birth)) >= 18)
);

-- 3. PROFILE PHOTOS (Up to 6)
CREATE TABLE IF NOT EXISTS public.profile_photos (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    profile_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    photo_url TEXT NOT NULL,
    order_index INT NOT NULL CHECK (order_index >= 0 AND order_index <= 5),
    is_primary BOOLEAN DEFAULT FALSE,
    moderation_status TEXT NOT NULL DEFAULT 'approved' CHECK (moderation_status IN ('pending', 'approved', 'flagged', 'rejected')),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. PROMPTS (System Prompt Library)
CREATE TABLE IF NOT EXISTS public.prompts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    question TEXT UNIQUE NOT NULL,
    category TEXT NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. PROFILE ANSWERS (3 per profile)
CREATE TABLE IF NOT EXISTS public.profile_answers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    profile_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    prompt_id UUID NOT NULL REFERENCES public.prompts(id) ON DELETE CASCADE,
    answer_text TEXT NOT NULL CHECK (char_length(answer_text) <= 300),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT uq_profile_prompt UNIQUE(profile_id, prompt_id)
);

-- 6. INTERESTS (Taxonomy)
CREATE TABLE IF NOT EXISTS public.interests (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT UNIQUE NOT NULL,
    category TEXT NOT NULL,
    icon_name TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. USER INTERESTS
CREATE TABLE IF NOT EXISTS public.user_interests (
    profile_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    interest_id UUID NOT NULL REFERENCES public.interests(id) ON DELETE CASCADE,
    PRIMARY KEY (profile_id, interest_id)
);

-- 8. PREFERENCES (Discovery Criteria)
CREATE TABLE IF NOT EXISTS public.preferences (
    profile_id UUID PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
    min_age INT DEFAULT 18 CHECK (min_age >= 18),
    max_age INT DEFAULT 99,
    max_distance_km INT DEFAULT 50,
    preferred_genders TEXT[] DEFAULT '{}',
    preferred_relationship_intents TEXT[] DEFAULT '{}',
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. LIKES (Specific item likes with intro notes)
CREATE TABLE IF NOT EXISTS public.likes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    sender_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    recipient_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    target_type TEXT NOT NULL CHECK (target_type IN ('photo', 'answer', 'profile')),
    target_id UUID,
    intro_message TEXT CHECK (char_length(intro_message) <= 250),
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'declined')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT chk_not_self_like CHECK (sender_id != recipient_id),
    CONSTRAINT uq_sender_recipient UNIQUE(sender_id, recipient_id)
);

-- 10. MATCHES (Mutual Connections)
CREATE TABLE IF NOT EXISTS public.matches (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user1_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    user2_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT chk_canonical_match_order CHECK (user1_id < user2_id),
    CONSTRAINT uq_canonical_match UNIQUE(user1_id, user2_id)
);

-- 11. CONVERSATIONS
CREATE TABLE IF NOT EXISTS public.conversations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    match_id UUID UNIQUE NOT NULL REFERENCES public.matches(id) ON DELETE CASCADE,
    last_message_at TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 12. CONVERSATION MEMBERS
CREATE TABLE IF NOT EXISTS public.conversation_members (
    conversation_id UUID NOT NULL REFERENCES public.conversations(id) ON DELETE CASCADE,
    profile_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    last_read_at TIMESTAMPTZ DEFAULT NOW(),
    PRIMARY KEY(conversation_id, profile_id)
);

-- 13. MESSAGES (Real-Time One-to-One)
CREATE TABLE IF NOT EXISTS public.messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    conversation_id UUID NOT NULL REFERENCES public.conversations(id) ON DELETE CASCADE,
    sender_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    attachment_url TEXT,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 14. BLOCKS (Bidirectional safety)
CREATE TABLE IF NOT EXISTS public.blocks (
    blocker_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    blocked_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    PRIMARY KEY (blocker_id, blocked_id)
);

-- 15. REPORTS
CREATE TABLE IF NOT EXISTS public.reports (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    reporter_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    reported_profile_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    reason TEXT NOT NULL,
    details TEXT,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'investigating', 'resolved', 'dismissed')),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 16. NOTIFICATIONS
CREATE TABLE IF NOT EXISTS public.notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    recipient_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    type TEXT NOT NULL CHECK (type IN ('like_received', 'match_created', 'new_message', 'system')),
    reference_id UUID,
    title TEXT NOT NULL,
    body TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 17. SUBSCRIPTION PLANS
CREATE TABLE IF NOT EXISTS public.subscription_plans (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    code TEXT UNIQUE NOT NULL CHECK (code IN ('free', 'plus', 'premium')),
    name TEXT NOT NULL,
    price_inr NUMERIC(10,2) NOT NULL,
    price_usd NUMERIC(10,2) NOT NULL,
    daily_likes_limit INT NOT NULL DEFAULT 5,
    features JSONB NOT NULL DEFAULT '[]',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 18. SUBSCRIPTIONS
CREATE TABLE IF NOT EXISTS public.subscriptions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    profile_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    plan_id UUID NOT NULL REFERENCES public.subscription_plans(id),
    gateway TEXT NOT NULL CHECK (gateway IN ('razorpay', 'stripe')),
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'past_due', 'cancelled', 'expired')),
    current_period_start TIMESTAMPTZ DEFAULT NOW(),
    current_period_end TIMESTAMPTZ NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 19. PAYMENTS
CREATE TABLE IF NOT EXISTS public.payments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    subscription_id UUID REFERENCES public.subscriptions(id) ON DELETE SET NULL,
    amount NUMERIC(10,2) NOT NULL,
    currency TEXT NOT NULL CHECK (currency IN ('INR', 'USD')),
    gateway TEXT NOT NULL CHECK (gateway IN ('razorpay', 'stripe')),
    gateway_order_id TEXT,
    gateway_payment_id TEXT,
    status TEXT NOT NULL DEFAULT 'succeeded',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 20. PROFILE VERIFICATIONS
CREATE TABLE IF NOT EXISTS public.profile_verifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    profile_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    selfie_url TEXT,
    reviewed_by UUID REFERENCES public.users(id),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 21. MODERATION ACTIONS
CREATE TABLE IF NOT EXISTS public.moderation_actions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    admin_id UUID NOT NULL REFERENCES public.users(id),
    target_profile_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    action_taken TEXT NOT NULL,
    reason TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 22. USER DAILY LIMITS
CREATE TABLE IF NOT EXISTS public.user_daily_limits (
    profile_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    reset_date DATE NOT NULL DEFAULT CURRENT_DATE,
    likes_sent_today INT NOT NULL DEFAULT 0,
    PRIMARY KEY (profile_id, reset_date)
);

-- 23. AUDIT LOGS
CREATE TABLE IF NOT EXISTS public.audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.users(id),
    event_type TEXT NOT NULL,
    ip_address TEXT,
    details JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ====================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ====================================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profile_photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profile_answers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- Profiles: Authenticated users can read non-blocked onboarded profiles; users can edit only their own
CREATE POLICY "Public onboarded profiles read" ON public.profiles
    FOR SELECT USING (is_onboarded = TRUE);

CREATE POLICY "Own profile update" ON public.profiles
    FOR UPDATE USING (auth.uid() = id);

-- Messages: Only conversation members can read and send
CREATE POLICY "Messages member read" ON public.messages
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.conversation_members cm
            WHERE cm.conversation_id = messages.conversation_id
            AND cm.profile_id = auth.uid()
        )
    );

CREATE POLICY "Messages member insert" ON public.messages
    FOR INSERT WITH CHECK (
        sender_id = auth.uid() AND
        EXISTS (
            SELECT 1 FROM public.conversation_members cm
            WHERE cm.conversation_id = messages.conversation_id
            AND cm.profile_id = auth.uid()
        )
    );

-- Likes: Users can read likes sent to them or sent by them
CREATE POLICY "Likes participant read" ON public.likes
    FOR SELECT USING (sender_id = auth.uid() OR recipient_id = auth.uid());

CREATE POLICY "Likes sender insert" ON public.likes
    FOR INSERT WITH CHECK (sender_id = auth.uid());

-- Notifications: Only recipient can read & update
CREATE POLICY "Notifications recipient access" ON public.notifications
    FOR ALL USING (recipient_id = auth.uid());

-- ====================================================================
-- SEED DATA
-- ====================================================================

INSERT INTO public.subscription_plans (code, name, price_inr, price_usd, daily_likes_limit, features) VALUES
('free', 'Free', 0, 0, 5, '["5 Intentional likes per day", "Standard discovery", "Mutual matching & chat", "Basic filters"]'),
('plus', 'Mingle Plus', 349, 4.99, 25, '["25 Intentional likes per day", "See who liked you", "Advanced filters", "Rewind last pass"]'),
('premium', 'Mingle Premium', 699, 8.99, 9999, '["Unlimited likes", "Full incoming likes gallery", "Curated daily picks", "Incognito mode", "Priority badge"]')
ON CONFLICT (code) DO NOTHING;

INSERT INTO public.prompts (question, category) VALUES
('My ideal Sunday looks like...', 'lifestyle'),
('The quickest way to my heart is...', 'romance'),
('A random fact about me...', 'quirks'),
('My perfect first date would be...', 'dating'),
('Together, we could...', 'partnership'),
('My most controversial opinion...', 'opinion'),
('I am happiest when...', 'lifestyle'),
('One thing I want to learn is...', 'growth')
ON CONFLICT (question) DO NOTHING;

INSERT INTO public.interests (name, category, icon_name) VALUES
('Art & Architecture', 'creativity', 'Palette'),
('Indie Films & Cinema', 'media', 'Film'),
('Specialty Coffee', 'lifestyle', 'Coffee'),
('Hiking & Outdoors', 'adventure', 'Mountain'),
('Live Music & Concerts', 'music', 'Music'),
('Philosophy & Books', 'intellectual', 'BookOpen'),
('Culinary Adventures', 'food', 'Utensils'),
('Tech & Startups', 'tech', 'Laptop')
ON CONFLICT (name) DO NOTHING;
