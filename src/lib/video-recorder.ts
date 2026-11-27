/**
 * Video Verification & Liveness Challenge Utility
 * Manages camera stream access, HTML5 MediaRecorder lifecycle,
 * video blob encoding, and randomized anti-spoofing challenge prompts.
 */

export interface LivenessPrompt {
  id: string;
  instruction: string;
  actionCode: string;
  durationSeconds: number;
}

export const LIVENESS_PROMPTS: LivenessPrompt[] = [
  {
    id: "prompt_left_smile",
    instruction: "Turn your head gently to the left, then look into the lens and smile.",
    actionCode: "LEFT_SMILE",
    durationSeconds: 5
  },
  {
    id: "prompt_code_recite",
    instruction: "Look into the lens and say clearly: 4 - 8 - 2",
    actionCode: "CODE_482",
    durationSeconds: 5
  },
  {
    id: "prompt_right_nod",
    instruction: "Turn your head slowly to the right, then nod twice at the camera.",
    actionCode: "RIGHT_NOD",
    durationSeconds: 5
  },
  {
    id: "prompt_peace_hello",
    instruction: "Hold up a peace sign ✌️ and say 'Hello Mingle'.",
    actionCode: "PEACE_HELLO",
    durationSeconds: 5
  },
  {
    id: "prompt_blink_smile",
    instruction: "Blink twice, then give a warm, natural smile.",
    actionCode: "BLINK_SMILE",
    durationSeconds: 5
  }
];

export function getRandomLivenessPrompt(): LivenessPrompt {
  const index = Math.floor(Math.random() * LIVENESS_PROMPTS.length);
  return LIVENESS_PROMPTS[index];
}

/**
 * Checks if browser supports camera access and MediaRecorder
 */
export function isCameraSupported(): boolean {
  return (
    typeof window !== "undefined" &&
    navigator?.mediaDevices !== undefined &&
    typeof navigator.mediaDevices.getUserMedia === "function" &&
    typeof window.MediaRecorder === "function"
  );
}

/**
 * Requests the front-facing camera video & audio stream
 */
export async function startCameraStream(): Promise<MediaStream> {
  if (!isCameraSupported()) {
    throw new Error("Camera streaming is not supported by your current browser. You can upload a selfie video instead.");
  }

  try {
    return await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: "user",
        width: { ideal: 720 },
        height: { ideal: 960 }
      },
      audio: true
    });
  } catch (err: any) {
    if (err.name === "NotAllowedError" || err.name === "PermissionDeniedError") {
      throw new Error("Camera access was denied. Please allow camera permissions in your browser or upload a video.");
    }
    if (err.name === "NotFoundError" || err.name === "DevicesNotFoundError") {
      throw new Error("No front-facing camera found on this device.");
    }
    throw new Error(err.message || "Failed to initialize camera stream.");
  }
}

/**
 * Safely stops all tracks in a media stream
 */
export function stopCameraStream(stream: MediaStream | null): void {
  if (!stream) return;
  stream.getTracks().forEach((track) => track.stop());
}

/**
 * Converts a Video Blob into a Base64 Data URL for persistent local storage
 */
export function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      resolve(reader.result as string);
    };
    reader.onerror = () => {
      reject(new Error("Failed to encode video recording."));
    };
    reader.readAsDataURL(blob);
  });
}

/**
 * Validates uploaded video file size and format
 */
export function validateUploadedVideo(file: File): { valid: boolean; error?: string } {
  if (!file.type.startsWith("video/")) {
    return { valid: false, error: `${file.name} is not a valid video file.` };
  }
  const MAX_SIZE_BYTES = 50 * 1024 * 1024; // 50MB
  if (file.size > MAX_SIZE_BYTES) {
    return { valid: false, error: "Verification video must be under 50MB in size." };
  }
  return { valid: true };
}
