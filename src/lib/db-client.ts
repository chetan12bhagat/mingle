import { 
  Profile, 
  LikeItem, 
  MatchItem, 
  Message, 
  NotificationItem, 
  SubscriptionTier, 
  ModerationReport,
  SubscriptionPlan
} from "@/types";
import { 
  MOCK_PROFILES, 
  CURRENT_USER_MOCK, 
  MOCK_SUBSCRIPTION_PLANS,
  MOCK_PROMPTS,
  MOCK_INTERESTS
} from "./supabase/mock-data";
import { calculateDistance } from "./utils";

class MingleDataService {
  private profiles: Profile[] = [...MOCK_PROFILES];
  private currentUser: Profile = { ...CURRENT_USER_MOCK };
  private likes: LikeItem[] = [
    {
      id: "like_init_1",
      sender_id: "usr_meera_02",
      recipient_id: "usr_current_user",
      target_type: "answer",
      target_id: "ans_dev_1",
      intro_message: "That sounds like the absolute dream Sunday! Do you have a favorite pottery studio?",
      status: "pending",
      created_at: new Date(Date.now() - 3600000 * 4).toISOString(),
      sender_profile: MOCK_PROFILES[1],
      target_preview: {
        prompt_question: "My ideal Sunday looks like...",
        prompt_answer: "Morning run by the sea, kneading ceramic clay, and a long phone call with family."
      }
    },
    {
      id: "like_init_2",
      sender_id: "usr_ananya_04",
      recipient_id: "usr_current_user",
      target_type: "photo",
      target_id: "pht_dev_1",
      intro_message: "Love the warm aesthetic here. Where was this taken?",
      status: "pending",
      created_at: new Date(Date.now() - 3600000 * 18).toISOString(),
      sender_profile: MOCK_PROFILES[3],
      target_preview: {
        photo_url: CURRENT_USER_MOCK.photos[0]?.photo_url
      }
    }
  ];

  private matches: MatchItem[] = [
    {
      id: "match_aarav_dev",
      user1_id: "usr_aarav_01",
      user2_id: "usr_current_user",
      is_active: true,
      created_at: new Date(Date.now() - 3600000 * 24 * 2).toISOString(),
      matched_profile: MOCK_PROFILES[0],
      conversation_id: "conv_aarav_dev",
      last_message: {
        content: "I'd love to check out that new exhibition with you this Saturday!",
        created_at: new Date(Date.now() - 3600000 * 2).toISOString(),
        is_read: true,
        sender_id: "usr_aarav_01"
      }
    }
  ];

  private messages: Record<string, Message[]> = {
    "conv_aarav_dev": [
      {
        id: "msg_1",
        conversation_id: "conv_aarav_dev",
        sender_id: "usr_current_user",
        content: "Hey Aarav! Loved your note about brutalist architecture. Are you following the restoration of the Fort heritage precinct?",
        is_read: true,
        created_at: new Date(Date.now() - 3600000 * 24).toISOString()
      },
      {
        id: "msg_2",
        conversation_id: "conv_aarav_dev",
        sender_id: "usr_aarav_01",
        content: "Yes! The masonry work they did on the arcades is stellar. Very few people notice those details.",
        is_read: true,
        created_at: new Date(Date.now() - 3600000 * 12).toISOString()
      },
      {
        id: "msg_3",
        conversation_id: "conv_aarav_dev",
        sender_id: "usr_aarav_01",
        content: "I'd love to check out that new exhibition with you this Saturday!",
        is_read: true,
        created_at: new Date(Date.now() - 3600000 * 2).toISOString()
      }
    ]
  };

  private notifications: NotificationItem[] = [
    {
      id: "notif_1",
      recipient_id: "usr_current_user",
      type: "like_received",
      title: "New thoughtful like",
      body: "Meera left a comment on your personality prompt.",
      is_read: false,
      created_at: new Date(Date.now() - 3600000 * 4).toISOString()
    },
    {
      id: "notif_2",
      recipient_id: "usr_current_user",
      type: "match_created",
      title: "It's a mutual match!",
      body: "You and Aarav connected. Start your conversation.",
      is_read: true,
      created_at: new Date(Date.now() - 3600000 * 24 * 2).toISOString()
    }
  ];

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

    return newMsg;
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
