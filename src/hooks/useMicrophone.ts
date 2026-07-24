"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AudioCaptureEngine,
  MicUnsupportedError,
  type SpectrogramEvent,
} from "@/lib/audio/audio-capture-engine";

export type MicStatus =
  | "idle"
  | "requesting"
  | "listening"
  | "denied"
  | "unsupported"
  | "error";

interface UseMicrophoneResult {
  status: MicStatus;
  error: string | null;
  lastSpectrogram: SpectrogramEvent | null;
  spectrogramCount: number;
  start: () => Promise<void>;
  stop: () => void;
}

/**
 * React bridge to `AudioCaptureEngine` (docs/RULES.md §1: components
 * render UI, they don't own the audio-graph lifecycle). Requests
 * microphone access gracefully — permission denial or an unsupported
 * browser surface as `status`, never an unhandled exception.
 */
export function useMicrophone(): UseMicrophoneResult {
  const [status, setStatus] = useState<MicStatus>("idle");
  const [error, setError] = useState<string | null>(null);
  const [lastSpectrogram, setLastSpectrogram] = useState<SpectrogramEvent | null>(null);
  const [spectrogramCount, setSpectrogramCount] = useState(0);
  const engineRef = useRef<AudioCaptureEngine | null>(null);

  useEffect(() => {
    return () => engineRef.current?.stop();
  }, []);

  const start = useCallback(async () => {
    setStatus("requesting");
    setError(null);

    const engine = new AudioCaptureEngine();
    engineRef.current = engine;
    engine.onSpectrogram((event) => {
      setLastSpectrogram(event);
      setSpectrogramCount((count) => count + 1);
    });

    try {
      await engine.start();
      setStatus("listening");
    } catch (err) {
      if (err instanceof MicUnsupportedError) {
        setStatus("unsupported");
      } else if (err instanceof DOMException && err.name === "NotAllowedError") {
        setStatus("denied");
      } else {
        setStatus("error");
      }
      setError(err instanceof Error ? err.message : String(err));
    }
  }, []);

  const stop = useCallback(() => {
    engineRef.current?.stop();
    engineRef.current = null;
    setStatus("idle");
  }, []);

  return { status, error, lastSpectrogram, spectrogramCount, start, stop };
}
