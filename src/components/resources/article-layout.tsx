import type { ReactNode } from "react";
import { TopicButton } from "@/components/enquiry/topic-button";
import { Reveal } from "@/components/motion/reveal";
import type { RelatedMachine } from "@/types/article";
import { MachineCard } from "./machine-card";

export const articleTitle =
  "text-balance text-[clamp(1.42rem,2.15vw,2rem)] font-bold leading-[1.16] tracking-[-0.035em] text-charcoal max-w-[820px]";

export const articleText =
  "max-w-[830px] text-pretty text-[clamp(1.06rem,1.27vw,1.21rem)] leading-[1.62] text-[#555958]";

export const articleLabel = "text-[11.36px] font-bold uppercase leading-[1.45] tracking-[0.105em] text-brand-dark";

interface ArticleLayoutProps {
  machine?: RelatedMachine;
  /** Text of the button on the right, and the topic it adds to the enquiry form. */
  contact: string;
  topic: string;
  children: ReactNode;
}

/** Text on the left, with the related machine and a contact button on the right. */
export function ArticleLayout({ machine, contact, topic, children }: ArticleLayoutProps) {
  return (
    <section id="article" className="section-y">
      <div className="wrap grid items-start gap-8 lg:grid-cols-[2.207fr_1fr] lg:gap-[min(6.67vw,100px)]">
        <article className="min-w-0">{children}</article>
        <aside className="max-w-[480px] border-t-[3px] border-brand-dark pt-4 lg:max-w-none">
          <Reveal from="right">
            {machine && (
              <>
                <p className={articleLabel}>Related model</p>
                <MachineCard machine={machine} className="mb-3.5 mt-4" />
              </>
            )}
            <TopicButton topic={topic} className="w-full justify-start! px-[21px]!">
              {contact}
            </TopicButton>
          </Reveal>
        </aside>
      </div>
    </section>
  );
}
