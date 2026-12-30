import { AnimatedTitle } from "@/components/motion/animated-title";
import { Reveal } from "@/components/motion/reveal";
import { ModelSearch } from "@/components/product/model-search";
import { ShortlistButton } from "@/components/product/shortlist-button";
import { Button } from "@/components/ui/button";
import { catalogue } from "@/lib/catalogue";
import { routes } from "@/lib/routes";

export function FindMachine() {
  const total = catalogue.models.length;

  return (
    <section className="border-b border-line py-[34px] md:py-10">
      <div className="wrap">
        <Reveal className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-[9px] lg:grid-cols-[minmax(12rem,1fr)_minmax(0,1.9fr)_auto_auto]">
          <div>
            <p className="text-[0.63rem] font-bold uppercase tracking-[0.13em] text-brand-dark">
              Explore {total} models
            </p>
            <AnimatedTitle
              text="Find your machine"
              className="mt-1 text-[23px] font-bold leading-[1.16] tracking-[-0.04em]"
            />
          </div>
          <ModelSearch
            label="Search all machines by model or family"
            placeholder="Search a model, e.g. CNC VTL 1000 or GM 40"
            className="max-lg:order-1 max-lg:col-span-2 [&_input]:min-h-[52px]"
          />
          <Button
            href={routes.machines}
            variant="navy"
            iconAfter="arrowRight"
            className="max-lg:order-2 max-lg:col-span-2 md:min-h-[50px] md:text-[15px]!"
          >
            Browse all {total}
          </Button>
          <ShortlistButton framed />
        </Reveal>
      </div>
    </section>
  );
}
