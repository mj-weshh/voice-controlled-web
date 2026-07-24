import type { VoiceCommand } from "@/lib/fsm/types";
import type { PredictCommand } from "./types";

const CYCLE: VoiceCommand[] = ["up", "down", "left", "right", "go", "stop"];

/**
 * Deterministic stand-in for Waweru's ONNX `predictCommand` (Phase 3),
 * which doesn't exist in this repo yet. Cycles through every command at
 * high confidence so the audio → inference → FSM wiring in
 * `useVoiceCommands` is demonstrably correct ahead of the real model
 * landing. Used only by `/voice-integration-debug` — never reference
 * this from product code.
 */
export function createMockPredictCommand(): PredictCommand {
  let index = 0;
  return async () => {
    const command = CYCLE[index % CYCLE.length];
    index++;
    // Artificial latency so the HUD's Processing state (docs/DESIGN.md 3B)
    // is visible for debugging. Real ONNX inference targets <50ms
    // (docs/PRD.md KPI) — this mock is not a latency reference.
    await new Promise((resolve) => setTimeout(resolve, 220));
    return { command, confidence: 0.9 };
  };
}
