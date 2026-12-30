import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import type { NavLink } from "@/types/navigation";
import { RowLinks } from "./row-links";

/** Three numbered boxes with a title and a list of links. */
export function LinkColumns({ columns }: { columns: { title: string; links: NavLink[] }[] }) {
  return (
    <RevealGroup className="grid gap-3.5 md:grid-cols-3">
      {columns.map(({ title, links }, i) => (
        <RevealItem
          key={title}
          from="tilt"
          className="rounded-card border border-t-[3px] border-[#d7dcdb] border-t-[#1c2022] bg-white p-[17px] md:p-[clamp(17px,1.8vw,32px)]"
        >
          <p className="pt-px text-[0.82rem] font-bold leading-[1.55] tracking-[0.07em] text-[#c54217]">
            {String(i + 1).padStart(2, "0")}
          </p>
          <h3 className="mb-[22px] mt-[17px] text-xl font-bold leading-[1.22] tracking-[-0.031em] md:text-[clamp(20px,1.59vw,28px)]">
            {title}
          </h3>
          <RowLinks compact links={links} />
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
