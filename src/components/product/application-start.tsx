import { EnquiryButton } from "@/components/enquiry/enquiry-button";
import { Reveal } from "@/components/motion/reveal";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";

interface ApplicationStartProps {
  /** Name of the category. */
  name: string;
  /** What Engineering needs to know. */
  factors: string[];
  /** Background and button colours of the division. */
  background: string;
  bar: string;
}

/** Takes the place of the size filters when a machine is chosen by its application. */
export function ApplicationStart({ name, factors, background, bar }: ApplicationStartProps) {
  return (
    <section id="finder" className={cn("border-b border-line pb-6 pt-5 md:py-[23px]", background)}>
      <Reveal className="wrap flex flex-col items-start gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-[25px] font-bold leading-[1.12] tracking-[-0.045em]">Start with your application</h2>
          <p className="mt-[5px] leading-[1.58] text-[#53636c]">{factors.join(" · ")}</p>
        </div>
        <EnquiryButton
          kind="engineering"
          variant="navy"
          label={
            <>
              Discuss requirements <Icon name="arrowRight" className="size-[1.1rem]" />
            </>
          }
          context={name}
          className={cn(bar, "border-0! text-[13px]! hover:brightness-125 md:text-sm!")}
        />
      </Reveal>
    </section>
  );
}
