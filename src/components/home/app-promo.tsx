import { AnimatedTitle } from "@/components/motion/animated-title";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { TextLink } from "@/components/ui/text-link";
import { routes } from "@/lib/routes";

export function AppPromo() {
  return (
    <section className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-10">
      <Reveal from="left">
        <AnimatedTitle
          text="Sahil CNC on your phone"
          className="text-[clamp(26px,2.05vw,36px)] font-bold leading-[1.09] tracking-[-0.049em]"
        />
        <p className="mt-2.5 leading-[1.61] text-body md:text-[1.0625rem]">
          Explore the proposed mobile navigation, or open the current app listing.
        </p>
      </Reveal>
      <Reveal from="right" className="mt-3.5 flex flex-wrap items-center gap-2.5">
        <Button href={routes.app} className="max-md:px-2.5! max-md:text-[13px]!">
          Try the app preview
        </Button>
        <TextLink href={routes.appSupport}>App Store & Google Play</TextLink>
      </Reveal>
    </section>
  );
}
