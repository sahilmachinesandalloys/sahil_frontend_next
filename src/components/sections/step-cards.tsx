import { RevealGroup, RevealItem } from "@/components/motion/reveal";

/** Numbered cards that explain what to prepare or do. */
export function StepCards({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <RevealGroup className="grid gap-[18px] md:grid-cols-3">
      {steps.map((step, i) => (
        <RevealItem
          key={step.title}
          from="tilt"
          className="rounded-card border border-t-[3px] border-[#d8dad9] border-t-[#1c2022] bg-white p-4 md:p-6"
        >
          <p className="text-[13px] font-bold leading-[1.55] tracking-[0.1em] text-[#a52e13]">
            {String(i + 1).padStart(2, "0")}
          </p>
          <h3 className="mb-2 mt-2 text-[1.24rem] font-bold leading-[1.25] tracking-[-0.031em] md:mt-4">
            {step.title}
          </h3>
          <p className="mb-3.5 max-w-[375px] text-[0.95rem] leading-[1.61] text-[#535a5e]">{step.text}</p>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
