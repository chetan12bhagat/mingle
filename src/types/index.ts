export type UserRole = "user" | "moderator" | "admin";
export type RelationshipIntent = "long_term" | "life_partner" | "dating" | "friendship" | "figuring_out";
export type TargetType = "photo" | "answer" | "profile";
export type LikeStatus = "pending" | "accepted" | "declined";
export type ModerationStatus = "pending" | "approved" | "flagged" | "rejected";
export type SubscriptionTier = "free" | "plus" | "premium";
export type VerificationStatus = "unverified" | "pending" | "verified" | "rejected";

export interface VideoVerificationSubmission {
  id: string;
  profile_id: string;
  user_name: string;
  video_url: string;
  challenge_prompt: string;
  submitted_at: string;
  status: VerificationStatus;
  reviewed_at?: string;
  reviewer_notes?: string;
}

export interface User {
  id: string;
  email: string;
  phone?: string;
  role: UserRole;
  is_verified: boolean;
  is_banned: boolean;
  created_at: string;
  updated_at: string;
}

export interface ProfilePhoto {
  id: string;
  profile_id: string;
  photo_url: string;
  order_index: number;
  is_primary: boolean;
  moderation_status: ModerationStatus;
}

export interface Prompt {
  id: string;
  question: string;
  category: string;
  is_active: boolean;
}

export interface ProfileAnswer {
  id: string;
  profile_id: string;
  prompt_id: string;
  question?: string;
  answer_text: string;
}

export interface Interest {
  id: string;
  name: string;
  category: string;
  icon_name?: string;
}

export interface Profile {
  id: string;
  first_name: string;
  date_of_birth: string;
  age: number;
  gender: string;
  interested_in: string[];
  city: string;
  latitude?: number;
  longitude?: number;
  profession?: string;
  education?: string;
  languages?: string[];
  relationship_intent: RelationshipIntent;
  bio?: string;
  is_onboarded: boolean;
  is_verified?: boolean;
  verification_status?: VerificationStatus;
  verification_video_url?: string;
  verified_at?: string;
  visibility_settings?: {
    show_age?: boolean;
    show_distance?: boolean;
    show_education?: boolean;
    incognito?: boolean;
  };
  photos: ProfilePhoto[];
  answers: ProfileAnswer[];
  interests: Interest[];
  match_score?: number;
  distance_km?: number;
  shared_reasons?: string[];
}

export interface DiscoveryPreferences {
  profile_id: string;
  min_age: number;
  max_age: number;
  max_distance_km: number;
  preferred_genders: string[];
  preferred_relationship_intents: RelationshipIntent[];
}

export interface LikeItem {
  id: string;
  sender_id: string;
  recipient_id: string;
  target_type: TargetType;
  target_id?: string;
  intro_message?: string;
  status: LikeStatus;
  created_at: string;
  sender_profile?: Profile;
  target_preview?: {
    photo_url?: string;
    prompt_question?: string;
    prompt_answer?: string;
  };
}

export interface MatchItem {
  id: string;
  user1_id: string;
  user2_id: string;
  is_active: boolean;
  created_at: string;
  matched_profile: Profile;
  conversation_id: string;
  last_message?: {
    content: string;
    created_at: string;
    is_read: boolean;
    sender_id: string;
  };
}

export interface Message {
  id: string;
  conversation_id: string;
  sender_id: string;
  content: string;
  attachment_url?: string;
  is_read: boolean;
  created_at: string;
}

export interface NotificationItem {
  id: string;
  recipient_id: string;
  type: "like_received" | "match_created" | "new_message" | "system";
  reference_id?: string;
  title: string;
  body: string;
  is_read: boolean;
  created_at: string;
}

export interface SubscriptionPlan {
  id: string;
  code: SubscriptionTier;
  name: string;
  price_inr: number;
  price_usd: number;
  daily_likes_limit: number;
  features: string[];
  is_active: boolean;
}

export interface ModerationReport {
  id: string;
  reporter_id: string;
  reported_profile_id: string;
  reason: string;
  details?: string;
  status: "pending" | "investigating" | "resolved" | "dismissed";
  created_at: string;
  reported_profile?: Profile;
}
