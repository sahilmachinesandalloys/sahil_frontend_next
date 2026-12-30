import { SubscribeButton } from "@/components/layout/subscribe-button";
import { AnimatedTitle } from "@/components/motion/animated-title";
import { Reveal } from "@/components/motion/reveal";

/** Dark strip to subscribe to one area, e.g. the Media Centre. */
export function FollowBand({ name }: { name: string }) {
  return (
    <section className="bg-[#111e23] py-[42px] text-white md:py-[4vw] 2xl:py-[70px]">
      <div className="wrap flex flex-wrap items-center justify-between gap-4">
        <Reveal from="left">
          <AnimatedTitle text={`Follow ${name}`} className="text-title font-bold max-md:text-[24.6px]" />
          <p className="mb-2 leading-[1.61] text-[#e0e6e9]">Choose the topics you want to hear about.</p>
        </Reveal>
        <SubscribeButton primary label="Subscribe to updates" />
      </div>
    </section>
  );
}
