import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/cn";

interface FactTableProps {
  columns: [string, string];
  rows: [string, string][];
  /** Lower rows and a slate heading row. */
  compact?: boolean;
}

/** Two-column table with a dark heading row. */
export function FactTable({ columns, rows, compact }: FactTableProps) {
  const cell = cn(
    "border-b text-left text-sm md:text-[15px]",
    compact ? "p-3 leading-[1.55] md:px-[18px] md:py-[15px]" : "px-2.5 py-3 leading-[1.48] md:px-6 md:py-[17px]",
  );

  return (
    <Reveal className="overflow-hidden rounded-card border border-[#cedde2]">
      <table className="w-full border-collapse bg-white">
        <thead>
          <tr className={cn("text-white", compact ? "bg-[#22313a]" : "bg-[#1c2022]")}>
            {columns.map((name) => (
              <th
                key={name}
                scope="col"
                className={cn(
                  "border-b border-[#42525b] py-3 text-left text-sm leading-[1.55] md:px-[18px] md:py-[15px] md:text-[15px]",
                  compact ? "px-3" : "px-2.5",
                )}
              >
                {name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="[&>tr:last-child>*]:border-b-0">
          {rows.map(([name, value]) => (
            <tr key={name} className={compact ? "even:bg-mist" : "even:bg-sand"}>
              <th
                scope="row"
                className={cn(cell, "w-[37%] border-[#cedde2] font-bold", compact ? "md:w-[29.5%]" : "md:w-[32%]")}
              >
                {name}
              </th>
              <td className={`${cell} border-[#cedde2]`}>{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Reveal>
  );
}
