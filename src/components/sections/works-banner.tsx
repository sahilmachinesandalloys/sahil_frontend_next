import { AnimatedTitle } from "@/components/motion/animated-title";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { routes } from "@/lib/routes";

export function WorksBanner() {
  return (
    <section className="border-b-4 border-brand-bright bg-works py-[30px] text-white md:py-[52px]">
      <div className="wrap flex flex-wrap items-center justify-between gap-5">
        <Reveal from="left">
          <Eyebrow tone="light">Manufacturing since 1965</Eyebrow>
          <AnimatedTitle text="Inside our Batala works" className="mt-[9px] text-title font-bold max-md:text-[29px]" />
          <p className="mt-2.5 leading-[1.61] text-[#e0e6e9]">
            Follow the castings from the foundry to machining, assembly and inspection.
          </p>
        </Reveal>
        <Reveal from="right" className="mt-3.5 flex flex-wrap gap-2.5">
          <Button href={routes.makeInIndia} className="max-md:px-4! max-md:text-[13px]!">
            Explore manufacturing
          </Button>
          <Button href={routes.company} variant="ghost">
            About Sahil
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
