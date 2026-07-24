import type { VoiceCommand } from "@/lib/fsm/types";

export interface PredictionResult {
  command: VoiceCommand;
  confidence: number;
}

/**
 * Contract for Waweru's ONNX inference service (docs/PROJECT_PLAN.md
 * Phase 3, "Inference Service: Write the TypeScript wrapper
 * (`predictCommand`)"). That implementation doesn't exist in this repo
 * yet — `useVoiceCommands` (src/hooks/useVoiceCommands.ts) only depends
 * on this shape, never on ONNX Runtime Web directly, so the audio
 * pipeline and inference stay independently swappable
 * (docs/RULES.md §3, Dependency Inversion). See
 * `src/lib/inference/mock-predict-command.ts` for the stand-in used to
 * verify the wiring ahead of the real model landing.
 */
export type PredictCommand = (spectrogram: Float32Array) => Promise<PredictionResult>;
