import { Parallax } from "@/components/motion/parallax";
import { AnimatedTitle } from "@/components/motion/animated-title";
import { Reveal } from "@/components/motion/reveal";
import Image from "next/image";
import { Accordion } from "@/components/ui/accordion";
import { Eyebrow } from "@/components/ui/eyebrow";
import { TextLink } from "@/components/ui/text-link";
import { partGuides } from "@/data/home";

export function StartWithPart() {
  return (
    <section className="section-y bg-mist">
      <div className="wrap grid items-center gap-[26px] md:grid-cols-[1fr_1.22fr] md:gap-[5.72vw]">
        <Reveal from="left" className="md:min-h-[28vw]">
          <Eyebrow>Application engineering</Eyebrow>
          <AnimatedTitle text="Start with the part." className="mb-5 mt-3.5 text-title font-bold" />
          <Accordion
            items={partGuides.map((guide) => ({
              title: guide.title,
              content: (
                <>
                  <p className="leading-[1.61] text-body md:text-[1.0625rem]">{guide.text}</p>
                  <div className="mt-[18px] flex flex-wrap gap-x-[22px]">
                    {guide.links.map((link) => (
                      <TextLink key={link.label} href={link.href}>
                        {link.label}
                      </TextLink>
                    ))}
                  </div>
                </>
              ),
            }))}
          />
        </Reveal>
        <Reveal from="wipe" className="relative aspect-[5/4] overflow-hidden rounded-card md:aspect-[736/560]">
          <Parallax>
            <Image
              src="/images/home/thumb-vertical-turning.jpg"
              alt="Drilling a large steel ring on a vertical machine"
              fill
              sizes="(min-width: 768px) 46vw, 90vw"
              className="object-cover"
            />
          </Parallax>
        </Reveal>
      </div>
    </section>
  );
}
