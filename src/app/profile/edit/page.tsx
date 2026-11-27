"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import ProtectedAppLayout from "@/components/layout/DashboardShell";
import { dbService } from "@/lib/db-client";
import { detectUserLocation } from "@/lib/location";
import { processGalleryFiles } from "@/lib/image-utils";
import { Profile, ProfilePhoto } from "@/types";
import { 
  ArrowLeft, 
  Save, 
  CheckCircle2, 
  Navigation, 
  Loader2, 
  ImagePlus, 
  Trash2, 
  Star, 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  AlertCircle,
  ShieldCheck 
} from "lucide-react";

export default function EditProfilePage() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [profile, setProfile] = useState<Profile>(() => dbService.getCurrentUser());
  const [isLocating, setIsLocating] = useState(false);
  const [isProcessingPhotos, setIsProcessingPhotos] = useState(false);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const cur = dbService.getCurrentUser();
    if (cur) {
      setProfile(cur);
    }
  }, []);

  const handleOpenGallery = () => {
    fileInputRef.current?.click();
  };

  const handleFilesSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsProcessingPhotos(true);
    setPhotoError(null);

    try {
      const currentPhotoCount = profile.photos?.length || 0;
      const { successful, errors } = await processGalleryFiles(files, 6, currentPhotoCount);

      if (errors.length > 0) {
        setPhotoError(errors.join(" "));
      }

      if (successful.length > 0) {
        const newPhotos: ProfilePhoto[] = successful.map((item, idx) => ({
          id: item.id,
          profile_id: profile.id,
          photo_url: item.dataUrl,
          order_index: currentPhotoCount + idx + 1,
          is_primary: currentPhotoCount === 0 && idx === 0,
          moderation_status: "approved"
        }));

        setProfile(prev => ({
          ...prev,
          photos: [...(prev.photos || []), ...newPhotos]
        }));
      }
    } catch (err: any) {
      setPhotoError(err.message || "Failed to load photos from device gallery.");
    } finally {
      setIsProcessingPhotos(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleReorderPhoto = (index: number, direction: "prev" | "next") => {
    const photos = [...(profile.photos || [])];
    const targetIndex = direction === "prev" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= photos.length) return;

    const [moved] = photos.splice(index, 1);
    photos.splice(targetIndex, 0, moved);
    setProfile(prev => ({ ...prev, photos }));
  };

  const handleDeletePhoto = (photoId: string) => {
    const updated = (profile.photos || []).filter(p => p.id !== photoId);
    if (!updated.some(p => p.is_primary) && updated.length > 0) {
      updated[0].is_primary = true;
    }
    setProfile(prev => ({ ...prev, photos: updated }));
  };

  const handleSetPrimary = (photoId: string) => {
    const updated = (profile.photos || []).map(p => ({
      ...p,
      is_primary: p.id === photoId
    }));
    setProfile(prev => ({ ...prev, photos: updated }));
  };

  const handleAutoDetect = async () => {
    setIsLocating(true);
    try {
      const loc = await detectUserLocation();
      setProfile((prev) => ({
        ...prev,
        city: loc.city,
        latitude: loc.latitude,
        longitude: loc.longitude
      }));
      dbService.updateCurrentUserLocation(loc.latitude, loc.longitude, loc.city);
    } catch {
      // User can still input manually
    } finally {
      setIsLocating(false);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    dbService.saveCurrentUser(profile);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <ProtectedAppLayout>
      <div className="max-w-2xl mx-auto px-4 py-8 space-y-6">
        {/* Hidden File Input for Device Gallery */}
        <input
          type="file"
          ref={fileInputRef}
          accept="image/png, image/jpeg, image/jpg, image/webp, image/heic"
          multiple
          onChange={handleFilesSelected}
          className="hidden"
        />

        <div className="flex items-center justify-between">
          <Link
            href="/profile"
            className="flex items-center gap-1.5 text-xs font-semibold text-burgundy-700 hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Profile
          </Link>
          <h1 className="font-editorial text-2xl font-bold text-charcoal-900">
            Edit Profile
          </h1>
        </div>

        {saved && (
          <div className="p-3.5 bg-green-50 border border-green-200 text-green-800 rounded-2xl text-xs font-semibold flex items-center gap-2 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-green-700" />
            Profile and photo gallery updates saved successfully.
          </div>
        )}

        {/* Video Verification Card */}
        <div className="p-4 sm:p-5 bg-white rounded-3xl border border-burgundy-200/80 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${
              profile.is_verified ? "bg-green-100 text-green-700" : "bg-burgundy-100 text-burgundy-700"
            }`}>
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-charcoal-900 flex items-center gap-1.5">
                <span>Video Verification</span>
                {profile.is_verified ? (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-green-100 text-green-800 border border-green-200">
                    Verified Member
                  </span>
                ) : (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-200">
                    Unverified
                  </span>
                )}
              </p>
              <p className="text-[11px] text-charcoal-500 mt-0.5">
                {profile.is_verified 
                  ? "Your profile carries the official Verified tag across Discover and Matches."
                  : "Submit a 5-second selfie video to prove authenticity and earn the Verified tag."}
              </p>
            </div>
          </div>

          <Link
            href="/verify"
            className={`px-4 py-2 rounded-full text-xs font-semibold shadow-sm shrink-0 transition-all text-center ${
              profile.is_verified 
                ? "bg-cream-200 hover:bg-cream-300 text-charcoal-900" 
                : "bg-burgundy-700 hover:bg-burgundy-800 text-white"
            }`}
          >
            {profile.is_verified ? "View Video Studio" : "Verify with Video"}
          </Link>
        </div>

        <form onSubmit={handleSave} className="bg-white p-6 sm:p-8 rounded-4xl border border-burgundy-200 space-y-6 shadow-sm">
          {/* Photo Gallery Manager */}
          <div className="space-y-3 pb-6 border-b border-cream-200">
            <div className="flex items-center justify-between">
              <div>
                <label className="block text-xs font-semibold uppercase text-charcoal-900">
                  Profile Photographs
                </label>
                <p className="text-[11px] text-charcoal-500">
                  Manage your authentic gallery photos. The primary image appears first in Discover.
                </p>
              </div>
              <button
                type="button"
                onClick={handleOpenGallery}
                disabled={isProcessingPhotos || (profile.photos?.length || 0) >= 6}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-burgundy-50 text-burgundy-800 border border-burgundy-200 hover:bg-burgundy-100 transition-colors disabled:opacity-50"
              >
                {isProcessingPhotos ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    <ImagePlus className="w-3.5 h-3.5 text-burgundy-700" />
                    <span>Add from Gallery</span>
                  </>
                )}
              </button>
            </div>

            {photoError && (
              <div className="p-3 bg-amber-50 border border-amber-200 text-amber-900 rounded-xl text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" />
                <span>{photoError}</span>
              </div>
            )}

            {/* Photos Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              {(profile.photos || []).map((photo, idx) => (
                <div key={photo.id} className="relative group rounded-2xl overflow-hidden aspect-[3/4] border-2 border-burgundy-200 shadow-sm bg-charcoal-900">
                  <Image
                    src={photo.photo_url}
                    alt={`Photo ${idx + 1}`}
                    fill
                    className="object-cover"
                  />

                  {photo.is_primary && (
                    <span className="absolute top-2 left-2 bg-burgundy-700 text-white text-[9px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-md z-10">
                      <Star className="w-3 h-3 fill-white" /> Primary
                    </span>
                  )}

                  <div className="absolute inset-0 bg-charcoal-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-2.5 z-10">
                    <div className="flex justify-between items-center">
                      {idx > 0 ? (
                        <button
                          type="button"
                          onClick={() => handleReorderPhoto(idx, "prev")}
                          className="p-1 bg-white/90 hover:bg-white text-charcoal-900 rounded-full text-xs"
                          title="Move left"
                        >
                          <ChevronLeft className="w-3.5 h-3.5" />
                        </button>
                      ) : <div />}

                      {idx < (profile.photos?.length || 0) - 1 && (
                        <button
                          type="button"
                          onClick={() => handleReorderPhoto(idx, "next")}
                          className="p-1 bg-white/90 hover:bg-white text-charcoal-900 rounded-full text-xs"
                          title="Move right"
                        >
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    <div className="flex items-center justify-center gap-1.5">
                      {!photo.is_primary && (
                        <button
                          type="button"
                          onClick={() => handleSetPrimary(photo.id)}
                          className="px-2 py-1 bg-white/95 hover:bg-white text-charcoal-900 rounded-full text-[10px] font-semibold"
                        >
                          Make Primary
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleDeletePhoto(photo.id)}
                        className="p-1.5 bg-red-600 text-white rounded-full hover:bg-red-700 text-xs"
                        title="Delete photo"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {(profile.photos?.length || 0) < 6 && (
                <button
                  type="button"
                  onClick={handleOpenGallery}
                  className="border-2 border-dashed border-burgundy-300 hover:border-burgundy-700 rounded-2xl flex flex-col items-center justify-center p-4 text-center aspect-[3/4] bg-cream-50 hover:bg-cream-100 transition-all text-burgundy-700"
                >
                  <Plus className="w-6 h-6 mb-1" />
                  <span className="text-xs font-semibold">Upload Photo</span>
                  <span className="text-[10px] text-charcoal-500">From Gallery</span>
                </button>
              )}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-charcoal-700 mb-1.5">
              First Name
            </label>
            <input
              type="text"
              value={profile.first_name}
              onChange={(e) => setProfile({ ...profile, first_name: e.target.value })}
              className="w-full px-4 py-3 bg-cream-50 border border-burgundy-200 rounded-2xl text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-charcoal-700 mb-1.5">
              Profession / Occupation
            </label>
            <input
              type="text"
              value={profile.profession}
              onChange={(e) => setProfile({ ...profile, profession: e.target.value })}
              className="w-full px-4 py-3 bg-cream-50 border border-burgundy-200 rounded-2xl text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-charcoal-700 mb-1.5">
              Education / Alma Mater
            </label>
            <input
              type="text"
              value={profile.education}
              onChange={(e) => setProfile({ ...profile, education: e.target.value })}
              className="w-full px-4 py-3 bg-cream-50 border border-burgundy-200 rounded-2xl text-xs"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-semibold uppercase text-charcoal-700">
                Neighborhood & City
              </label>
              <button
                type="button"
                onClick={handleAutoDetect}
                disabled={isLocating}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-burgundy-700 hover:text-burgundy-900 transition-colors disabled:opacity-50"
              >
                {isLocating ? (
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
              value={profile.city}
              onChange={(e) => setProfile({ ...profile, city: e.target.value })}
              className="w-full px-4 py-3 bg-cream-50 border border-burgundy-200 rounded-2xl text-xs"
            />
            {profile.latitude && profile.longitude && (
              <p className="text-[10px] text-charcoal-500 mt-1">
                Coordinates linked for 30 km radius matching
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-charcoal-700 mb-1.5">
              Bio / Short Summary
            </label>
            <textarea
              rows={3}
              value={profile.bio}
              onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
              className="w-full px-4 py-3 bg-cream-50 border border-burgundy-200 rounded-2xl text-xs"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-burgundy-700 hover:bg-burgundy-800 text-white rounded-2xl text-xs font-semibold shadow-md flex items-center justify-center gap-2 transition-colors"
          >
            <Save className="w-4 h-4" />
            Save Profile & Photos
          </button>
        </form>
      </div>
    </ProtectedAppLayout>
  );
}
