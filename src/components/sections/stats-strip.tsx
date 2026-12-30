import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { cn } from "@/lib/cn";
import { CountUp } from "@/components/motion/count-up";

export function StatsStrip({
  stats,
  label,
  underline,
}: {
  stats: { value: string; label: string; countFrom?: number }[];
  label: string;
  /** Orange line under the row. */
  underline?: boolean;
}) {
  return (
    <div className="wrap">
      <RevealGroup
        as="dl"
        aria-label={label}
        className={cn(
          "grid grid-cols-2 gap-y-[18px] py-[35px] md:py-[70px] lg:grid-cols-4 lg:gap-x-2",
          underline && "border-b-[3px] border-[#c64516]",
        )}
      >
        {stats.map((stat) => (
          <RevealItem
            key={stat.label}
            className="flex flex-col-reverse justify-end border-[#cfd1ce] even:border-l even:pl-5 even:lg:pl-[3.4vw] lg:pl-[3.4vw] lg:not-first:border-l lg:first:pl-0"
          >
            <dt className="mt-[5px] text-[13.44px] leading-[1.55] text-[#575b58] md:text-[1.1rem] md:leading-[1.55]">
              {stat.label}
            </dt>
            <dd className="text-[clamp(1.7rem,3vw,3.4rem)] font-bold leading-[1.15] tracking-[-0.045em] text-charcoal">
              <CountUp value={stat.value} from={stat.countFrom} />
              <span aria-hidden="true" className="ml-[7px] inline-block size-1.5 -skew-x-[20deg] bg-brand-bright" />
            </dd>
          </RevealItem>
        ))}
      </RevealGroup>
    </div>
  );
}
