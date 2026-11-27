"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import ProtectedAppLayout from "@/components/layout/DashboardShell";
import { dbService } from "@/lib/db-client";
import { 
  startCameraStream, 
  stopCameraStream, 
  blobToDataUrl, 
  getRandomLivenessPrompt, 
  LivenessPrompt,
  validateUploadedVideo 
} from "@/lib/video-recorder";
import confetti from "canvas-confetti";
import { 
  ShieldCheck, 
  Camera, 
  Video, 
  RefreshCw, 
  CheckCircle2, 
  AlertCircle, 
  ArrowLeft, 
  Sparkles, 
  Upload, 
  Play, 
  Square,
  Lock,
  ArrowRight
} from "lucide-react";

type VerificationStep = "intro" | "camera" | "preview" | "complete";

export default function VideoVerificationPage() {
  const router = useRouter();
  const videoPreviewRef = useRef<HTMLVideoElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);
  const fallbackInputRef = useRef<HTMLInputElement>(null);

  const [step, setStep] = useState<VerificationStep>("intro");
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [prompt, setPrompt] = useState<LivenessPrompt>(() => getRandomLivenessPrompt());
  const [countdown, setCountdown] = useState<number | null>(null);
  const [recordSecondsRemaining, setRecordSecondsRemaining] = useState(5);
  const [isRecording, setIsRecording] = useState(false);
  const [recordedVideoUrl, setRecordedVideoUrl] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Clean up camera stream on unmount
  useEffect(() => {
    return () => {
      stopCameraStream(stream);
    };
  }, [stream]);

  // Connect live stream to video element when entering camera mode
  useEffect(() => {
    if (step === "camera" && stream && videoPreviewRef.current) {
      videoPreviewRef.current.srcObject = stream;
      videoPreviewRef.current.play().catch(() => {});
    }
  }, [step, stream]);

  // Initiate camera access
  const handleStartVerification = async () => {
    setErrorMessage(null);
    try {
      const activeStream = await startCameraStream();
      setStream(activeStream);
      setPrompt(getRandomLivenessPrompt());
      setStep("camera");
    } catch (err: any) {
      setErrorMessage(err.message || "Could not access front camera.");
    }
  };

  // Begin recording process with 3-second ready countdown
  const handleStartRecording = () => {
    setCountdown(3);
    const countInterval = setInterval(() => {
      setCountdown((prev) => {
        if (prev === null || prev <= 1) {
          clearInterval(countInterval);
          startMediaRecorder();
          return null;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const startMediaRecorder = () => {
    if (!stream) return;

    recordedChunksRef.current = [];
    try {
      const recorder = new MediaRecorder(stream, { mimeType: "video/webm" });
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          recordedChunksRef.current.push(event.data);
        }
      };

      recorder.onstop = async () => {
        const fullBlob = new Blob(recordedChunksRef.current, { type: "video/webm" });
        const dataUrl = await blobToDataUrl(fullBlob);
        setRecordedVideoUrl(dataUrl);
        stopCameraStream(stream);
        setStream(null);
        setStep("preview");
      };

      recorder.start();
      setIsRecording(true);
      setRecordSecondsRemaining(prompt.durationSeconds);

      // Countdown recording timer
      const recordTimer = setInterval(() => {
        setRecordSecondsRemaining((prev) => {
          if (prev <= 1) {
            clearInterval(recordTimer);
            if (recorder.state === "recording") {
              recorder.stop();
            }
            setIsRecording(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } catch {
      setErrorMessage("Video recording failed. Please try the fallback upload option.");
    }
  };

  // Handle fallback file upload
  const handleFallbackUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validation = validateUploadedVideo(file);
    if (!validation.valid) {
      setErrorMessage(validation.error || "Invalid video file.");
      return;
    }

    try {
      const dataUrl = await blobToDataUrl(file);
      setRecordedVideoUrl(dataUrl);
      setStep("preview");
    } catch {
      setErrorMessage("Failed to read video file.");
    }
  };

  // Retake video
  const handleRetake = async () => {
    setRecordedVideoUrl(null);
    setErrorMessage(null);
    handleStartVerification();
  };

  // Submit verified video
  const handleSubmitVerification = () => {
    if (!recordedVideoUrl) return;

    setIsSubmitting(true);
    setTimeout(() => {
      dbService.submitVideoVerification(recordedVideoUrl, prompt.instruction);
      setIsSubmitting(false);
      setStep("complete");
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 }
      });
    }, 1200);
  };

  const currentUser = dbService.getCurrentUser();

  return (
    <ProtectedAppLayout>
      <div className="max-w-2xl mx-auto px-4 py-8 space-y-6">
        {/* Navigation Header */}
        <div className="flex items-center justify-between pb-4 border-b border-cream-200">
          <Link
            href="/profile"
            className="flex items-center gap-1.5 text-xs font-semibold text-burgundy-700 hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Profile
          </Link>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-burgundy-50 text-burgundy-800 border border-burgundy-200">
            <ShieldCheck className="w-4 h-4 text-burgundy-700" />
            Profile Trust & Safety
          </span>
        </div>

        {errorMessage && (
          <div className="p-4 bg-amber-50 border border-amber-200 text-amber-900 rounded-3xl text-xs flex items-center justify-between gap-3 animate-in fade-in">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" />
              <span>{errorMessage}</span>
            </div>
            <button
              onClick={() => fallbackInputRef.current?.click()}
              className="px-3 py-1 bg-amber-200/80 hover:bg-amber-300 rounded-full text-[11px] font-bold text-amber-900 shrink-0"
            >
              Upload Video
            </button>
          </div>
        )}

        {/* Hidden Fallback Input */}
        <input
          type="file"
          ref={fallbackInputRef}
          accept="video/mp4, video/webm, video/quicktime"
          onChange={handleFallbackUpload}
          className="hidden"
        />

        {/* STAGE 1: INTRO */}
        {step === "intro" && (
          <div className="bg-white rounded-4xl border border-burgundy-200/70 p-6 sm:p-10 shadow-sm text-center space-y-8 animate-in fade-in duration-300">
            <div className="w-20 h-20 bg-burgundy-50 border-2 border-burgundy-200 text-burgundy-700 rounded-3xl flex items-center justify-center mx-auto shadow-sm">
              <Video className="w-10 h-10" />
            </div>

            <div className="space-y-2 max-w-md mx-auto">
              <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-charcoal-900">
                Video Verification
              </h1>
              <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed">
                Earn the verified badge on your profile. A brief 5-second selfie video proves you match your photographs and protects our community from catfishing and bot accounts.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left max-w-lg mx-auto">
              <div className="p-4 bg-cream-50 rounded-2xl border border-burgundy-100 space-y-1">
                <span className="text-[11px] font-bold text-burgundy-700 uppercase">1. Live Prompt</span>
                <p className="text-xs text-charcoal-700">Follow a randomized 5-second head movement or code challenge.</p>
              </div>

              <div className="p-4 bg-cream-50 rounded-2xl border border-burgundy-100 space-y-1">
                <span className="text-[11px] font-bold text-burgundy-700 uppercase">2. Instant Review</span>
                <p className="text-xs text-charcoal-700">Preview your recording before submission with retake options.</p>
              </div>

              <div className="p-4 bg-cream-50 rounded-2xl border border-burgundy-100 space-y-1">
                <span className="text-[11px] font-bold text-burgundy-700 uppercase">3. Verified Badge</span>
                <p className="text-xs text-charcoal-700">Your profile is upgraded with the Verified Shield across Discover.</p>
              </div>
            </div>

            <div className="pt-2 space-y-3">
              <button
                onClick={handleStartVerification}
                className="w-full sm:w-auto px-8 py-3.5 bg-burgundy-700 hover:bg-burgundy-800 text-white font-semibold rounded-full text-xs shadow-md hover:shadow-lg transition-all inline-flex items-center justify-center gap-2"
              >
                <Camera className="w-4 h-4" />
                <span>Start Video Verification</span>
              </button>

              <div>
                <button
                  type="button"
                  onClick={() => fallbackInputRef.current?.click()}
                  className="text-xs font-semibold text-charcoal-500 hover:text-burgundy-700 transition-colors"
                >
                  Or upload a pre-recorded selfie video from device
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STAGE 2: CAMERA STREAM & RECORDING */}
        {step === "camera" && (
          <div className="bg-white rounded-4xl border border-burgundy-200/70 p-6 sm:p-8 shadow-sm space-y-6 text-center animate-in fade-in duration-300">
            {/* Liveness Challenge Banner */}
            <div className="p-4 bg-burgundy-50 border border-burgundy-200 rounded-3xl space-y-1">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-burgundy-800 uppercase tracking-wide">
                <Sparkles className="w-3.5 h-3.5 text-burgundy-700" />
                Your Live Liveness Challenge
              </span>
              <p className="font-editorial text-base sm:text-lg font-bold text-charcoal-900">
                "{prompt.instruction}"
              </p>
            </div>

            {/* Video Viewport */}
            <div className="relative w-72 h-96 sm:w-80 sm:h-[420px] mx-auto rounded-4xl overflow-hidden border-4 border-burgundy-200/80 shadow-2xl bg-charcoal-950">
              <video
                ref={videoPreviewRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover -scale-x-100"
              />

              {/* Ready Countdown Overlay */}
              {countdown !== null && (
                <div className="absolute inset-0 bg-charcoal-950/70 backdrop-blur-sm flex items-center justify-center z-20">
                  <span className="font-editorial text-7xl font-bold text-white animate-ping">
                    {countdown}
                  </span>
                </div>
              )}

              {/* Recording Status Header */}
              {isRecording && (
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-20">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-600/90 text-white text-xs font-bold animate-pulse">
                    <span className="w-2.5 h-2.5 rounded-full bg-white animate-ping" />
                    Recording Live
                  </span>

                  <span className="px-3 py-1 rounded-full bg-charcoal-900/80 text-white text-xs font-mono font-bold">
                    00:0{recordSecondsRemaining}
                  </span>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              {!isRecording ? (
                <button
                  onClick={handleStartRecording}
                  disabled={countdown !== null}
                  className="px-8 py-3.5 bg-burgundy-700 hover:bg-burgundy-800 text-white rounded-full text-xs font-semibold shadow-md flex items-center gap-2 transition-all disabled:opacity-50"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>Start 5-Second Recording</span>
                </button>
              ) : (
                <button
                  disabled
                  className="px-8 py-3.5 bg-red-600 text-white rounded-full text-xs font-semibold shadow-md flex items-center gap-2 animate-pulse"
                >
                  <Square className="w-4 h-4 fill-white" />
                  <span>Recording in progress ({recordSecondsRemaining}s)</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  stopCameraStream(stream);
                  setStep("intro");
                }}
                className="px-6 py-3 border border-cream-300 text-charcoal-600 hover:bg-cream-100 rounded-full text-xs font-semibold"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* STAGE 3: PREVIEW & CONFIRM */}
        {step === "preview" && recordedVideoUrl && (
          <div className="bg-white rounded-4xl border border-burgundy-200/70 p-6 sm:p-8 shadow-sm space-y-6 text-center animate-in fade-in duration-300">
            <div>
              <h2 className="font-editorial text-2xl font-bold text-charcoal-900">
                Review Your Verification Video
              </h2>
              <p className="text-xs text-charcoal-600 mt-1">
                Ensure your face is clearly visible and that you followed the liveness prompt.
              </p>
            </div>

            {/* Recorded Video Playback */}
            <div className="relative w-72 h-96 sm:w-80 sm:h-[420px] mx-auto rounded-4xl overflow-hidden border-4 border-burgundy-200/80 shadow-2xl bg-charcoal-950">
              <video
                src={recordedVideoUrl}
                controls
                autoPlay
                loop
                playsInline
                className="w-full h-full object-cover"
              />
            </div>

            {/* Confirmation Controls */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={handleRetake}
                disabled={isSubmitting}
                className="w-full sm:w-auto px-6 py-3 border border-burgundy-200 hover:bg-cream-100 text-charcoal-800 rounded-full text-xs font-semibold flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Retake Video</span>
              </button>

              <button
                onClick={handleSubmitVerification}
                disabled={isSubmitting}
                className="w-full sm:w-auto px-8 py-3.5 bg-burgundy-700 hover:bg-burgundy-800 text-white rounded-full text-xs font-semibold shadow-md flex items-center justify-center gap-2 transition-all disabled:opacity-50"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{isSubmitting ? "Submitting..." : "Submit & Get Verified"}</span>
              </button>
            </div>
          </div>
        )}

        {/* STAGE 4: CELEBRATION & VERIFIED STATUS */}
        {step === "complete" && (
          <div className="bg-white rounded-4xl border border-burgundy-200/70 p-8 sm:p-12 shadow-sm text-center space-y-6 animate-in zoom-in-95 duration-300">
            <div className="w-24 h-24 bg-gradient-to-tr from-burgundy-800 to-rose-soft text-white rounded-full flex items-center justify-center mx-auto shadow-xl ring-8 ring-burgundy-50">
              <ShieldCheck className="w-14 h-14" />
            </div>

            <div className="space-y-2">
              <span className="text-xs uppercase font-bold text-burgundy-700 tracking-wider">
                Identity Confirmed
              </span>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-charcoal-900">
                You Are Video Verified!
              </h2>
              <p className="text-xs sm:text-sm text-charcoal-600 max-w-md mx-auto leading-relaxed">
                Congratulations {currentUser.first_name || "Member"}. The official <span className="font-semibold text-burgundy-800">Verified Profile</span> badge is now active on your public card.
              </p>
            </div>

            {/* Profile Tag Preview Card */}
            <div className="p-4 bg-cream-50 rounded-3xl border border-burgundy-200 max-w-sm mx-auto flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-burgundy-100 flex items-center justify-center font-bold text-burgundy-800 text-sm">
                  {currentUser.first_name ? currentUser.first_name[0].toUpperCase() : "M"}
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-charcoal-900 flex items-center gap-1.5">
                    {currentUser.first_name || "Your Name"}
                    <ShieldCheck className="w-3.5 h-3.5 text-burgundy-700" />
                  </p>
                  <p className="text-[10px] text-charcoal-500">Video Verified Member</p>
                </div>
              </div>

              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-green-100 text-green-800 border border-green-200">
                Active
              </span>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/profile"
                className="w-full sm:w-auto px-7 py-3 bg-burgundy-700 hover:bg-burgundy-800 text-white rounded-full text-xs font-semibold shadow-md transition-all"
              >
                View My Profile
              </Link>
              <Link
                href="/discover"
                className="w-full sm:w-auto px-7 py-3 bg-cream-200 hover:bg-cream-300 text-charcoal-900 rounded-full text-xs font-semibold transition-all inline-flex items-center justify-center gap-1.5"
              >
                <span>Discover Matches</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </ProtectedAppLayout>
  );
}
