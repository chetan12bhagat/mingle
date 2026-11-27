import { Profile, Prompt, Interest, SubscriptionPlan } from "@/types";

export const MOCK_PROMPTS: Prompt[] = [
  { id: "p1", question: "My ideal Sunday looks like...", category: "lifestyle", is_active: true },
  { id: "p2", question: "The quickest way to my heart is...", category: "romance", is_active: true },
  { id: "p3", question: "A random fact about me...", category: "quirks", is_active: true },
  { id: "p4", question: "My perfect first date would be...", category: "dating", is_active: true },
  { id: "p5", question: "Together, we could...", category: "partnership", is_active: true },
  { id: "p6", question: "My most controversial opinion...", category: "opinion", is_active: true },
  { id: "p7", question: "I am happiest when...", category: "lifestyle", is_active: true },
  { id: "p8", question: "One thing I want to learn is...", category: "growth", is_active: true },
  { id: "p9", question: "You should NOT message me if...", category: "boundaries", is_active: true },
  { id: "p10", question: "A life goal of mine is...", category: "ambition", is_active: true },
];

export const MOCK_INTERESTS: Interest[] = [
  { id: "i1", name: "Art & Architecture", category: "creativity", icon_name: "Palette" },
  { id: "i2", name: "Indie Films & Cinema", category: "media", icon_name: "Film" },
  { id: "i3", name: "Specialty Coffee", category: "lifestyle", icon_name: "Coffee" },
  { id: "i4", name: "Hiking & Outdoors", category: "adventure", icon_name: "Mountain" },
  { id: "i5", name: "Live Music & Concerts", category: "music", icon_name: "Music" },
  { id: "i6", name: "Philosophy & Books", category: "intellectual", icon_name: "BookOpen" },
  { id: "i7", name: "Culinary Adventures", category: "food", icon_name: "Utensils" },
  { id: "i8", name: "Tech & Startups", category: "tech", icon_name: "Laptop" },
  { id: "i9", name: "Fitness & Pilates", category: "wellness", icon_name: "Activity" },
  { id: "i10", name: "Analog Photography", category: "creativity", icon_name: "Camera" },
  { id: "i11", name: "World Travel", category: "adventure", icon_name: "Compass" },
  { id: "i12", name: "Wine Tasting", category: "lifestyle", icon_name: "Wine" },
];

export const MOCK_SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: "plan_free",
    code: "free",
    name: "Free",
    price_inr: 0,
    price_usd: 0,
    daily_likes_limit: 5,
    features: [
      "5 Intentional likes per day",
      "Standard 30 km radius discovery",
      "Mutual matching & real-time messaging",
      "Basic age & distance filters",
      "Profile verification eligibility"
    ],
    is_active: true
  },
  {
    id: "plan_plus",
    code: "plus",
    name: "Mingle Plus",
    price_inr: 349,
    price_usd: 4.99,
    daily_likes_limit: 25,
    features: [
      "25 Intentional likes per day",
      "Expandable discovery radius (up to 150 km)",
      "See who already liked your photos & prompts",
      "Advanced compatibility filters",
      "Rewind your last passed profile"
    ],
    is_active: true
  },
  {
    id: "plan_premium",
    code: "premium",
    name: "Mingle Premium",
    price_inr: 699,
    price_usd: 8.99,
    daily_likes_limit: 9999,
    features: [
      "Unlimited intentional likes",
      "Nationwide & global distance discovery",
      "Full incoming likes gallery with instant matching",
      "Curated daily 'Most Compatible Nearby' picks",
      "Incognito discovery mode"
    ],
    is_active: true
  }
];

export const MOCK_PROFILES: Profile[] = [
  {
    id: "usr_aarav_01",
    first_name: "Aarav",
    date_of_birth: "1997-04-12",
    age: 27,
    gender: "Man",
    interested_in: ["Woman"],
    city: "Mumbai, Bandra West",
    latitude: 19.0544,
    longitude: 72.8285,
    profession: "Architectural Designer",
    education: "Master of Architecture, CEPT",
    languages: ["English", "Hindi", "Gujarati"],
    relationship_intent: "long_term",
    bio: "Obsessed with brutalist geometry, pour-over Ethiopian roasts, and spontaneous vinyl crate digging.",
    is_onboarded: true,
    is_verified: true,
    verification_status: "verified",
    verified_at: "2026-11-20T10:00:00.000Z",
    visibility_settings: { show_age: true, show_distance: true, show_education: true },
    photos: [
      {
        id: "pht_aarav_1",
        profile_id: "usr_aarav_01",
        photo_url: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1200&q=80",
        order_index: 0,
        is_primary: true,
        moderation_status: "approved"
      },
      {
        id: "pht_aarav_2",
        profile_id: "usr_aarav_01",
        photo_url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80",
        order_index: 1,
        is_primary: false,
        moderation_status: "approved"
      },
      {
        id: "pht_aarav_3",
        profile_id: "usr_aarav_01",
        photo_url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1200&q=80",
        order_index: 2,
        is_primary: false,
        moderation_status: "approved"
      }
    ],
    answers: [
      {
        id: "ans_aarav_1",
        profile_id: "usr_aarav_01",
        prompt_id: "p1",
        question: "My ideal Sunday looks like...",
        answer_text: "Freshly ground Chemex brew, sketching heritage facades in Fort, and cooking cacio e pepe from scratch while listening to jazz."
      },
      {
        id: "ans_aarav_2",
        profile_id: "usr_aarav_01",
        prompt_id: "p4",
        question: "My perfect first date would be...",
        answer_text: "Meeting at a quiet art exhibition opening followed by finding the best hidden gelateria in the city."
      },
      {
        id: "ans_aarav_3",
        profile_id: "usr_aarav_01",
        prompt_id: "p6",
        question: "My most controversial opinion...",
        answer_text: "Minimalist beige interiors have drained the soul out of contemporary modern homes. Bring back warm textures!"
      }
    ],
    interests: [
      { id: "i1", name: "Art & Architecture", category: "creativity" },
      { id: "i3", name: "Specialty Coffee", category: "lifestyle" },
      { id: "i10", name: "Analog Photography", category: "creativity" },
      { id: "i6", name: "Philosophy & Books", category: "intellectual" }
    ],
    match_score: 96,
    shared_reasons: ["Within 1 km radius in Bandra", "Shared love for Architecture", "Looking for Long-Term Relationship"]
  },
  {
    id: "usr_ananya_04",
    first_name: "Ananya",
    date_of_birth: "1996-03-30",
    age: 28,
    gender: "Woman",
    interested_in: ["Man"],
    city: "Mumbai, Colaba",
    latitude: 18.9067,
    longitude: 72.8147,
    profession: "Environmental Scientist",
    education: "M.Sc. Ecology & Conservation, Oxford",
    languages: ["English", "Hindi", "French"],
    relationship_intent: "long_term",
    bio: "Working on marine biodiversity preservation. Deeply passionate about ocean sailing, zero-waste cooking, and classical piano.",
    is_onboarded: true,
    is_verified: true,
    verification_status: "verified",
    verified_at: "2026-11-22T14:30:00.000Z",
    visibility_settings: { show_age: true, show_distance: true, show_education: true },
    photos: [
      {
        id: "pht_ananya_1",
        profile_id: "usr_ananya_04",
        photo_url: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1200&q=80",
        order_index: 0,
        is_primary: true,
        moderation_status: "approved"
      },
      {
        id: "pht_ananya_2",
        profile_id: "usr_ananya_04",
        photo_url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1200&q=80",
        order_index: 1,
        is_primary: false,
        moderation_status: "approved"
      }
    ],
    answers: [
      {
        id: "ans_ananya_1",
        profile_id: "usr_ananya_04",
        prompt_id: "p4",
        question: "My perfect first date would be...",
        answer_text: "Walking along Marine Drive as dusk settles, grab kulfi, and debate whether time travel would save the biosphere."
      },
      {
        id: "ans_ananya_2",
        profile_id: "usr_ananya_04",
        prompt_id: "p10",
        question: "A life goal of mine is...",
        answer_text: "To publish an illustrated field guide to the hidden coral systems along the Konkan coast."
      },
      {
        id: "ans_ananya_3",
        profile_id: "usr_ananya_04",
        prompt_id: "p2",
        question: "The quickest way to my heart is...",
        answer_text: "Genuine curiosity about how things work and knowing when to laugh at yourself."
      }
    ],
    interests: [
      { id: "i11", name: "World Travel", category: "adventure" },
      { id: "i4", name: "Hiking & Outdoors", category: "adventure" },
      { id: "i6", name: "Philosophy & Books", category: "intellectual" },
      { id: "i12", name: "Wine Tasting", category: "lifestyle" }
    ],
    match_score: 93,
    shared_reasons: ["~17 km away (Mumbai South)", "Mutual interest in Conservation", "Seeking genuine connection"]
  },
  {
    id: "usr_pooja_06",
    first_name: "Pooja",
    date_of_birth: "1998-05-18",
    age: 26,
    gender: "Woman",
    interested_in: ["Man"],
    city: "Navi Mumbai, Vashi",
    latitude: 19.0771,
    longitude: 72.9986,
    profession: "UI/UX & Brand Designer",
    education: "National Institute of Design (NID)",
    languages: ["English", "Hindi", "Marathi"],
    relationship_intent: "long_term",
    bio: "Passionate about typography, modern art museum visits, and making handcrafted ceramic cups on rainy afternoons.",
    is_onboarded: true,
    is_verified: false,
    verification_status: "unverified",
    visibility_settings: { show_age: true, show_distance: true, show_education: true },
    photos: [
      {
        id: "pht_pooja_1",
        profile_id: "usr_pooja_06",
        photo_url: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80",
        order_index: 0,
        is_primary: true,
        moderation_status: "approved"
      },
      {
        id: "pht_pooja_2",
        profile_id: "usr_pooja_06",
        photo_url: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80",
        order_index: 1,
        is_primary: false,
        moderation_status: "approved"
      }
    ],
    answers: [
      {
        id: "ans_pooja_1",
        profile_id: "usr_pooja_06",
        prompt_id: "p1",
        question: "My ideal Sunday looks like...",
        answer_text: "Cycling around Palm Beach Road at dawn, stopping for idlis and filter coffee, followed by watercolor sketching."
      },
      {
        id: "ans_pooja_2",
        profile_id: "usr_pooja_06",
        prompt_id: "p2",
        question: "The quickest way to my heart is...",
        answer_text: "Appreciating subtle graphic details and offering to cook a collaborative dinner from scratch."
      },
      {
        id: "ans_pooja_3",
        profile_id: "usr_pooja_06",
        prompt_id: "p5",
        question: "Together, we could...",
        answer_text: "Design and build a warm, sustainable home filled with plants, ceramics, and good music."
      }
    ],
    interests: [
      { id: "i1", name: "Art & Architecture", category: "creativity" },
      { id: "i3", name: "Specialty Coffee", category: "lifestyle" },
      { id: "i10", name: "Analog Photography", category: "creativity" },
      { id: "i8", name: "Tech & Startups", category: "tech" }
    ],
    match_score: 95,
    shared_reasons: ["~18 km away (Within 30 km radius)", "Shared passion for Ceramics & Design", "Looking for Long-Term Relationship"]
  },
  {
    id: "usr_rohan_05",
    first_name: "Rohan",
    date_of_birth: "1996-07-22",
    age: 28,
    gender: "Man",
    interested_in: ["Woman"],
    city: "Thane West, Meadows",
    latitude: 19.2183,
    longitude: 72.9781,
    profession: "Sustainable Urban Planner",
    education: "B.Tech Civil & Urban Planning",
    languages: ["English", "Hindi", "Marathi"],
    relationship_intent: "life_partner",
    bio: "Working to make cities greener and more pedestrian-friendly. Avid rock climber, sourdough baker, and lover of mountain trails.",
    is_onboarded: true,
    is_verified: true,
    verification_status: "verified",
    verified_at: "2026-11-25T11:00:00.000Z",
    visibility_settings: { show_age: true, show_distance: true, show_education: true },
    photos: [
      {
        id: "pht_rohan_1",
        profile_id: "usr_rohan_05",
        photo_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=80",
        order_index: 0,
        is_primary: true,
        moderation_status: "approved"
      },
      {
        id: "pht_rohan_2",
        profile_id: "usr_rohan_05",
        photo_url: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=1200&q=80",
        order_index: 1,
        is_primary: false,
        moderation_status: "approved"
      }
    ],
    answers: [
      {
        id: "ans_rohan_1",
        profile_id: "usr_rohan_05",
        prompt_id: "p4",
        question: "My perfect first date would be...",
        answer_text: "A stroll around Upvan Lake at sunset, picking up steaming momos, and talking about childhood adventures."
      },
      {
        id: "ans_rohan_2",
        profile_id: "usr_rohan_05",
        prompt_id: "p7",
        question: "I am happiest when...",
        answer_text: "Pitching a tent under starlit mountain skies with someone who appreciates quiet moments."
      },
      {
        id: "ans_rohan_3",
        profile_id: "usr_rohan_05",
        prompt_id: "p8",
        question: "One thing I want to learn is...",
        answer_text: "Handmade ceramic pottery and Japanese woodworking."
      }
    ],
    interests: [
      { id: "i4", name: "Hiking & Outdoors", category: "adventure" },
      { id: "i1", name: "Art & Architecture", category: "creativity" },
      { id: "i3", name: "Specialty Coffee", category: "lifestyle" },
      { id: "i6", name: "Philosophy & Books", category: "intellectual" }
    ],
    match_score: 91,
    shared_reasons: ["~23 km away (Within 30 km radius)", "Shared interest in Ceramics & Outdoors", "Seeking Life Partner"]
  },
  {
    id: "usr_meera_02",
    first_name: "Meera",
    date_of_birth: "1998-08-23",
    age: 26,
    gender: "Woman",
    interested_in: ["Man"],
    city: "Bengaluru, Indiranagar",
    latitude: 12.9784,
    longitude: 77.6408,
    profession: "Product Strategist & Writer",
    education: "B.A. Literature, St. Stephen's",
    languages: ["English", "Hindi", "Malayalam"],
    relationship_intent: "life_partner",
    bio: "Finding balance between building zero-to-one tech products, reading historical fiction, and weekend hikes in Coorg.",
    is_onboarded: true,
    is_verified: false,
    verification_status: "unverified",
    visibility_settings: { show_age: true, show_distance: true, show_education: true },
    photos: [
      {
        id: "pht_meera_1",
        profile_id: "usr_meera_02",
        photo_url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80",
        order_index: 0,
        is_primary: true,
        moderation_status: "approved"
      },
      {
        id: "pht_meera_2",
        profile_id: "usr_meera_02",
        photo_url: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80",
        order_index: 1,
        is_primary: false,
        moderation_status: "approved"
      }
    ],
    answers: [
      {
        id: "ans_meera_1",
        profile_id: "usr_meera_02",
        prompt_id: "p2",
        question: "The quickest way to my heart is...",
        answer_text: "Recommending an obscure essay collection, remembering how I take my Darjeeling tea, or being kind to street animals."
      },
      {
        id: "ans_meera_2",
        profile_id: "usr_meera_02",
        prompt_id: "p5",
        question: "Together, we could...",
        answer_text: "Host candle-lit dinners for our friends, travel to heritage bookstores in Edinburgh, and build a peaceful sanctuary together."
      },
      {
        id: "ans_meera_3",
        profile_id: "usr_meera_02",
        prompt_id: "p8",
        question: "One thing I want to learn is...",
        answer_text: "Pottery throwing without the wheel collapsing on the fifth spin!"
      }
    ],
    interests: [
      { id: "i6", name: "Philosophy & Books", category: "intellectual" },
      { id: "i8", name: "Tech & Startups", category: "tech" },
      { id: "i4", name: "Hiking & Outdoors", category: "adventure" },
      { id: "i7", name: "Culinary Adventures", category: "food" }
    ],
    match_score: 88,
    shared_reasons: ["Compatible relationship intentions", "Common passions in Books & Travel", "Located in Bengaluru (~840 km)"]
  },
  {
    id: "usr_karan_03",
    first_name: "Karan",
    date_of_birth: "1995-11-15",
    age: 29,
    gender: "Man",
    interested_in: ["Woman"],
    city: "New Delhi, Vasant Vihar",
    latitude: 28.5603,
    longitude: 77.1624,
    profession: "Documentary Cinematographer",
    education: "Film & Television Institute of India",
    languages: ["English", "Hindi", "Punjabi"],
    relationship_intent: "long_term",
    bio: "Always looking for golden-hour light. I tell stories through lenses and spend winters exploring the Himalayas with a 35mm camera.",
    is_onboarded: true,
    is_verified: false,
    verification_status: "unverified",
    visibility_settings: { show_age: true, show_distance: true, show_education: true },
    photos: [
      {
        id: "pht_karan_1",
        profile_id: "usr_karan_03",
        photo_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=80",
        order_index: 0,
        is_primary: true,
        moderation_status: "approved"
      },
      {
        id: "pht_karan_2",
        profile_id: "usr_karan_03",
        photo_url: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=1200&q=80",
        order_index: 1,
        is_primary: false,
        moderation_status: "approved"
      }
    ],
    answers: [
      {
        id: "ans_karan_1",
        profile_id: "usr_karan_03",
        prompt_id: "p3",
        question: "A random fact about me...",
        answer_text: "I once spent three weeks in Ladakh filming snow leopards in -20°C with nothing but thermals, momos, and hot butter tea."
      },
      {
        id: "ans_karan_2",
        profile_id: "usr_karan_03",
        prompt_id: "p1",
        question: "My ideal Sunday looks like...",
        answer_text: "Developing film in my bathroom darkroom, listening to Khruangbin, and making sourdough focaccia."
      },
      {
        id: "ans_karan_3",
        profile_id: "usr_karan_03",
        prompt_id: "p7",
        question: "I am happiest when...",
        answer_text: "Sitting around a mountain bonfire with people who aren't glued to their phone screens."
      }
    ],
    interests: [
      { id: "i2", name: "Indie Films & Cinema", category: "media" },
      { id: "i10", name: "Analog Photography", category: "creativity" },
      { id: "i4", name: "Hiking & Outdoors", category: "adventure" },
      { id: "i5", name: "Live Music & Concerts", category: "music" }
    ],
    match_score: 84,
    shared_reasons: ["Passionate about Photography & Arts", "Located in New Delhi (~1,150 km)"]
  }
];

export const CURRENT_USER_MOCK: Profile = {
  id: "usr_current_user",
  first_name: "Dev",
  date_of_birth: "1997-09-10",
  age: 27,
  gender: "Man",
  interested_in: ["Woman"],
  city: "Mumbai, Bandra West",
  latitude: 19.0596,
  longitude: 72.8295,
  profession: "Software Architect & Ceramicist",
  education: "B.Tech Computer Science, IIT Bombay",
  languages: ["English", "Hindi"],
  relationship_intent: "long_term",
  bio: "Writing code by day, building handmade stoneware ceramics on weekends. Looking for someone grounded and kind.",
  is_onboarded: true,
  visibility_settings: { show_age: true, show_distance: true, show_education: true },
  photos: [
    {
      id: "pht_dev_1",
      profile_id: "usr_current_user",
      photo_url: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=1200&q=80",
      order_index: 0,
      is_primary: true,
      moderation_status: "approved"
    },
    {
      id: "pht_dev_2",
      profile_id: "usr_current_user",
      photo_url: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=1200&q=80",
      order_index: 1,
      is_primary: false,
      moderation_status: "approved"
    }
  ],
  answers: [
    {
      id: "ans_dev_1",
      profile_id: "usr_current_user",
      prompt_id: "p1",
      question: "My ideal Sunday looks like...",
      answer_text: "Morning run by the sea, kneading ceramic clay, and a long phone call with family over homemade chai."
    },
    {
      id: "ans_dev_2",
      profile_id: "usr_current_user",
      prompt_id: "p2",
      question: "The quickest way to my heart is...",
      answer_text: "Sharing your favorite obscure Spotify track and not minding if we get lost while exploring."
    },
    {
      id: "ans_dev_3",
      profile_id: "usr_current_user",
      prompt_id: "p5",
      question: "Together, we could...",
      answer_text: "Visit small artisanal workshops across Japan and build a home filled with warmth and books."
    }
  ],
  interests: [
    { id: "i1", name: "Art & Architecture", category: "creativity" },
    { id: "i3", name: "Specialty Coffee", category: "lifestyle" },
    { id: "i8", name: "Tech & Startups", category: "tech" }
  ]
};
