"use client";

import { useState, useEffect } from "react";
import ProtectedAppLayout from "@/components/layout/DashboardShell";
import { dbService } from "@/lib/db-client";
import { detectUserLocation, DetectedLocation } from "@/lib/location";
import { 
  SlidersHorizontal, 
  Save, 
  CheckCircle2, 
  MapPin, 
  Navigation, 
  Loader2, 
  AlertCircle 
} from "lucide-react";

export default function PreferencesPage() {
  const [minAge, setMinAge] = useState(23);
  const [maxAge, setMaxAge] = useState(32);
  const [maxDistance, setMaxDistance] = useState(30);
  const [intent, setIntent] = useState("long_term");
  const [currentCity, setCurrentCity] = useState("Mumbai, Bandra West");
  const [userLocation, setUserLocation] = useState<DetectedLocation | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const [locationMessage, setLocationMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const user = dbService.getCurrentUser();
    if (user.city) setCurrentCity(user.city);
    if (user.latitude && user.longitude) {
      setUserLocation({
        latitude: user.latitude,
        longitude: user.longitude,
        city: user.city || "Mumbai, Bandra West"
      });
    }
  }, []);

  const handleAutoDetect = async () => {
    setIsLocating(true);
    setLocationMessage(null);
    try {
      const loc = await detectUserLocation();
      dbService.updateCurrentUserLocation(loc.latitude, loc.longitude, loc.city);
      setUserLocation(loc);
      setCurrentCity(loc.city);
      setLocationMessage({
        type: "success",
        text: `Successfully detected location: ${loc.city}. Discovery center updated.`
      });
    } catch (err: any) {
      setLocationMessage({
        type: "error",
        text: err.message || "Unable to retrieve location. Please check browser permissions."
      });
    } finally {
      setIsLocating(false);
      setTimeout(() => setLocationMessage(null), 5000);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (userLocation) {
      dbService.updateCurrentUserLocation(userLocation.latitude, userLocation.longitude, currentCity);
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <ProtectedAppLayout>
      <div className="max-w-2xl mx-auto px-4 py-8 space-y-6">
        <div>
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-charcoal-900">
            Discovery Preferences
          </h1>
          <p className="text-xs text-charcoal-600 mt-1">
            Configure the parameters for compatible profiles in your recommendation feed.
          </p>
        </div>

        {saved && (
          <div className="p-3 bg-green-50 border border-green-200 text-green-800 rounded-2xl text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            Preferences updated. Your Discover feed will refresh accordingly.
          </div>
        )}

        <form onSubmit={handleSave} className="bg-white p-6 sm:p-8 rounded-4xl border border-burgundy-200 space-y-6 shadow-sm">
          <div>
            <div className="flex justify-between text-xs font-semibold text-charcoal-800 mb-1.5">
              <span>Age Range</span>
              <span className="text-burgundy-700">{minAge} – {maxAge} years old</span>
            </div>
            <div className="flex gap-4">
              <input
                type="range"
                min={18}
                max={55}
                value={minAge}
                onChange={(e) => setMinAge(Number(e.target.value))}
                className="w-full accent-burgundy-700"
              />
              <input
                type="range"
                min={18}
                max={55}
                value={maxAge}
                onChange={(e) => setMaxAge(Number(e.target.value))}
                className="w-full accent-burgundy-700"
              />
            </div>
          </div>

          {/* Location & GPS Auto-Detection */}
          <div className="p-4 sm:p-5 bg-cream-50 rounded-3xl border border-burgundy-200/80 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="flex items-center gap-1.5 text-xs font-bold text-charcoal-900">
                  <MapPin className="w-4 h-4 text-burgundy-700" />
                  Primary Dating Location
                </span>
                <p className="text-[11px] text-charcoal-600 mt-0.5">
                  Your 30 km discovery perimeter is centered around this neighborhood.
                </p>
              </div>

              <button
                type="button"
                onClick={handleAutoDetect}
                disabled={isLocating}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white hover:bg-cream-100 text-burgundy-800 border border-burgundy-300 rounded-full text-xs font-semibold shadow-sm transition-all disabled:opacity-50 self-start sm:self-auto"
              >
                {isLocating ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-burgundy-700" />
                    <span>Locating...</span>
                  </>
                ) : (
                  <>
                    <Navigation className="w-3.5 h-3.5 text-burgundy-700" />
                    <span>Auto-Detect Current Location</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <input
                type="text"
                value={currentCity}
                onChange={(e) => setCurrentCity(e.target.value)}
                placeholder="e.g. Bandra West, Mumbai"
                className="w-full px-3.5 py-2.5 bg-white border border-burgundy-200 rounded-xl text-xs text-charcoal-800"
              />
            </div>

            {locationMessage && (
              <div className={`p-2.5 rounded-xl text-xs flex items-center gap-2 ${
                locationMessage.type === "success" 
                  ? "bg-green-100/70 text-green-900 border border-green-200" 
                  : "bg-amber-100/70 text-amber-900 border border-amber-200"
              }`}>
                {locationMessage.type === "success" ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-green-700 shrink-0" />
                ) : (
                  <AlertCircle className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                )}
                <span>{locationMessage.text}</span>
              </div>
            )}
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold text-charcoal-800 mb-1.5">
              <span>Maximum Match Distance Radius</span>
              <span className="font-bold text-burgundy-700 bg-burgundy-50 px-2.5 py-0.5 rounded-full border border-burgundy-200">
                {maxDistance} km radius
              </span>
            </div>
            <input
              type="range"
              min={5}
              max={100}
              step={5}
              value={maxDistance}
              onChange={(e) => setMaxDistance(Number(e.target.value))}
              className="w-full accent-burgundy-700"
            />
            <div className="flex justify-between text-[10px] text-charcoal-400 mt-1">
              <span>5 km (Local)</span>
              <span className="font-bold text-burgundy-800">30 km (Standard)</span>
              <span>100 km (Regional)</span>
            </div>
            <p className="text-[11px] text-charcoal-500 mt-1.5">
              Optimal 30 km radius ensures matches are close enough for genuine real-world dates.
            </p>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-charcoal-700 mb-1.5">
              Relationship Goal
            </label>
            <select
              value={intent}
              onChange={(e) => setIntent(e.target.value)}
              className="w-full p-3 bg-cream-50 border border-burgundy-200 rounded-2xl text-xs"
            >
              <option value="long_term">Long-Term Relationship</option>
              <option value="life_partner">Life Partner / Marriage</option>
              <option value="dating">Dating with Intent</option>
              <option value="friendship">Meaningful Friendship</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-burgundy-700 hover:bg-burgundy-800 text-white rounded-2xl text-xs font-semibold shadow-md flex items-center justify-center gap-2"
          >
            <Save className="w-4 h-4" />
            Save Preferences
          </button>
        </form>
      </div>
    </ProtectedAppLayout>
  );
}
