/**
 * VoiceCommand is the abstraction boundary described in docs/RULES.md §3
 * (Dependency Inversion): the navigation FSM only ever consumes these
 * values. Neither the microphone/ONNX pipeline (Phase 3) nor the keyboard
 * fallback (this phase) talk to the FSM any other way, so either source
 * can drive navigation identically.
 */
export type VoiceCommand = "up" | "down" | "left" | "right" | "go" | "stop";

export interface NavState {
  focusedRow: number;
  focusedCol: number;
  /** Mirrors the ARCHITECTURE.md FSM's Listening/Paused states. */
  listening: boolean;
  /**
   * True while a captured audio chunk is being run through
   * `predictCommand` (docs/ARCHITECTURE.md's Listening -> Processing ->
   * Navigation_Updated transition). Only the voice pipeline
   * (`useVoiceCommands`) ever sets this — the keyboard fallback has no
   * inference step, so it stays false for keyboard-only sessions.
   */
  processing: boolean;
  modalOpen: boolean;
  /** The most recently recognized command, shown by the HUD for 800ms. */
  flashCommand: VoiceCommand | null;
}

export const initialNavState: NavState = {
  focusedRow: 0,
  focusedCol: 0,
  listening: true,
  processing: false,
  modalOpen: false,
  flashCommand: null,
};

export type NavAction =
  | { type: "COMMAND"; command: VoiceCommand }
  | { type: "CLEAR_FLASH" }
  | { type: "CLOSE_MODAL" }
  | { type: "SET_PROCESSING"; processing: boolean };
