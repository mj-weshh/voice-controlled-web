"use client";

import { useState } from "react";
import { DashboardContent } from "@/components/dashboard/DashboardContent";
import { VoiceCommandBridge } from "@/components/debug/VoiceCommandBridge";
import { showRows } from "@/lib/data/shows";
import { createMockPredictCommand } from "@/lib/inference/mock-predict-command";
import { NavProvider } from "@/lib/fsm/nav-context";

/**
 * Phase 3 integration check — not product UI. Renders the real dashboard
 * FSM wired to a mock `predictCommand` (Waweru's ONNX service doesn't
 * exist in this repo yet), proving spectrogram events can drive
 * `focusedRow`/`focusedCol` exactly like the keyboard fallback already
 * does. Swap `createMockPredictCommand` for the real ONNX wrapper once
 * Phase 3's inference service lands — nothing else here should need to
 * change.
 */
export default function VoiceIntegrationDebugPage() {
  const [predictCommand] = useState(() => createMockPredictCommand());
  const rowLengths = showRows.map((row) => row.items.length);

  return (
    <NavProvider rowLengths={rowLengths}>
      <DashboardContent rows={showRows} />
      <VoiceCommandBridge predictCommand={predictCommand} />
    </NavProvider>
  );
}
