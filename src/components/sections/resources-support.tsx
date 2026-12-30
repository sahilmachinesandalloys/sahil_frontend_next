import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import Link from "next/link";
import { Icon, type IconName } from "@/components/ui/icon";
import { routes } from "@/lib/routes";

const resources: { label: string; href: string; icon: IconName }[] = [
  { label: "Catalogues & Brochures", href: routes.catalogues, icon: "book" },
  { label: "Machine Videos", href: routes.videos, icon: "play" },
  { label: "CNC Academy", href: routes.academy, icon: "academy" },
  { label: "Financing", href: routes.financing, icon: "bars" },
  { label: "CARE & Service", href: routes.care, icon: "gear" },
  { label: "News & Insights", href: routes.news, icon: "news" },
];

/** Shown in place of a link to the page the visitor is already on. */
const instead: Record<string, (typeof resources)[number]> = {
  [routes.catalogues]: { label: "Media Centre", href: routes.mediaCentre, icon: "grid" },
  [routes.videos]: { label: "Case Studies", href: routes.caseStudies, icon: "news" },
  [routes.academy]: { label: "Operator Training", href: routes.training, icon: "academy" },
  [routes.care]: { label: "Genuine Spare Parts", href: routes.spareParts, icon: "gear" },
  [routes.news]: { label: "Events", href: routes.events, icon: "news" },
};

/**
 * `context` names the machine the visitor is looking at. Appears near the bottom of almost every page.
 * `page` is the address of the current page.
 */
export function ResourcesSupport({ context, page }: { context?: string; page?: string }) {
  return (
    <section id="support" className="section-y scroll-mt-28 border-y border-[#dfdfdc] bg-[#f0f5f7]">
      <div className="wrap">
        <SectionHeading title="Resources & support" align="center" className="mb-4 text-[#1c2022]">
          {context && (
            <span className="whitespace-nowrap rounded-sm border border-[#e5d5cd] bg-white text-[0.86rem] font-bold leading-[1.55] text-[#983815]">
              {context}
            </span>
          )}
        </SectionHeading>
        <RevealGroup className="grid grid-cols-2 gap-3.5 md:grid-cols-3">
          {resources
            .map((item) => (item.href === page ? instead[page] : item))
            .map((item) => (
              <RevealItem key={item.label} from="zoom">
                <Link
                  href={item.href}
                  className="flex h-full min-h-[84px] flex-col items-center justify-center gap-3.5 rounded-card border border-[#dcdedc] bg-white px-3.5 py-3 text-center text-[0.92rem] font-bold leading-[1.3] tracking-[-0.014em] text-[#20282c] transition duration-300 hover:-translate-y-0.5 hover:border-brand hover:text-brand-dark hover:shadow-card md:min-h-16 md:flex-row md:justify-start md:text-left md:text-[clamp(0.94rem,1.15vw,1.1rem)]"
                >
                  <Icon name={item.icon} className="size-[25px] text-[#c54217]" />
                  {item.label}
                </Link>
              </RevealItem>
            ))}
        </RevealGroup>
      </div>
    </section>
  );
}
