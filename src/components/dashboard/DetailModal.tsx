"use client";

import type { ShowRow } from "@/lib/data/shows";
import { useNav } from "@/lib/fsm/nav-context";

interface DetailModalProps {
  rows: ShowRow[];
}

/**
 * Detail dialogue triggered by the "GO" command. Focus indices are frozen
 * while the modal is open (the reducer ignores movement commands in this
 * state), so the selected item can be derived directly from current focus
 * rather than duplicated into the FSM state.
 */
export function DetailModal({ rows }: DetailModalProps) {
  const { state, closeModal } = useNav();

  if (!state.modalOpen) return null;

  const show = rows[state.focusedRow]?.items[state.focusedCol];
  if (!show) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80"
      onClick={closeModal}
    >
      <div
        className="w-[90%] max-w-[520px] animate-modal-in rounded-2xl border border-surface-border bg-surface p-9"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-6 flex h-[200px] w-full items-center justify-center rounded-[10px] bg-[repeating-linear-gradient(135deg,#334155,#334155_12px,#1e293b_12px,#1e293b_24px)]">
          <span className="font-mono text-xs text-text-secondary">
            POSTER — {show.title}
          </span>
        </div>
        <h3 className="mb-2 text-2xl font-extrabold text-text-primary">
          {show.title}
        </h3>
        <div className="mb-3.5 text-[15px] font-bold text-accent-primary">
          {show.match}% Match
        </div>
        <p className="mb-6 text-sm leading-relaxed text-text-secondary">
          {show.description}
        </p>
        <div className="text-[13px] text-text-muted">
          Say &ldquo;STOP&rdquo; or press{" "}
          <strong className="text-slate-300">ESC</strong> to close
        </div>
      </div>
    </div>
  );
}
