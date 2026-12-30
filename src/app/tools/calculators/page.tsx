import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ScrollButton } from "@/components/resources/scroll-button";
import { PageHero } from "@/components/sections/page-hero";
import { PairCalculator } from "@/components/sections/pair-calculator";
import { ResourcesSupport } from "@/components/sections/resources-support";
import { Ruler } from "@/components/sections/ruler";
import { SalesCta } from "@/components/sections/sales-cta";
import { UnitConverter } from "@/components/sections/unit-converter";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { routes } from "@/lib/routes";

const title = "Engineering calculators";
const summary = "Convert dimensions, workpiece mass and power into the units used on your drawing.";

export const metadata: Metadata = {
  title,
  description: summary,
  alternates: { canonical: routes.calculators },
};

export default function CalculatorsPage() {
  return (
    <>
      <Breadcrumbs current={{ label: title, href: routes.calculators }} />
      <PageHero
        eyebrow="Workshop reference"
        title={[title]}
        text={summary}
        tone="frost"
        photo="half"
        actions={
          <ScrollButton section="converter" down>
            Select a calculator
          </ScrollButton>
        }
      >
        <div className="relative flex flex-col justify-center px-3.5 py-[11px] md:min-h-[clamp(220px,18.5vw,326px)] md:p-0">
          <ol className="space-y-2">
            {["1 in = 25.4 mm", "1 t = 1,000 kg"].map((fact, i) => (
              <li
                key={fact}
                className="flex items-baseline gap-[11px] rounded-card bg-white p-[17px] text-[19px] font-bold leading-[1.35]"
              >
                <span className="text-xs text-[#036582]">{String(i + 1).padStart(2, "0")}</span>
                {fact}
              </li>
            ))}
          </ol>
          <Ruler />
        </div>
      </PageHero>

      <PairCalculator
        tool={{
          kind: "calculator",
          title: "Convert cutting time to output",
          labels: ["Available minutes", "Cycle time (seconds)"],
          resultLabel: "Complete cycles",
          formula: "cycles",
          example: [420, 140],
          note: "Example inputs. Confirm against the actual process.",
        }}
      />

      <section id="converter" className="section-y">
        <div className="wrap">
          <SectionHeading title="Unit converter" bar className="mb-4">
            <TextLink href={routes.academy}>CNC Academy</TextLink>
          </SectionHeading>
          <UnitConverter />
        </div>
      </section>

      <ResourcesSupport />
      <SalesCta />
    </>
  );
}
