"use client";

import { showRows } from "@/lib/data/shows";
import { NavProvider } from "@/lib/fsm/nav-context";
import { DashboardContent } from "./DashboardContent";

/**
 * Entry point for the "Smart TV" demo dashboard (docs/PRD.md MVP scope
 * item 4). Wraps the content in the navigation FSM's provider, scoped to
 * this dataset's grid shape.
 */
export function Dashboard() {
  const rowLengths = showRows.map((row) => row.items.length);

  return (
    <NavProvider rowLengths={rowLengths}>
      <DashboardContent rows={showRows} />
    </NavProvider>
  );
}
