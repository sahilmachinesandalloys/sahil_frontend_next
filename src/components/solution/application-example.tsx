import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { getFamily, modelsIn } from "@/lib/catalogue";
import type { Industry, Workpiece } from "@/lib/industries";

interface ApplicationExampleProps {
  industry: Industry;
  part: Workpiece;
  /** Page about the part. */
  href: string;
}

/** Section that shows a part with the machine family that suits it. */
export function ApplicationExample({ industry, part, href }: ApplicationExampleProps) {
  const family = getFamily(part.familyId);

  return (
    <section id="application-example" className="section-y bg-sand">
      <div className="wrap">
        <SectionHeading
          size="title"
          eyebrow={`Application example · ${industry.name}`}
          title={part.name}
          className="mb-4"
        >
          <TextLink href={industry.href}>{industry.name}</TextLink>
        </SectionHeading>
        <Reveal className="grid items-center overflow-hidden rounded-card border border-[#d7dcdb] bg-white md:grid-cols-2">
          <div className="p-[18px] md:p-[2.4vw]">
            <div className="relative h-[245px] md:h-[clamp(220px,21.6vw,380px)]">
              <Image
                src={modelsIn(family.id)[0].photo}
                alt={family.name}
                fill
                sizes="(min-width: 768px) 38vw, 85vw"
                className="object-contain"
              />
            </div>
          </div>
          <div className="p-5 md:p-[2.7vw]">
            <p className="text-[0.84rem] font-bold leading-[1.68] text-[#c54217]">
              {part.material} &nbsp;/&nbsp; {part.operation}
            </p>
            <h3 className="text-balance mb-3 mt-9 text-[22.4px] font-bold leading-[1.22] tracking-[-0.032em] md:mb-5 md:mt-[3.3vw] md:text-[clamp(22.4px,2.09vw,36.8px)]">
              {family.name}
            </h3>
            <p className="leading-[1.68] text-[#555958] md:text-[clamp(1rem,1.08vw,19px)]">
              {part.check} Review this family with an engineer before selecting a model.
            </p>
            <div className="mt-3.5 flex flex-wrap items-center gap-2 md:gap-2.5">
              <Button href={href} className="max-md:px-3! max-md:text-[13px]!">
                Explore application
              </Button>
              <Button
                href={family.href}
                variant="outline"
                className="border-[#8e9da7]! max-md:px-3! max-md:text-[13px]!"
              >
                See all models
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
