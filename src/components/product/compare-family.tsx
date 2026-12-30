import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import type { MachineCardData } from "@/types/catalogue";
import { ComparePicker } from "./compare-picker";

/** "Compare models" section of a family page. */
export function CompareFamily({ models, family }: { models: MachineCardData[]; family: string }) {
  return (
    <section id="compare-family" className="section-y">
      <div className="wrap">
        <SectionHeading title="Compare models" bar className="mb-5" />
        <Reveal>
          <ComparePicker models={models} family={family} />
        </Reveal>
      </div>
    </section>
  );
}
