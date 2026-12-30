import { Reveal } from "@/components/motion/reveal";
import { Accordion } from "@/components/ui/accordion";
import { SectionHeading } from "@/components/ui/section-heading";

interface FaqSectionProps {
  items: { question: string; answer: string }[];
  /** More space between the questions, for a long list. */
  roomy?: boolean;
}

export function FaqSection({ items, roomy }: FaqSectionProps) {
  return (
    <section className="section-y">
      <div className="wrap">
        <SectionHeading title="Frequently asked questions" bar className="mb-4" />
        <Reveal className={roomy ? "md:[&_h3>button]:min-h-[72px]" : undefined}>
          <Accordion
            size="sm"
            defaultOpen={null}
            items={items.map((item) => ({
              title: item.question,
              content: <p className="max-w-[48.26rem] leading-[1.61] text-body md:text-[1.0625rem]">{item.answer}</p>,
            }))}
          />
        </Reveal>
      </div>
    </section>
  );
}
