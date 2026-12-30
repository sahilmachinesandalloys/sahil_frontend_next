import { AnimatedTitle } from "@/components/motion/animated-title";
import { Reveal } from "@/components/motion/reveal";
import Image from "next/image";
import { SpecGrid } from "@/components/product/spec-grid";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { TextLink } from "@/components/ui/text-link";
import { featuredModel as model } from "@/data/home";

export function FeaturedModel() {
  return (
    <section className="section-y bg-mist">
      <div className="wrap grid items-center gap-[25px] md:grid-cols-[1.07fr_1fr] md:gap-[4.9vw]">
        <Reveal
          from="wipe"
          className="relative aspect-square overflow-hidden rounded-card bg-mist md:aspect-auto md:h-[clamp(260px,21.83vw,385px)]"
        >
          <Image
            src={model.image}
            alt={model.code}
            fill
            sizes="(min-width: 768px) 45vw, 90vw"
            className="object-contain mix-blend-multiply"
          />
        </Reveal>
        <Reveal from="right">
          <Eyebrow>{model.eyebrow}</Eyebrow>
          <AnimatedTitle text={model.code} className="mt-3.5 text-title font-bold" />
          <p className="mb-5 mt-[15px] text-pretty leading-[1.61] text-body md:text-[1.0625rem]">{model.text}</p>
          <SpecGrid specs={model.specs} />
          <div className="mt-[18px] flex flex-wrap items-center gap-2.5">
            <Button href={model.href}>Explore model</Button>
            <TextLink href={model.compareHref}>Compare sizes</TextLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
