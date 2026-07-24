"use client";

import { useEffect, useRef } from "react";
import type { Show } from "@/lib/data/shows";

interface ShowCardProps {
  show: Show;
  isFocused: boolean;
}

/**
 * A single carousel card. Visual focus is the "Vocal Cursor" (dominant
 * outline + glow) per docs/DESIGN.md 3A — never a thin default browser
 * outline, since it must be readable at a glance during hands-free use.
 */
export function ShowCard({ show, isFocused }: ShowCardProps) {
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
      className={`w-[220px] shrink-0 cursor-pointer rounded-lg transition-transform duration-200 ${
        isFocused ? "vocal-cursor-focused scale-105" : "scale-100"
      }`}
    >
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
