import Link from "next/link";
import { RevealItem } from "@/components/motion/reveal";
import { Icon } from "./icon";

interface RowLinkProps {
  href: string;
  title: string;
  /** Small text under the title. */
  note?: string;
  middle?: string;
  end?: string;
}

/** White row with three columns and an arrow. Use inside a `RevealGroup`. */
export function RowLink({ href, title, note, middle, end }: RowLinkProps) {
  const cell = "text-[0.93rem] leading-[1.4] max-md:col-start-1 md:text-[0.97rem]";

  return (
    <RevealItem from="left">
      <Link
        href={href}
        className="group grid grid-cols-[1fr_22px] items-center gap-x-3 gap-y-[7px] border-b border-[#d8dad9] bg-white px-4 py-[18px] transition-colors hover:bg-sand md:grid-cols-[397fr_413fr_504fr_22px] md:gap-[18px] md:px-6"
      >
        <span>
          <strong className="block text-[1.08rem] leading-[1.25] tracking-[-0.02em] group-hover:text-brand-dark">
            {title}
          </strong>
          {note && <span className="mt-[5px] block text-sm leading-normal text-[#4d5e70] md:mt-[7px]">{note}</span>}
        </span>
        <span className={cell}>{middle}</span>
        <b className={`${cell} max-md:text-brand-dark`}>{end}</b>
        <Icon
          name="chevronRight"
          className="size-[22px] text-brand transition-transform group-hover:translate-x-1 max-md:col-start-2 max-md:row-span-3 max-md:row-start-1"
        />
      </Link>
    </RevealItem>
  );
}
