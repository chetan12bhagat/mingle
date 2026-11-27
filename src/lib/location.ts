/**
 * Mingle Geolocation & Auto-Detection Service
 * Handles browser GPS positioning, permission status, and reverse geocoding
 * with built-in offline/fallback nearest-city resolution.
 */

import { calculateDistance } from "./utils";

export interface DetectedLocation {
  latitude: number;
  longitude: number;
  city: string;
  accuracy?: number;
  isApproximate?: boolean;
}

// Resilient fallback hub coordinates for India and major global metropolitan areas
const KNOWN_CITIES = [
  { name: "Bandra West, Mumbai", lat: 19.0596, lon: 72.8295 },
  { name: "Colaba, Mumbai", lat: 18.9067, lon: 72.8147 },
  { name: "Andheri, Mumbai", lat: 19.1197, lon: 72.8468 },
  { name: "Thane West, Maharashtra", lat: 19.2183, lon: 72.9781 },
  { name: "Vashi, Navi Mumbai", lat: 19.0771, lon: 72.9986 },
  { name: "Koregaon Park, Pune", lat: 18.5362, lon: 73.8940 },
  { name: "Indiranagar, Bengaluru", lat: 12.9784, lon: 77.6408 },
  { name: "Koramangala, Bengaluru", lat: 12.9352, lon: 77.6245 },
  { name: "HSR Layout, Bengaluru", lat: 12.9121, lon: 77.6446 },
  { name: "Connaught Place, New Delhi", lat: 28.6315, lon: 77.2167 },
  { name: "Vasant Vihar, New Delhi", lat: 28.5603, lon: 77.1624 },
  { name: "Cyber City, Gurugram", lat: 28.4950, lon: 77.0895 },
  { name: "Sector 62, Noida", lat: 28.6270, lon: 77.3620 },
  { name: "Jubilee Hills, Hyderabad", lat: 17.4319, lon: 78.4073 },
  { name: "Adyar, Chennai", lat: 13.0012, lon: 80.2565 },
  { name: "Park Street, Kolkata", lat: 22.5510, lon: 88.3526 },
  { name: "Navrangpura, Ahmedabad", lat: 23.0365, lon: 72.5611 },
  { name: "C-Scheme, Jaipur", lat: 26.9114, lon: 75.8022 },
  { name: "Sector 17, Chandigarh", lat: 30.7398, lon: 76.7827 },
  { name: "Kochi, Kerala", lat: 9.9312, lon: 76.2673 },
  { name: "Banjara Hills, Hyderabad", lat: 17.4156, lon: 78.4350 },
  { name: "Central London, UK", lat: 51.5074, lon: -0.1278 },
  { name: "Manhattan, New York", lat: 40.7128, lon: -74.0060 },
  { name: "San Francisco, CA", lat: 37.7749, lon: -122.4194 }
];

/**
 * Finds the closest known metropolitan hub if external geocoding is unavailable
 */
export function getClosestCity(lat: number, lon: number): string {
  let closest = KNOWN_CITIES[0];
  let minDistance = calculateDistance(lat, lon, closest.lat, closest.lon);

  for (const city of KNOWN_CITIES) {
    const dist = calculateDistance(lat, lon, city.lat, city.lon);
    if (dist < minDistance) {
      minDistance = dist;
      closest = city;
    }
  }

  if (minDistance <= 40) {
    return closest.name;
  }
  return `Area near ${closest.name.split(",")[1]?.trim() || closest.name}`;
}

/**
 * Attempt reverse geocoding via OpenStreetMap Nominatim with strict timeout
 */
async function reverseGeocode(lat: number, lon: number): Promise<string | null> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2500);

    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}&zoom=14`,
      {
        signal: controller.signal,
        headers: {
          "Accept": "application/json"
        }
      }
    );
    clearTimeout(timeoutId);

    if (!res.ok) return null;
    const data = await res.json();
    const addr = data.address;
    if (!addr) return null;

    const neighborhood = addr.neighbourhood || addr.suburb || addr.quarter || addr.city_district;
    const city = addr.city || addr.town || addr.municipality || addr.county || addr.state;

    if (neighborhood && city) {
      return `${neighborhood}, ${city}`;
    }
    return city || neighborhood || data.name || null;
  } catch {
    return null;
  }
}

/**
 * Requests the browser's current position and determines human-readable location
 */
export function detectUserLocation(): Promise<DetectedLocation> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined" || !navigator.geolocation) {
      reject(new Error("Geolocation is not supported by your browser."));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude, accuracy } = pos.coords;

        // Try reverse geocoding, fallback to nearest known hub
        let cityName = await reverseGeocode(latitude, longitude);
        if (!cityName) {
          cityName = getClosestCity(latitude, longitude);
        }

        resolve({
          latitude,
          longitude,
          city: cityName,
          accuracy,
          isApproximate: false
        });
      },
      (err) => {
        let message = "Unable to retrieve your location.";
        switch (err.code) {
          case err.PERMISSION_DENIED:
            message = "Location permission denied. Please allow location access in your browser settings to auto-detect nearby matches.";
            break;
          case err.POSITION_UNAVAILABLE:
            message = "Location information is currently unavailable from your device.";
            break;
          case err.TIMEOUT:
            message = "The request to detect your location timed out.";
            break;
        }
        reject(new Error(message));
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000
      }
    );
  });
}
