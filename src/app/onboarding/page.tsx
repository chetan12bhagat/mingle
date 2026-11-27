"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { 
  Heart, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  Upload, 
  Trash2, 
  Star, 
  Sparkles, 
  ShieldCheck, 
  Sliders, 
  Eye, 
  User, 
  Plus, 
  HelpCircle,
  Navigation,
  Loader2,
  ImagePlus,
  ArrowLeftRight,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { MOCK_PROMPTS, MOCK_INTERESTS } from "@/lib/supabase/mock-data";
import { calculateAge } from "@/lib/utils";
import { detectUserLocation } from "@/lib/location";
import { dbService } from "@/lib/db-client";
import { processGalleryFiles } from "@/lib/image-utils";
import { Profile, RelationshipIntent, ModerationStatus } from "@/types";

export default function OnboardingPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 8;

  // Step 1: Account (Clean empty initial state - no dummy data)
  const [firstName, setFirstName] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [phone, setPhone] = useState("");

  // Step 2: Personal Details (Clean empty initial state)
  const [gender, setGender] = useState("Woman");
  const [interestedIn, setInterestedIn] = useState<string[]>(["Man"]);
  const [city, setCity] = useState("");
  const [profession, setProfession] = useState("");
  const [education, setEducation] = useState("");
  const [languages, setLanguages] = useState<string[]>(["English"]);
  const [isLocatingCity, setIsLocatingCity] = useState(false);
  const [userCoords, setUserCoords] = useState<{ lat: number; lon: number } | null>(null);

  const handleAutoDetectCity = async () => {
    setIsLocatingCity(true);
    setStepError(null);
    try {
      const loc = await detectUserLocation();
      setCity(loc.city);
      setUserCoords({ lat: loc.latitude, lon: loc.longitude });
      dbService.updateCurrentUserLocation(loc.latitude, loc.longitude, loc.city);
    } catch (err: any) {
      setStepError(err.message || "Unable to auto-detect location. Please enter your neighborhood manually.");
    } finally {
      setIsLocatingCity(false);
    }
  };

  // Step 3: Relationship Intent & Visibility
  const [relationshipIntent, setRelationshipIntent] = useState<RelationshipIntent>("long_term");
  const [showAge, setShowAge] = useState(true);
  const [showDistance, setShowDistance] = useState(true);
  const [showEducation, setShowEducation] = useState(true);

  // Step 4: Photos (Starts completely empty - user picks from device gallery)
  const [photos, setPhotos] = useState<Array<{ id: string; url: string; isPrimary: boolean }>>([]);
  const [isProcessingPhotos, setIsProcessingPhotos] = useState(false);

  // Step 5: Personality Prompts (3 prompts with blank answers for user's authentic voice)
  const [selectedPrompts, setSelectedPrompts] = useState<Array<{ promptId: string; question: string; answer: string }>>([
    {
      promptId: "p1",
      question: "My ideal Sunday looks like...",
      answer: ""
    },
    {
      promptId: "p2",
      question: "The quickest way to my heart is...",
      answer: ""
    },
    {
      promptId: "p5",
      question: "Together, we could...",
      answer: ""
    }
  ]);

  // Step 6: Interests (Starts empty for user's personal choice)
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);

  // Step 7: Discovery Preferences
  const [minAge, setMinAge] = useState(21);
  const [maxAge, setMaxAge] = useState(35);
  const [maxDistance, setMaxDistance] = useState(30);
  const [preferredGenders, setPreferredGenders] = useState<string[]>(["Man"]);

  // Error handling
  const [stepError, setStepError] = useState<string | null>(null);

  // Handlers for device gallery photos
  const handleOpenGallery = () => {
    fileInputRef.current?.click();
  };

  const handleFilesSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsProcessingPhotos(true);
    setStepError(null);

    try {
      const { successful, errors } = await processGalleryFiles(files, 6, photos.length);
      
      if (errors.length > 0) {
        setStepError(errors.join(" "));
      }

      if (successful.length > 0) {
        const newItems = successful.map((item, idx) => ({
          id: item.id,
          url: item.dataUrl,
          isPrimary: photos.length === 0 && idx === 0,
        }));
        setPhotos(prev => [...prev, ...newItems]);
      }
    } catch (err: any) {
      setStepError(err.message || "Failed to load photos from your device.");
    } finally {
      setIsProcessingPhotos(false);
      // Reset input value so same files can be re-selected if desired
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleReorderPhoto = (index: number, direction: "prev" | "next") => {
    const targetIndex = direction === "prev" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= photos.length) return;

    const newPhotos = [...photos];
    const [moved] = newPhotos.splice(index, 1);
    newPhotos.splice(targetIndex, 0, moved);
    setPhotos(newPhotos);
  };

  const handleDeletePhoto = (id: string) => {
    const updated = photos.filter(p => p.id !== id);
    if (!updated.some(p => p.isPrimary) && updated.length > 0) {
      updated[0].isPrimary = true;
    }
    setPhotos(updated);
  };

  const handleSetPrimary = (id: string) => {
    setPhotos(photos.map(p => ({ ...p, isPrimary: p.id === id })));
  };

  // Handlers for step progression
  const handleNext = () => {
    setStepError(null);

    if (currentStep === 1) {
      if (!firstName.trim() || !dateOfBirth) {
        setStepError("Please provide your name and date of birth.");
        return;
      }
      const age = calculateAge(dateOfBirth);
      if (age < 18) {
        setStepError("You must be at least 18 years of age to continue.");
        return;
      }
      if (!phone.trim()) {
        setStepError("Please provide your mobile phone number for verification.");
        return;
      }
    }

    if (currentStep === 2) {
      if (!city.trim() || !profession.trim() || !education.trim()) {
        setStepError("Please fill in your neighborhood/city, profession, and education.");
        return;
      }
    }

    if (currentStep === 4 && photos.length < 1) {
      setStepError("Please upload at least 1 photo from your device gallery to represent yourself.");
      return;
    }

    if (currentStep === 5) {
      if (selectedPrompts.length !== 3) {
        setStepError("Please complete exactly 3 personality prompts.");
        return;
      }
      for (const p of selectedPrompts) {
        if (!p.answer.trim()) {
          setStepError("Please write an answer for all 3 chosen personality prompts.");
          return;
        }
      }
    }

    if (currentStep === 6 && selectedInterests.length < 3) {
      setStepError("Please select at least 3 interests that spark your curiosity.");
      return;
    }

    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      // Publish profile with real user data
      const calculatedAge = calculateAge(dateOfBirth);
      const userProfile: Profile = {
        id: `usr_${Date.now()}`,
        first_name: firstName.trim(),
        age: calculatedAge,
        date_of_birth: dateOfBirth,
        city: city.trim(),
        latitude: userCoords?.lat || 19.0596,
        longitude: userCoords?.lon || 72.8295,
        profession: profession.trim(),
        education: education.trim(),
        gender,
        interested_in: interestedIn,
        relationship_intent: relationshipIntent,
        bio: `${profession.trim()} based in ${city.trim()}. Passionate about authentic connections.`,
        photos: photos.map((p, idx) => ({
          id: p.id,
          profile_id: `usr_${Date.now()}`,
          photo_url: p.url,
          order_index: idx + 1,
          is_primary: p.isPrimary,
          moderation_status: "approved" as ModerationStatus,
        })),
        answers: selectedPrompts.map((sp) => ({
          id: `ans_${Date.now()}_${sp.promptId}`,
          profile_id: `usr_${Date.now()}`,
          prompt_id: sp.promptId,
          question: sp.question,
          answer_text: sp.answer.trim()
        })),
        interests: selectedInterests.map(id => {
          const found = MOCK_INTERESTS.find(i => i.id === id);
          return {
            id,
            name: found?.name || id,
            category: found?.category || "General"
          };
        }),
        is_onboarded: true,
        visibility_settings: {
          show_age: showAge,
          show_distance: showDistance,
          show_education: showEducation
        }
      };

      dbService.saveCurrentUser(userProfile);
      router.push("/discover");
    }
  };

  const handlePrev = () => {
    setStepError(null);
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="min-h-screen bg-cream-100 flex flex-col justify-between py-8 px-4 sm:px-6 lg:px-8">
      {/* Top Header */}
      <div className="max-w-2xl mx-auto w-full flex items-center justify-between pb-6 border-b border-burgundy-200/50">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-burgundy-700 flex items-center justify-center text-white">
            <Heart className="w-4 h-4 fill-rose-soft text-rose-soft" />
          </div>
          <span className="font-editorial text-2xl font-bold tracking-tight text-burgundy-700">
            MINGLE
          </span>
        </Link>

        {/* Progress pills */}
        <div className="flex items-center gap-1.5">
          {Array.from({ length: totalSteps }).map((_, i) => (
            <div
              key={i}
              className={`h-2 rounded-full transition-all duration-300 ${
                i + 1 === currentStep
                  ? "w-8 bg-burgundy-700"
                  : i + 1 < currentStep
                  ? "w-3 bg-burgundy-400"
                  : "w-3 bg-cream-300"
              }`}
            />
          ))}
          <span className="text-xs font-semibold text-charcoal-500 ml-2">
            Step {currentStep} of {totalSteps}
          </span>
        </div>
      </div>

      {/* Main Form Content */}
      <div className="max-w-2xl mx-auto w-full my-8">
        <div className="bg-white p-6 sm:p-10 rounded-4xl border border-burgundy-200/60 shadow-editorial space-y-6">
          {stepError && (
            <div className="p-3.5 bg-red-50 border border-red-200 text-red-700 rounded-2xl text-xs font-medium">
              {stepError}
            </div>
          )}

          {/* STEP 1: ACCOUNT */}
          {currentStep === 1 && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="space-y-2">
                <span className="text-xs uppercase font-semibold text-burgundy-700 tracking-wider">Step 1</span>
                <h2 className="font-editorial text-3xl font-bold text-charcoal-900">Your Identity</h2>
                <p className="text-xs text-charcoal-600">The basics to establish your authentic, verified presence.</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-charcoal-700 mb-1">First Name</label>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full px-4 py-3 bg-cream-50 border border-burgundy-200 rounded-2xl text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-charcoal-700 mb-1">Date of Birth (Must be 18+)</label>
                  <input
                    type="date"
                    value={dateOfBirth}
                    onChange={(e) => setDateOfBirth(e.target.value)}
                    className="w-full px-4 py-3 bg-cream-50 border border-burgundy-200 rounded-2xl text-sm"
                  />
                  <p className="text-[11px] text-charcoal-500 mt-1">Calculated age: {calculateAge(dateOfBirth)} years old</p>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-charcoal-700 mb-1">Mobile Phone (For verification)</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-3 bg-cream-50 border border-burgundy-200 rounded-2xl text-sm"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: PERSONAL DETAILS */}
          {currentStep === 2 && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="space-y-2">
                <span className="text-xs uppercase font-semibold text-burgundy-700 tracking-wider">Step 2</span>
                <h2 className="font-editorial text-3xl font-bold text-charcoal-900">Personal Details</h2>
                <p className="text-xs text-charcoal-600">Help compatible singles learn what defines your daily reality.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-charcoal-700 mb-1">I am a</label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="w-full px-4 py-3 bg-cream-50 border border-burgundy-200 rounded-2xl text-sm"
                  >
                    <option value="Man">Man</option>
                    <option value="Woman">Woman</option>
                    <option value="Non-binary">Non-binary</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-charcoal-700 mb-1">Interested in</label>
                  <select
                    value={interestedIn[0]}
                    onChange={(e) => setInterestedIn([e.target.value])}
                    className="w-full px-4 py-3 bg-cream-50 border border-burgundy-200 rounded-2xl text-sm"
                  >
                    <option value="Woman">Women</option>
                    <option value="Man">Men</option>
                    <option value="Everyone">Everyone</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-semibold uppercase text-charcoal-700">Neighborhood & City</label>
                    <button
                      type="button"
                      onClick={handleAutoDetectCity}
                      disabled={isLocatingCity}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-burgundy-700 hover:text-burgundy-900 transition-colors disabled:opacity-50"
                    >
                      {isLocatingCity ? (
                        <>
                          <Loader2 className="w-3 h-3 animate-spin" />
                          <span>Detecting GPS...</span>
                        </>
                      ) : (
                        <>
                          <Navigation className="w-3 h-3" />
                          <span>Auto-Detect Location</span>
                        </>
                      )}
                    </button>
                  </div>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Bandra West, Mumbai"
                    className="w-full px-4 py-3 bg-cream-50 border border-burgundy-200 rounded-2xl text-sm"
                  />
                  {userCoords && (
                    <p className="text-[10px] text-charcoal-500 mt-1">
                      Coordinates linked for 30 km radius matching
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-charcoal-700 mb-1">Profession</label>
                  <input
                    type="text"
                    value={profession}
                    onChange={(e) => setProfession(e.target.value)}
                    placeholder="e.g. Architect"
                    className="w-full px-4 py-3 bg-cream-50 border border-burgundy-200 rounded-2xl text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-charcoal-700 mb-1">Education</label>
                  <input
                    type="text"
                    value={education}
                    onChange={(e) => setEducation(e.target.value)}
                    placeholder="e.g. IIT Bombay"
                    className="w-full px-4 py-3 bg-cream-50 border border-burgundy-200 rounded-2xl text-sm"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: RELATIONSHIP GOALS & PRIVACY */}
          {currentStep === 3 && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="space-y-2">
                <span className="text-xs uppercase font-semibold text-burgundy-700 tracking-wider">Step 3</span>
                <h2 className="font-editorial text-3xl font-bold text-charcoal-900">Relationship Intentions</h2>
                <p className="text-xs text-charcoal-600">Total clarity prevents wasted time and misalignment.</p>
              </div>

              <div className="space-y-3">
                {[
                  { id: "long_term", title: "Long-Term Relationship", desc: "Open to romance that grows into a lasting commitment." },
                  { id: "life_partner", title: "Life Partner / Marriage", desc: "Seeking a life companion with shared values." },
                  { id: "dating", title: "Dating with Intent", desc: "Enjoying thoughtful dates while seeing where things lead." },
                  { id: "friendship", title: "Meaningful Friendship", desc: "Expanding my circle with deep, creative kindred spirits." },
                  { id: "figuring_out", title: "Still Figuring It Out", desc: "Keeping an open mind to the right human." },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setRelationshipIntent(item.id as RelationshipIntent)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between ${
                      relationshipIntent === item.id
                        ? "border-burgundy-700 bg-burgundy-50/50 shadow-sm"
                        : "border-cream-300 hover:border-burgundy-300 bg-cream-50"
                    }`}
                  >
                    <div>
                      <h4 className="font-semibold text-sm text-charcoal-900">{item.title}</h4>
                      <p className="text-xs text-charcoal-600">{item.desc}</p>
                    </div>
                    {relationshipIntent === item.id && (
                      <CheckCircle2 className="w-5 h-5 text-burgundy-700 shrink-0" />
                    )}
                  </button>
                ))}
              </div>

              <div className="pt-4 border-t border-cream-200 space-y-3">
                <h4 className="text-xs font-semibold uppercase text-charcoal-700">Display Settings</h4>
                <div className="flex items-center justify-between py-2">
                  <span className="text-xs text-charcoal-800">Show age on public profile</span>
                  <input
                    type="checkbox"
                    checked={showAge}
                    onChange={(e) => setShowAge(e.target.checked)}
                    className="w-4 h-4 text-burgundy-700 rounded"
                  />
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-xs text-charcoal-800">Show city & distance</span>
                  <input
                    type="checkbox"
                    checked={showDistance}
                    onChange={(e) => setShowDistance(e.target.checked)}
                    className="w-4 h-4 text-burgundy-700 rounded"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: PROFILE PHOTOS (DEVICE GALLERY ACCESS) */}
          {currentStep === 4 && (
            <div className="space-y-6 animate-in fade-in duration-300">
              {/* Hidden HTML5 File Input for Native Gallery Access */}
              <input
                type="file"
                ref={fileInputRef}
                accept="image/png, image/jpeg, image/jpg, image/webp, image/heic"
                multiple
                onChange={handleFilesSelected}
                className="hidden"
              />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="space-y-1">
                  <span className="text-xs uppercase font-semibold text-burgundy-700 tracking-wider">Step 4</span>
                  <h2 className="font-editorial text-3xl font-bold text-charcoal-900">Your Photo Gallery</h2>
                  <p className="text-xs text-charcoal-600">
                    Upload up to 6 authentic photos from your device gallery or camera roll.
                  </p>
                </div>

                <div className="text-right">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-burgundy-50 text-burgundy-800 border border-burgundy-200">
                    {photos.length} / 6 Photos
                  </span>
                </div>
              </div>

              {/* Gallery Trigger Dropzone */}
              {photos.length < 6 && (
                <div 
                  onClick={handleOpenGallery}
                  className="border-2 border-dashed border-burgundy-300 hover:border-burgundy-700 rounded-3xl p-6 sm:p-8 text-center cursor-pointer bg-cream-50 hover:bg-cream-100 transition-all group"
                >
                  <div className="max-w-xs mx-auto space-y-3">
                    <div className="w-12 h-12 rounded-2xl bg-burgundy-100 text-burgundy-800 flex items-center justify-center mx-auto group-hover:scale-105 transition-transform">
                      {isProcessingPhotos ? (
                        <Loader2 className="w-6 h-6 animate-spin text-burgundy-700" />
                      ) : (
                        <ImagePlus className="w-6 h-6 text-burgundy-700" />
                      )}
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-charcoal-900">
                        {isProcessingPhotos ? "Processing & Optimizing..." : "Select from Device Gallery"}
                      </p>
                      <p className="text-xs text-charcoal-500 mt-0.5">
                        Choose high-resolution photos from your phone, laptop, or camera roll.
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={isProcessingPhotos}
                      className="px-4 py-2 bg-burgundy-700 hover:bg-burgundy-800 text-white text-xs font-semibold rounded-full shadow-sm"
                    >
                      Browse Gallery
                    </button>
                  </div>
                </div>
              )}

              {/* Gallery Photos Grid */}
              {photos.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {photos.map((photo, idx) => (
                    <div key={photo.id} className="relative group rounded-3xl overflow-hidden aspect-[3/4] border-2 border-burgundy-200/80 shadow-sm bg-charcoal-900">
                      <Image
                        src={photo.url}
                        alt={`Gallery Photo ${idx + 1}`}
                        fill
                        className="object-cover"
                      />

                      {/* Primary Badge */}
                      {photo.isPrimary && (
                        <span className="absolute top-2 left-2 bg-burgundy-700 text-white text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-md z-10">
                          <Star className="w-3 h-3 fill-white" /> Primary
                        </span>
                      )}

                      {/* Overlay Controls */}
                      <div className="absolute inset-0 bg-charcoal-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-3 z-10">
                        <div className="flex justify-between items-center">
                          {/* Reorder Left */}
                          {idx > 0 ? (
                            <button
                              type="button"
                              onClick={() => handleReorderPhoto(idx, "prev")}
                              className="p-1.5 bg-white/90 hover:bg-white text-charcoal-900 rounded-full text-xs shadow-sm"
                              title="Move left"
                            >
                              <ChevronLeft className="w-3.5 h-3.5" />
                            </button>
                          ) : <div />}

                          {/* Reorder Right */}
                          {idx < photos.length - 1 && (
                            <button
                              type="button"
                              onClick={() => handleReorderPhoto(idx, "next")}
                              className="p-1.5 bg-white/90 hover:bg-white text-charcoal-900 rounded-full text-xs shadow-sm"
                              title="Move right"
                            >
                              <ChevronRight className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>

                        <div className="flex items-center justify-center gap-2">
                          {!photo.isPrimary && (
                            <button
                              type="button"
                              onClick={() => handleSetPrimary(photo.id)}
                              className="px-2.5 py-1.5 bg-white/95 hover:bg-white text-charcoal-900 rounded-full text-[11px] font-semibold flex items-center gap-1 shadow-sm"
                              title="Set as Main Profile Picture"
                            >
                              <Star className="w-3 h-3 text-burgundy-700" />
                              Make Primary
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => handleDeletePhoto(photo.id)}
                            className="p-2 bg-red-600/90 hover:bg-red-600 text-white rounded-full text-xs shadow-sm"
                            title="Delete photo"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}

                  {photos.length < 6 && (
                    <button
                      type="button"
                      onClick={handleOpenGallery}
                      className="border-2 border-dashed border-burgundy-300 hover:border-burgundy-700 rounded-3xl flex flex-col items-center justify-center p-4 text-center aspect-[3/4] bg-cream-50 hover:bg-cream-100 transition-all text-burgundy-700"
                    >
                      <Plus className="w-6 h-6 mb-1" />
                      <span className="text-xs font-semibold">Add More</span>
                      <span className="text-[10px] text-charcoal-500">From Gallery</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          {/* STEP 5: PERSONALITY PROMPTS */}
          {currentStep === 5 && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="space-y-2">
                <span className="text-xs uppercase font-semibold text-burgundy-700 tracking-wider">Step 5</span>
                <h2 className="font-editorial text-3xl font-bold text-charcoal-900">Personality Prompts</h2>
                <p className="text-xs text-charcoal-600">Choose 3 prompts that best articulate your wit, passions, and perspective.</p>
              </div>

              <div className="space-y-4">
                {selectedPrompts.map((p, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-cream-50 border border-burgundy-200 space-y-2">
                    <div className="flex items-center justify-between">
                      <select
                        value={p.promptId}
                        onChange={(e) => {
                          const chosen = MOCK_PROMPTS.find(mp => mp.id === e.target.value);
                          if (chosen) {
                            const updated = [...selectedPrompts];
                            updated[idx].promptId = chosen.id;
                            updated[idx].question = chosen.question;
                            setSelectedPrompts(updated);
                          }
                        }}
                        className="font-editorial text-sm font-bold text-burgundy-900 bg-transparent focus:outline-none"
                      >
                        {MOCK_PROMPTS.map(mp => (
                          <option key={mp.id} value={mp.id}>{mp.question}</option>
                        ))}
                      </select>
                      <span className="text-[11px] font-semibold text-burgundy-700">Prompt #{idx + 1}</span>
                    </div>

                    <textarea
                      rows={2}
                      maxLength={250}
                      value={p.answer}
                      onChange={(e) => {
                        const updated = [...selectedPrompts];
                        updated[idx].answer = e.target.value;
                        setSelectedPrompts(updated);
                      }}
                      placeholder="Write your honest, witty response..."
                      className="w-full p-3 bg-white border border-burgundy-200/80 rounded-xl text-xs focus:ring-1 focus:ring-burgundy-700"
                    />
                    <div className="text-right text-[10px] text-charcoal-400">
                      {p.answer.length}/250 characters
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 6: INTERESTS */}
          {currentStep === 6 && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="space-y-2">
                <span className="text-xs uppercase font-semibold text-burgundy-700 tracking-wider">Step 6</span>
                <h2 className="font-editorial text-3xl font-bold text-charcoal-900">Your Core Passions</h2>
                <p className="text-xs text-charcoal-600">Select at least 3 topics to unlock shared-interest badges.</p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {MOCK_INTERESTS.map((interest) => {
                  const isSelected = selectedInterests.includes(interest.id);
                  return (
                    <button
                      key={interest.id}
                      type="button"
                      onClick={() => {
                        if (isSelected) {
                          setSelectedInterests(selectedInterests.filter(id => id !== interest.id));
                        } else {
                          setSelectedInterests([...selectedInterests, interest.id]);
                        }
                      }}
                      className={`px-4 py-2.5 rounded-full text-xs font-semibold transition-all ${
                        isSelected
                          ? "bg-burgundy-700 text-white shadow-md"
                          : "bg-cream-50 text-charcoal-700 border border-burgundy-200 hover:border-burgundy-400"
                      }`}
                    >
                      {interest.name}
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-charcoal-500">Selected: {selectedInterests.length} passions</p>
            </div>
          )}

          {/* STEP 7: DISCOVERY PREFERENCES */}
          {currentStep === 7 && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="space-y-2">
                <span className="text-xs uppercase font-semibold text-burgundy-700 tracking-wider">Step 7</span>
                <h2 className="font-editorial text-3xl font-bold text-charcoal-900">Discovery Preferences</h2>
                <p className="text-xs text-charcoal-600">Set the criteria for people you wish to meet.</p>
              </div>

              <div className="space-y-5">
                <div>
                  <div className="flex justify-between text-xs font-semibold text-charcoal-700 mb-1">
                    <span>Age Range</span>
                    <span className="text-burgundy-700">{minAge} – {maxAge} years old</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <input
                      type="range"
                      min={18}
                      max={60}
                      value={minAge}
                      onChange={(e) => setMinAge(Number(e.target.value))}
                      className="w-full accent-burgundy-700"
                    />
                    <input
                      type="range"
                      min={18}
                      max={60}
                      value={maxAge}
                      onChange={(e) => setMaxAge(Number(e.target.value))}
                      className="w-full accent-burgundy-700"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold text-charcoal-700 mb-1">
                    <span>Maximum Distance Radius</span>
                    <span className="text-burgundy-700">{maxDistance} km</span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={150}
                    value={maxDistance}
                    onChange={(e) => setMaxDistance(Number(e.target.value))}
                    className="w-full accent-burgundy-700"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 8: PROFILE PREVIEW */}
          {currentStep === 8 && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="space-y-2 text-center">
                <span className="text-xs uppercase font-semibold text-burgundy-700 tracking-wider">Step 8</span>
                <h2 className="font-editorial text-3xl font-bold text-charcoal-900">Profile Preview</h2>
                <p className="text-xs text-charcoal-600">This is how your intentional profile appears to compatible members.</p>
              </div>

              {/* Editorial Card Preview */}
              <div className="bg-white rounded-3xl border border-burgundy-200 overflow-hidden shadow-md max-w-sm mx-auto">
                <div className="relative h-80 w-full">
                  <Image
                    src={photos.find(p => p.isPrimary)?.url || photos[0]?.url || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800"}
                    alt="Preview"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="font-editorial text-2xl font-bold">
                      {firstName}, {calculateAge(dateOfBirth)}
                    </h3>
                    <p className="text-xs text-rose-100">{profession} • {city}</p>
                  </div>
                </div>

                <div className="p-4 space-y-3">
                  <div className="bg-cream-100 p-3 rounded-2xl border border-burgundy-100">
                    <p className="text-[11px] font-semibold text-burgundy-700">Personality Prompt</p>
                    <p className="font-editorial text-xs font-bold text-charcoal-900">{selectedPrompts[0]?.question}</p>
                    <p className="text-xs text-charcoal-700 mt-1">{selectedPrompts[0]?.answer}</p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {selectedInterests.slice(0, 3).map(id => {
                      const item = MOCK_INTERESTS.find(i => i.id === id);
                      return (
                        <span key={id} className="text-[10px] bg-cream-200 px-2 py-0.5 rounded-full text-charcoal-800">
                          {item?.name}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Stepper Navigation Buttons */}
          <div className="pt-6 border-t border-cream-200 flex items-center justify-between">
            {currentStep > 1 ? (
              <button
                type="button"
                onClick={handlePrev}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-burgundy-200 text-xs font-semibold text-charcoal-700 hover:bg-cream-100 transition-all"
              >
                <ArrowLeft className="w-4 h-4" />
                Previous
              </button>
            ) : <div />}

            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-burgundy-700 hover:bg-burgundy-800 text-white text-xs font-semibold shadow-md hover:shadow-lg transition-all"
            >
              {currentStep === totalSteps ? "Publish Profile & Enter" : "Continue"}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
