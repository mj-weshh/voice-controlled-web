"use client";

import type { PredictCommand } from "@/lib/inference/types";
import { useNav } from "@/lib/fsm/nav-context";
import { useVoiceCommands } from "@/hooks/useVoiceCommands";

interface VoiceCommandBridgeProps {
  predictCommand: PredictCommand;
}

/**
 * Must be mounted as a child of `NavProvider`. Wires the voice-command
 * pipeline (docs/PROJECT_PLAN.md Phase 3) to the exact same
 * `dispatchCommand` the keyboard fallback uses, proving voice and
 * keyboard drive one FSM instance identically (docs/RULES.md §3).
 * Renders a small control panel — this is a Phase 3 integration check,
 * not product UI.
 */
export function VoiceCommandBridge({ predictCommand }: VoiceCommandBridgeProps) {
  const { dispatchCommand, setProcessing } = useNav();
  const { status, error, start, stop } = useVoiceCommands({
    predictCommand,
    onCommand: dispatchCommand,
    onProcessingChange: setProcessing,
  });

  return (
    <div className="fixed top-6 right-6 z-50 flex flex-col gap-2 rounded-lg border border-surface-border bg-surface p-4 text-sm">
      <div className="font-semibold text-text-primary">Voice Pipeline (mock predictor)</div>
      <div data-testid="voice-status">Status: {status}</div>
      {error && <div className="text-danger">{error}</div>}
      <div className="flex gap-2">
        <button
          onClick={start}
          className="rounded bg-accent-primary px-3 py-1 font-semibold text-bg-base"
        >
          Start
        </button>
        <button onClick={stop} className="rounded border border-surface-border px-3 py-1">
          Stop
        </button>
      </div>
    </div>
  );
}
