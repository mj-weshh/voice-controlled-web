"use client";

import { useNav } from "@/lib/fsm/nav-context";

const WAVE_DELAYS = ["0s", "0.15s", "0.3s", "0.45s"];

/**
 * Global Status HUD (docs/DESIGN.md 3B) — the persistent, bottom-center
 * indicator of FSM state: Listening, Processing, Action Recognized, or
 * Paused. Precedence: Paused (explicit user action) beats a just-resolved
 * command flash, which beats a still-in-flight Processing frame, which
 * beats the resting Listening waveform.
 */
export function StatusHud() {
  const { state } = useNav();

  const mode = !state.listening
    ? "paused"
    : state.flashCommand
      ? "command"
      : state.processing
        ? "processing"
        : "listening";

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed left-1/2 bottom-8 z-40 flex min-w-[220px] -translate-x-1/2 items-center justify-center gap-3.5 rounded-full border border-surface-border bg-surface px-7.5 py-3.5 shadow-[0_8px_30px_rgba(0,0,0,0.5)]"
    >
      {mode === "paused" && <PausedIndicator />}
      {mode === "command" && state.flashCommand && (
        <span className="text-base font-extrabold tracking-[0.12em] text-accent-primary uppercase">
          {state.flashCommand}
        </span>
      )}
      {mode === "processing" && <ProcessingIndicator />}
      {mode === "listening" && <ListeningIndicator />}
    </div>
  );
}

function PausedIndicator() {
  return (
    <>
      <div className="relative h-5.5 w-5.5 shrink-0">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--color-danger)"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d="M12 2a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V5a3 3 0 0 1 3-3z" />
          <path d="M19 10v1a7 7 0 0 1-7 7 7 7 0 0 1-7-7v-1M12 18v4" />
        </svg>
        <div className="absolute inset-[-2px] top-2.5 rotate-45 border-t-2 border-danger" />
      </div>
      <span className="text-sm font-bold tracking-[0.06em] text-danger line-through">
        PAUSED
      </span>
    </>
  );
}

function ProcessingIndicator() {
  return (
    <>
      <div
        className="h-5 w-5 shrink-0 animate-processing-spin rounded-full border-2 border-warning/30 border-t-warning"
        aria-hidden
      />
      <span className="text-sm font-semibold tracking-wide text-warning">
        Processing…
      </span>
    </>
  );
}

function ListeningIndicator() {
  return (
    <>
      <div className="flex h-5.5 items-end gap-[3px]">
        {WAVE_DELAYS.map((delay) => (
          <div
            key={delay}
            className="w-1 animate-wave-bar rounded-sm bg-accent-primary"
            style={{ animationDelay: delay }}
          />
        ))}
      </div>
      <span className="text-sm font-semibold tracking-wide text-accent-primary-soft">
        Listening…
      </span>
    </>
  );
}
