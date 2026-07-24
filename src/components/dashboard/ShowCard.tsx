"use client";

import { useEffect, useRef } from "react";
import type { Show } from "@/lib/data/shows";

interface ShowCardProps {
  show: Show;
  isFocused: boolean;
  /** True for the one render where "GO" just fired on this focused card. */
  isTriggering?: boolean;
}

/**
 * A single carousel card. Visual focus is the "Vocal Cursor" (dominant
 * outline + glow) per docs/DESIGN.md 3A — never a thin default browser
 * outline, since it must be readable at a glance during hands-free use.
 *
 * When "GO" triggers on this card, it physically depresses and emits a
 * ripple (docs/DESIGN.md 3C, Spatial Acknowledgment) to simulate the
 * tactile feedback a hands-free user can't otherwise feel.
 */
export function ShowCard({ show, isFocused, isTriggering = false }: ShowCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isFocused) {
      ref.current?.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [isFocused]);

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden w-[220px] shrink-0 cursor-pointer rounded-lg transition-transform duration-200 ${
        isFocused ? "vocal-cursor-focused scale-105" : "scale-100"
      } ${isTriggering ? "animate-card-depress" : ""}`}
    >
      {isTriggering && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 z-10 animate-ripple rounded-lg bg-accent-primary/30"
        />
      )}
      <div className="flex h-[124px] items-end rounded-lg bg-[repeating-linear-gradient(135deg,#334155,#334155_10px,#1e293b_10px,#1e293b_20px)] p-2.5">
        <span className="font-mono text-[11px] tracking-wide text-text-muted">
          POSTER — {show.title}
        </span>
      </div>
      <div className="pt-3">
        <div className="truncate text-[15px] font-semibold text-text-primary">
          {show.title}
        </div>
        <div className="mt-1 text-sm font-semibold text-accent-primary">
          {show.match}% Match
        </div>
      </div>
    </div>
  );
}
