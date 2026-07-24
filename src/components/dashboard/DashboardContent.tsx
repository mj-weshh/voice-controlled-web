"use client";

import { useKeyboardCommands } from "@/hooks/useKeyboardCommands";
import type { ShowRow } from "@/lib/data/shows";
import { useNav } from "@/lib/fsm/nav-context";
import { DashboardRow } from "./DashboardRow";
import { DetailModal } from "./DetailModal";
import { StatusHud } from "./StatusHud";

export function DashboardContent({ rows }: { rows: ShowRow[] }) {
  const { state, dispatchCommand } = useNav();
  useKeyboardCommands(dispatchCommand);

  return (
    <div className="min-h-screen px-14 pt-12 pb-40">
      <header className="mb-10">
        <h1 className="mb-1.5 text-[34px] font-extrabold tracking-tight text-text-primary">
          K-Drama Voice TV
        </h1>
        <p className="text-[15px] text-text-secondary">
          Vocal Cursor Demo — navigate with Arrow keys, Enter to select, Escape
          to pause/resume
        </p>
      </header>

      {rows.map((row, rowIndex) => (
        <DashboardRow
          key={row.id}
          row={row}
          rowIndex={rowIndex}
          focusedRow={state.focusedRow}
          focusedCol={state.focusedCol}
          flashCommand={state.flashCommand}
        />
      ))}

      <StatusHud />
      <DetailModal rows={rows} />
    </div>
  );
}
