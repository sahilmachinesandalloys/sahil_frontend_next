import { RevealGroup, RevealItem } from "@/components/motion/reveal";

const facts = [
  ["Established", "1965"],
  ["Headquarters · India", "Batala, Punjab"],
  ["Machine tool brand", "SURAJ"],
];

/** Year, town and brand in one row. */
export function CompanyFacts() {
  return (
    <div className="wrap">
      <RevealGroup as="dl" aria-label="Company facts" className="grid py-4 md:grid-cols-3 md:gap-[52px] md:py-[62px]">
        {facts.map(([label, value]) => (
          <RevealItem
            key={label}
            className="flex items-center justify-between gap-3 border-[#d7dcdb] py-[15px] max-md:min-h-[58px] max-md:border-b md:block md:border-l-2 md:py-0 md:pl-[26px] md:first:border-[#c54217]"
          >
            <dt className="text-[0.78rem] font-bold uppercase leading-[1.55] text-[#4a5357] md:pt-1.5 md:tracking-[0.05em]">
              {label}
            </dt>
            <dd className="text-[1.18rem] font-bold leading-[1.14] tracking-[-0.045em] text-charcoal md:mt-[5px] md:text-[clamp(1.5rem,2.35vw,41.5px)]">
              {value}
            </dd>
          </RevealItem>
        ))}
      </RevealGroup>
    </div>
  );
}
