import type { ShowRow } from "@/lib/data/shows";
import { ShowCard } from "./ShowCard";

interface DashboardRowProps {
  row: ShowRow;
  rowIndex: number;
  focusedRow: number;
  focusedCol: number;
}

export function DashboardRow({
  row,
  rowIndex,
  focusedRow,
  focusedCol,
}: DashboardRowProps) {
  return (
    <section className="mb-11" data-screen-label={row.label}>
      <h2 className="mb-4.5 text-xl font-bold text-slate-200">{row.label}</h2>
      <div className="no-scrollbar flex gap-7 overflow-x-auto overflow-y-hidden p-2.5 pl-3">
        {row.items.map((item, itemIndex) => (
          <ShowCard
            key={item.id}
            show={item}
            isFocused={rowIndex === focusedRow && itemIndex === focusedCol}
          />
        ))}
      </div>
    </section>
  );
}
