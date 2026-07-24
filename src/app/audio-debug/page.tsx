"use client";

import { useEffect, useRef, useState } from "react";
import { useMicrophone } from "@/hooks/useMicrophone";

/**
 * Internal Phase 2 verification tool — not part of the product UI.
 * Confirms mic capture, AudioWorklet PCM capture, FFT/mel-spectrogram
 * extraction, and the 1s/500ms sliding window all work end to end, ahead
 * of Phase 3 wiring this into the FSM via `predictCommand`.
 */
export default function AudioDebugPage() {
  const { status, error, lastSpectrogram, spectrogramCount, start, stop } = useMicrophone();
  const [lastIntervalMs, setLastIntervalMs] = useState<number | null>(null);
  const prevTimestamp = useRef<number | null>(null);

  useEffect(() => {
    if (!lastSpectrogram) return;
    if (prevTimestamp.current !== null) {
      setLastIntervalMs(lastSpectrogram.timestamp - prevTimestamp.current);
    }
    prevTimestamp.current = lastSpectrogram.timestamp;
  }, [lastSpectrogram]);

  return (
    <div className="min-h-screen p-10 text-text-primary">
      <h1 className="mb-2 text-2xl font-bold">Audio Pipeline Debug</h1>
      <p className="mb-6 max-w-xl text-sm text-text-secondary">
        Verifies mic capture, the AudioWorklet, FFT/mel-spectrogram
        extraction, and the 1s/500ms sliding window (docs/PROJECT_PLAN.md
        Phase 2).
      </p>

      <div className="mb-6 flex gap-3">
        <button
          onClick={start}
          className="rounded-md bg-accent-primary px-4 py-2 font-semibold text-bg-base"
        >
          Start Listening
        </button>
        <button onClick={stop} className="rounded-md border border-surface-border px-4 py-2">
          Stop
        </button>
      </div>

      <dl className="grid max-w-md grid-cols-[180px_1fr] gap-y-2 text-sm">
        <dt className="text-text-secondary">Status</dt>
        <dd data-testid="mic-status">{status}</dd>

        <dt className="text-text-secondary">Error</dt>
        <dd data-testid="mic-error">{error ?? "—"}</dd>

        <dt className="text-text-secondary">Spectrogram shape</dt>
        <dd data-testid="spectrogram-shape">
          {lastSpectrogram ? `${lastSpectrogram.data.length} floats (40 x 101)` : "—"}
        </dd>

        <dt className="text-text-secondary">Spectrograms received</dt>
        <dd data-testid="spectrogram-count">{spectrogramCount}</dd>

        <dt className="text-text-secondary">Interval since last</dt>
        <dd data-testid="spectrogram-interval">
          {lastIntervalMs !== null ? `${lastIntervalMs.toFixed(0)}ms` : "—"}
        </dd>
      </dl>
    </div>
  );
}
