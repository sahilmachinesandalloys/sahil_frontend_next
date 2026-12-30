import { SectionLink } from "@/components/ui/section-link";
import { cn } from "@/lib/cn";

/** Colour of the numbers, to match the banner. */
const tones = {
  blue: "text-azure",
  indigo: "text-[#3f48ae]",
  peach: "text-[#b73b0f]",
  warm: "text-[#9d3c00]",
  green: "text-[#006763]",
} as const;

export type StepTone = keyof typeof tones;

interface StepNavProps {
  items: { label: string; section: string }[];
  warm?: boolean;
  tone?: StepTone;
}

/** Bar with numbered links to the main sections of the page. `warm` matches pages with a cream banner. */
export function StepNav({ items, warm, tone = warm ? "warm" : "indigo" }: StepNavProps) {
  return (
    <nav aria-label="On this page" className="border-b border-[#d5dfe3] bg-[#f0f5f7]">
      <div className="wrap scrollbar-none flex divide-x divide-[#d5dfe3] overflow-x-auto">
        {items.map((item, i) => (
          <SectionLink
            key={item.section}
            section={item.section}
            className="group flex min-h-[54px] min-w-[210px] flex-1 items-center gap-2.5 px-[15px] py-2.5 text-xs font-bold leading-[1.4] text-[#21333a] transition-colors hover:text-brand-dark md:min-h-[46px] md:gap-3.5 md:text-sm md:leading-[1.36]"
          >
            <small className={cn("text-[11px]", tones[tone])}>{String(i + 1).padStart(2, "0")}</small>
            {item.label}
            <span
              aria-hidden="true"
              className="ml-auto text-[19px] leading-none text-brand-dark transition-transform group-hover:translate-y-0.5"
            >
              ↓
            </span>
          </SectionLink>
        ))}
      </div>
    </nav>
  );
}
