import { 
  Profile, 
  LikeItem, 
  MatchItem, 
  Message, 
  NotificationItem, 
  SubscriptionTier, 
  ModerationReport,
  SubscriptionPlan,
  VideoVerificationSubmission,
  VerificationStatus
} from "@/types";
import { 
  MOCK_PROFILES, 
  CURRENT_USER_MOCK, 
  MOCK_SUBSCRIPTION_PLANS,
  MOCK_PROMPTS,
  MOCK_INTERESTS
} from "./supabase/mock-data";
import { calculateDistance } from "./utils";

export const CLEAN_EMPTY_USER: Profile = {
  id: "usr_me",
  first_name: "",
  age: 0,
  date_of_birth: "",
  gender: "Woman",
  interested_in: ["Man"],
  city: "",
  latitude: 19.0596,
  longitude: 72.8295,
  profession: "",
  education: "",
  bio: "",
  photos: [],
  answers: [],
  interests: [],
  is_onboarded: false,
  is_verified: false,
  verification_status: "unverified",
  relationship_intent: "long_term",
};

class MingleDataService {
  private profiles: Profile[] = [...MOCK_PROFILES];
  private currentUser: Profile = { ...CLEAN_EMPTY_USER };
  private likes: LikeItem[] = [];
  private matches: MatchItem[] = [];
  private messages: Record<string, Message[]> = {};
  private notifications: NotificationItem[] = [];
  private verifications: VideoVerificationSubmission[] = [
    {
      id: "ver_sample_1",
      profile_id: "usr_aarav_01",
      user_name: "Aarav",
      video_url: "https://assets.mixkit.co/videos/preview/mixkit-man-dancing-under-the-rain-42999-large.mp4",
      challenge_prompt: "Turn your head gently to the left, then look into the lens and smile.",
      submitted_at: new Date(Date.now() - 3600000 * 48).toISOString(),
      status: "verified",
      reviewed_at: new Date(Date.now() - 3600000 * 47).toISOString(),
      reviewer_notes: "Face matches profile photos, liveness prompt completed naturally."
    },
    {
      id: "ver_sample_2",
      profile_id: "usr_ananya_04",
      user_name: "Ananya",
      video_url: "https://assets.mixkit.co/videos/preview/mixkit-woman-smiling-at-the-camera-in-a-studio-41477-large.mp4",
      challenge_prompt: "Look into the lens and say clearly: 4 - 8 - 2",
      submitted_at: new Date(Date.now() - 3600000 * 24).toISOString(),
      status: "verified",
      reviewed_at: new Date(Date.now() - 3600000 * 23).toISOString(),
      reviewer_notes: "Clear audio and face match. Approved."
    }
  ];
  private initialized: boolean = false;

  constructor() {
    this.initFromStorage();
  }

  public initFromStorage(): void {
    if (typeof window === "undefined" || this.initialized) return;
    try {
      const storedUser = localStorage.getItem("mingle_user_profile");
      if (storedUser) {
        this.currentUser = JSON.parse(storedUser);
      }
      const storedLikes = localStorage.getItem("mingle_user_likes");
      if (storedLikes) {
        this.likes = JSON.parse(storedLikes);
      }
      const storedMatches = localStorage.getItem("mingle_user_matches");
      if (storedMatches) {
        this.matches = JSON.parse(storedMatches);
      }
      const storedMessages = localStorage.getItem("mingle_user_messages");
      if (storedMessages) {
        this.messages = JSON.parse(storedMessages);
      }
      const storedVerifications = localStorage.getItem("mingle_verifications");
      if (storedVerifications) {
        this.verifications = JSON.parse(storedVerifications);
      }
      this.initialized = true;
    } catch {
      // Storage unavailable or disabled
    }
  }

  private persist(): void {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem("mingle_user_profile", JSON.stringify(this.currentUser));
      localStorage.setItem("mingle_user_likes", JSON.stringify(this.likes));
      localStorage.setItem("mingle_user_matches", JSON.stringify(this.matches));
      localStorage.setItem("mingle_user_messages", JSON.stringify(this.messages));
      localStorage.setItem("mingle_verifications", JSON.stringify(this.verifications));
    } catch {
      // Ignore storage errors
    }
  }

  public saveCurrentUser(profile: Profile): Profile {
    this.currentUser = { ...profile, is_onboarded: true };
    this.persist();
    return this.currentUser;
  }

  public updateUserPhotos(photos: any[]): Profile {
    this.currentUser.photos = photos;
    this.persist();
    return this.currentUser;
  }

  private currentTier: SubscriptionTier = "free";
  private dailyLikesUsedToday: number = 1;
  private reports: ModerationReport[] = [];

  // 1. DISCOVERY & LOCATION-SPECIFIC FILTERING (30 km default)
  public getCurrentUser(): Profile {
    return this.currentUser;
  }

  public updateCurrentUserLocation(latitude: number, longitude: number, city?: string): Profile {
    this.currentUser.latitude = latitude;
    this.currentUser.longitude = longitude;
    if (city) {
      this.currentUser.city = city;
    }
    return this.currentUser;
  }

  public getDiscoverProfiles(filters?: { 
    minAge?: number; 
    maxAge?: number; 
    intent?: string; 
    city?: string;
    maxDistanceKm?: number;
    strictRadius?: boolean;
    userLat?: number;
    userLon?: number;
    onlyVerified?: boolean;
  }): Profile[] {
    const userLat = filters?.userLat ?? this.currentUser.latitude ?? 19.0596;
    const userLon = filters?.userLon ?? this.currentUser.longitude ?? 72.8295;
    const maxRadius = filters?.maxDistanceKm ?? 30;
    const isStrict = filters?.strictRadius ?? true;

    // Exclude existing matches
    const matchedUserIds = this.matches.map(m => m.matched_profile.id);

    return this.profiles
      .filter(p => {
        if (p.id === this.currentUser.id) return false;
        if (matchedUserIds.includes(p.id)) return false;
        if (filters?.minAge && p.age < filters.minAge) return false;
        if (filters?.maxAge && p.age > filters.maxAge) return false;
        if (filters?.intent && filters.intent !== "all" && p.relationship_intent !== filters.intent) return false;
        if (filters?.city && !p.city.toLowerCase().includes(filters.city.toLowerCase())) return false;
        if (filters?.onlyVerified && !p.is_verified) return false;
        return true;
      })
      .map(p => {
        // Compute real-world geodesic distance using Haversine
        if (p.latitude && p.longitude) {
          const dist = calculateDistance(userLat, userLon, p.latitude, p.longitude);
          return {
            ...p,
            distance_km: dist,
          };
        }
        return p;
      })
      .filter(p => {
        // Enforce 30 km radius restriction if strictRadius is active
        if (isStrict && p.distance_km !== undefined) {
          return p.distance_km <= maxRadius;
        }
        return true;
      })
      .sort((a, b) => {
        // Proximity-first ranking
        const distA = a.distance_km ?? 9999;
        const distB = b.distance_km ?? 9999;
        return distA - distB;
      });
  }

  // 2. SEND LIKE (With specific content target & optional intro message)
  public sendLike(targetProfileId: string, targetType: "photo" | "answer" | "profile", targetId?: string, introMessage?: string): { success: boolean; isMatch: boolean; message: string } {
    const plan = MOCK_SUBSCRIPTION_PLANS.find(p => p.code === this.currentTier);
    const limit = plan?.daily_likes_limit ?? 5;

    if (this.dailyLikesUsedToday >= limit) {
      return {
        success: false,
        isMatch: false,
        message: `You've reached your daily like limit of ${limit}. Upgrade to Mingle Plus or Premium for more.`
      };
    }

    const targetProfile = this.profiles.find(p => p.id === targetProfileId);
    if (!targetProfile) {
      return { success: false, isMatch: false, message: "Profile not found." };
    }

    this.dailyLikesUsedToday++;

    // Check if target has already liked current user (Reciprocal like check)
    const existingIncoming = this.likes.find(l => l.sender_id === targetProfileId && l.recipient_id === this.currentUser.id);

    if (existingIncoming) {
      // Mutual match created!
      existingIncoming.status = "accepted";
      const matchId = `match_${Date.now()}`;
      const convId = `conv_${Date.now()}`;

      const newMatch: MatchItem = {
        id: matchId,
        user1_id: this.currentUser.id < targetProfileId ? this.currentUser.id : targetProfileId,
        user2_id: this.currentUser.id < targetProfileId ? targetProfileId : this.currentUser.id,
        is_active: true,
        created_at: new Date().toISOString(),
        matched_profile: targetProfile,
        conversation_id: convId,
        last_message: introMessage ? {
          content: introMessage,
          created_at: new Date().toISOString(),
          is_read: false,
          sender_id: this.currentUser.id
        } : undefined
      };

      this.matches.unshift(newMatch);

      // Create conversation
      this.messages[convId] = [];
      if (introMessage) {
        this.messages[convId].push({
          id: `msg_${Date.now()}`,
          conversation_id: convId,
          sender_id: this.currentUser.id,
          content: introMessage,
          is_read: false,
          created_at: new Date().toISOString()
        });
      }

      // Add notification
      this.notifications.unshift({
        id: `notif_${Date.now()}`,
        recipient_id: this.currentUser.id,
        type: "match_created",
        title: "New Match!",
        body: `You and ${targetProfile.first_name} liked each other.`,
        is_read: false,
        created_at: new Date().toISOString()
      });

      return { success: true, isMatch: true, message: `It's a Match with ${targetProfile.first_name}!` };
    }

    // Single like stored
    const newLike: LikeItem = {
      id: `like_${Date.now()}`,
      sender_id: this.currentUser.id,
      recipient_id: targetProfileId,
      target_type: targetType,
      target_id: targetId,
      intro_message: introMessage,
      status: "pending",
      created_at: new Date().toISOString(),
      sender_profile: this.currentUser
    };
    this.likes.push(newLike);
    this.persist();

    return { success: true, isMatch: false, message: `Your like and note were sent to ${targetProfile.first_name}.` };
  }

  // 3. INCOMING LIKES
  public getIncomingLikes(): LikeItem[] {
    return this.likes.filter(l => l.recipient_id === this.currentUser.id && l.status === "pending");
  }

  // 4. MATCHES & REALTIME CHAT
  public getMatches(): MatchItem[] {
    return this.matches;
  }

  public getConversationMessages(conversationId: string): Message[] {
    return this.messages[conversationId] || [];
  }

  public sendMessage(conversationId: string, content: string): Message {
    const newMsg: Message = {
      id: `msg_${Date.now()}`,
      conversation_id: conversationId,
      sender_id: this.currentUser.id,
      content,
      is_read: false,
      created_at: new Date().toISOString()
    };

    if (!this.messages[conversationId]) {
      this.messages[conversationId] = [];
    }
    this.messages[conversationId].push(newMsg);

    // Update match last message
    const match = this.matches.find(m => m.conversation_id === conversationId);
    if (match) {
      match.last_message = {
        content,
        created_at: newMsg.created_at,
        is_read: false,
        sender_id: this.currentUser.id
      };
    }

    this.persist();
    return newMsg;
  }

  public resetToCleanState(): void {
    this.currentUser = { ...CLEAN_EMPTY_USER };
    this.likes = [];
    this.matches = [];
    this.messages = {};
    this.notifications = [];
    if (typeof window !== "undefined") {
      try {
        localStorage.removeItem("mingle_user_profile");
        localStorage.removeItem("mingle_user_likes");
        localStorage.removeItem("mingle_user_matches");
        localStorage.removeItem("mingle_user_messages");
      } catch {
        // Ignore
      }
    }
  }

  // 5. SUBSCRIPTION & LIMITS
  public getCurrentTier(): SubscriptionTier {
    return this.currentTier;
  }

  public getDailyLikesRemaining(): { used: number; total: number; unlimited: boolean } {
    const plan = MOCK_SUBSCRIPTION_PLANS.find(p => p.code === this.currentTier);
    const limit = plan?.daily_likes_limit ?? 5;
    return {
      used: this.dailyLikesUsedToday,
      total: limit,
      unlimited: limit > 500
    };
  }

  public setSubscriptionTier(tier: SubscriptionTier): void {
    this.currentTier = tier;
  }

  // 6. NOTIFICATIONS
  public getNotifications(): NotificationItem[] {
    return this.notifications;
  }

  public markAllNotificationsRead(): void {
    this.notifications.forEach(n => n.is_read = true);
  }

  // 7. REPORTS & MODERATION
  public submitReport(reportedProfileId: string, reason: string, details?: string): boolean {
    const report: ModerationReport = {
      id: `rep_${Date.now()}`,
      reporter_id: this.currentUser.id,
      reported_profile_id: reportedProfileId,
      reason,
      details,
      status: "pending",
      created_at: new Date().toISOString(),
      reported_profile: this.profiles.find(p => p.id === reportedProfileId)
    };
    this.reports.unshift(report);
    return true;
  }

  public getAdminReports(): ModerationReport[] {
    return this.reports;
  }

  // 8. VIDEO VERIFICATION & TRUST ENGINE
  public submitVideoVerification(videoUrl: string, challengePrompt: string): Profile {
    this.currentUser.is_verified = true;
    this.currentUser.verification_status = "verified";
    this.currentUser.verification_video_url = videoUrl;
    this.currentUser.verified_at = new Date().toISOString();

    const submission: VideoVerificationSubmission = {
      id: `ver_${Date.now()}`,
      profile_id: this.currentUser.id,
      user_name: this.currentUser.first_name || "New Member",
      video_url: videoUrl,
      challenge_prompt: challengePrompt,
      submitted_at: new Date().toISOString(),
      status: "verified",
      reviewed_at: new Date().toISOString(),
      reviewer_notes: "Auto-validated liveness test on submission."
    };

    this.verifications.unshift(submission);
    this.persist();
    return this.currentUser;
  }

  public getPendingVerifications(): VideoVerificationSubmission[] {
    return this.verifications;
  }

  public reviewVerification(submissionId: string, status: VerificationStatus, reviewerNotes?: string): void {
    const item = this.verifications.find(v => v.id === submissionId);
    if (item) {
      item.status = status;
      item.reviewed_at = new Date().toISOString();
      if (reviewerNotes) item.reviewer_notes = reviewerNotes;

      // If reviewing current user
      if (item.profile_id === this.currentUser.id) {
        this.currentUser.verification_status = status;
        this.currentUser.is_verified = status === "verified";
      }

      // If reviewing mock profiles
      const target = this.profiles.find(p => p.id === item.profile_id);
      if (target) {
        target.verification_status = status;
        target.is_verified = status === "verified";
      }

      this.persist();
    }
  }

  public getAdminStats() {
    return {
      totalUsers: 14280,
      activeUsers: 8940,
      newRegistrationsToday: 142,
      totalLikes: 68420,
      totalMatches: 9840,
      totalMessages: 145920,
      premiumUsers: 2150,
      subscriptionRevenueINR: 1248500,
      pendingReports: this.reports.filter(r => r.status === "pending").length + 4
    };
  }
}

// Global Singleton
export const dbService = new MingleDataService();
