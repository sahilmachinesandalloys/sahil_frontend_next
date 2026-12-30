import { Reveal } from "@/components/motion/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import type { ProductDetail } from "@/data/product-details";
import { DetailSection, detailText } from "./detail-section";

/** What comes with the machine, and what can be added. */
export function EquipmentLists({ equipment }: { equipment: ProductDetail["equipment"] }) {
  const lists = [
    {
      eyebrow: "Equipment",
      title: "Standard supply",
      items: equipment.standard,
      icon: "check",
      tone: "text-[#0b6b52]",
    },
    {
      eyebrow: "By configuration",
      title: "Optional accessories",
      items: equipment.optional,
      icon: "plus",
      tone: "text-brand-dark",
    },
  ] as const;

  return (
    <DetailSection id="supply">
      <div className="grid gap-[22px] md:grid-cols-2 md:gap-[52px]">
        {lists.map(({ eyebrow, title, items, icon, tone }, i) => (
          <Reveal key={title} from={i ? "right" : "left"}>
            <Eyebrow className="leading-[1.35]!">{eyebrow}</Eyebrow>
            <h2 className="mb-3.5 mt-[7px] text-[25px] font-bold leading-[1.15] tracking-[-0.04em]">{title}</h2>
            <ul>
              {items.map((item) => (
                <li key={item} className={`flex gap-2 border-t border-[#d3dfe3] py-[9px] ${detailText}`}>
                  <Icon name={icon} className={`mt-1.5 size-3.5 shrink-0 stroke-3 ${tone}`} />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </DetailSection>
  );
}
