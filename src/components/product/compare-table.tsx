import Link from "next/link";
import { cn } from "@/lib/cn";
import type { MachineCardData } from "@/types/catalogue";

interface CompareTableProps {
  models: MachineCardData[];
  /** Larger text and more space, for the comparison dialog. */
  roomy?: boolean;
}

/** Specifications of several models in columns. */
export function CompareTable({ models, roomy }: CompareTableProps) {
  const labels = [...new Set(models.flatMap((model) => model.specs.map((spec) => spec.label)))];

  const cell = roomy ? "px-[7px] py-2.5 md:px-5 md:py-3.5" : "px-4 py-3";

  return (
    <div className="relative overflow-x-auto rounded-card border border-line bg-white">
      <table
        className={cn("w-full text-left", roomy ? "text-sm leading-[1.4] md:text-[0.985rem]" : "min-w-max text-sm")}
      >
        <thead className="bg-charcoal text-white">
          <tr>
            <th scope="col" className={cn("sticky left-0 bg-charcoal", cell, roomy && "text-[0.9rem]")}>
              Parameter
            </th>
            {models.map((model) => (
              <th
                key={model.id}
                scope="col"
                className={cn(cell, roomy && "min-w-[106px] text-[0.9rem] md:min-w-40 md:text-[0.96rem]")}
              >
                <Link href={model.href} className="hover:underline">
                  {model.code}
                </Link>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {labels.map((label) => (
            <tr key={label} className="odd:bg-white even:bg-[#f5f5f2]">
              <th
                scope="row"
                className={cn(
                  "sticky left-0 bg-inherit font-normal",
                  cell,
                  roomy ? "w-[120px] min-w-[120px] md:w-[195px] md:min-w-[195px]" : "max-w-44",
                )}
              >
                {label}
              </th>
              {models.map((model) => {
                const spec = model.specs.find((item) => item.label === label);
                return (
                  <td key={model.id} className={cell}>
                    {spec ? spec.value : "—"}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
