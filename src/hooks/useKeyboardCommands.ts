"use client";

import { useEffect } from "react";
import type { VoiceCommand } from "@/lib/fsm/types";

const KEY_TO_COMMAND: Record<string, VoiceCommand> = {
  ArrowUp: "up",
  ArrowDown: "down",
  ArrowLeft: "left",
  ArrowRight: "right",
  Enter: "go",
  Escape: "stop",
};

/**
 * Keyboard fallback for the voice FSM (docs/PROJECT_PLAN.md Phase 3:
 * "Ensure the exact same state machine can be driven by keyboard arrow
 * keys for rapid E2E testing without a microphone"). Translates key
 * presses into the same `VoiceCommand` values the ONNX pipeline will
 * eventually emit, so the FSM never has to know which source fired.
 */
export function useKeyboardCommands(dispatchCommand: (command: VoiceCommand) => void) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const command = KEY_TO_COMMAND[event.key];
      if (!command) return;
      event.preventDefault();
      dispatchCommand(command);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [dispatchCommand]);
}
