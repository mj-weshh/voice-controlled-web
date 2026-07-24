"use client";

import { useEffect, useRef } from "react";
import type { VoiceCommand } from "@/lib/fsm/types";
import type { PredictCommand } from "@/lib/inference/types";
import { useMicrophone, type MicStatus } from "./useMicrophone";

/** Predictions below this confidence are treated as noise, not a command (docs/PRD.md KPI: <1% false-positive rate). */
export const DEFAULT_CONFIDENCE_THRESHOLD = 0.75;

interface UseVoiceCommandsOptions {
  /** Waweru's ONNX service (or a test double) — see src/lib/inference/types.ts. */
  predictCommand: PredictCommand;
  /**
   * Receives accepted predictions as the same `VoiceCommand` the
   * keyboard fallback dispatches — typically a `NavProvider`'s
   * `dispatchCommand`. No translation layer exists because both input
   * sources already share the docs/RULES.md §3 `VoiceCommand` vocabulary.
   */
  onCommand: (command: VoiceCommand) => void;
  /**
   * Reports the Processing phase (docs/ARCHITECTURE.md's Listening ->
   * Processing -> Navigation_Updated transition) — typically a
   * `NavProvider`'s `setProcessing`, so the Status HUD can show its
   * Processing state (docs/DESIGN.md 3B) while a chunk is in flight.
   */
  onProcessingChange?: (processing: boolean) => void;
  confidenceThreshold?: number;
}

interface UseVoiceCommandsResult {
  status: MicStatus;
  error: string | null;
  start: () => Promise<void>;
  stop: () => void;
}

/**
 * The Observer Pattern from docs/ARCHITECTURE.md §4A: subscribes to the
 * microphone's spectrogram stream (Phase 2's `useMicrophone`), runs each
 * frame through `predictCommand`, and forwards high-confidence
 * predictions to `onCommand`. Frames are dropped (not queued) while a
 * prediction is in flight, so a slow inference call can't back up the
 * pipeline.
 */
export function useVoiceCommands({
  predictCommand,
  onCommand,
  onProcessingChange,
  confidenceThreshold = DEFAULT_CONFIDENCE_THRESHOLD,
}: UseVoiceCommandsOptions): UseVoiceCommandsResult {
  const { status, error, lastSpectrogram, start, stop } = useMicrophone();
  const isPredicting = useRef(false);

  useEffect(() => {
    if (!lastSpectrogram || isPredicting.current) return;

    isPredicting.current = true;
    onProcessingChange?.(true);
    predictCommand(lastSpectrogram.data)
      .then((prediction) => {
        if (prediction.confidence >= confidenceThreshold) {
          onCommand(prediction.command);
        }
      })
      .finally(() => {
        isPredicting.current = false;
        onProcessingChange?.(false);
      });
  }, [lastSpectrogram, predictCommand, onCommand, onProcessingChange, confidenceThreshold]);

  return { status, error, start, stop };
}
