"use client";

import * as m from "motion/react-m";
import { useRef, useState } from "react";
import { Reveal } from "@/components/motion/reveal";
import { ArrowLinks } from "@/components/ui/arrow-links";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { SearchInput } from "@/components/ui/search-input";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink, textLinkClass } from "@/components/ui/text-link";
import { findTopic, topics } from "@/data/assistant";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";

/** Topic search, and four questions with the pages that answer them. */
export function Assistant() {
  const [active, setActive] = useState(0);
  const [text, setText] = useState("");
  const answer = useRef<HTMLElement>(null);
  const typed = text.trim();
  const found = typed ? findTopic(typed) : -1;
  const topic = topics[active];

  return (
    <>
      <section className="border-b border-[#ccdae1] py-4 md:py-[1.8vw]">
        <div className="wrap grid items-center gap-x-[42px] gap-y-[13px] md:grid-cols-[1fr_1fr_1.2fr] lg:grid-cols-[370fr_302fr_684fr]">
          <SectionHeading
            size="compact"
            eyebrow="Enquiry assistant"
            title="Find a team by topic"
            eyebrowClassName="mb-1.5! pt-2 leading-[1.35]! max-md:text-[10px]"
          />
          <SearchInput
            label="Find an enquiry type"
            placeholder="Try “spindle alarm” or “quotation”"
            value={text}
            onChange={(event) => setText(event.target.value)}
            className="[&_input]:min-h-11"
          />
          <div aria-live="polite" className="text-[15px] leading-[1.42] text-[#435968] md:min-h-[63px]">
            {found >= 0 ? (
              <button
                type="button"
                onClick={() => {
                  setActive(found);
                  answer.current?.scrollIntoView({ behavior: "smooth", block: "center" });
                }}
                className={cn(textLinkClass, "text-left md:mt-3.5")}
              >
                {topics[found].found}
                <Icon name="arrowRight" className="size-4" />
              </button>
            ) : (
              <>
                <p className="mb-[5px] mt-[5px]">
                  {typed
                    ? "Choose a subject below or speak to the team."
                    : "Choose a subject below or type a few words."}
                </p>
                <TextLink href={routes.contact} className="text-sm! underline">
                  Contact Sahil →
                </TextLink>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="wrap">
          <SectionHeading bar title="How can we help?" className="mb-4 md:mb-[18px]" />
          <Reveal className="grid items-start gap-4 md:grid-cols-2 md:gap-[25px]">
            <div className="grid gap-1.5 border-t-[3px] border-[#cf390a]">
              {topics.map(({ question }, i) => (
                <button
                  key={question}
                  type="button"
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                  className={cn(
                    "group flex min-h-12 items-center gap-4 rounded-card border px-[11px] text-left font-bold leading-tight transition-colors md:min-h-[62px] md:px-[18px] md:text-lg md:leading-tight",
                    i === 0 && "rounded-t-none",
                    i === active
                      ? "border-[#092c42] bg-[#092c42] text-white"
                      : "border-[#d9e1e5] bg-white hover:border-brand",
                  )}
                >
                  <small className={cn("text-[13px]", i === active ? "text-[#ff986e]" : "text-brand-dark")}>
                    0{i + 1}
                  </small>
                  {question}
                  <Icon
                    name="arrowRight"
                    className="ml-auto size-[18px] shrink-0 transition-transform group-hover:translate-x-1"
                  />
                </button>
              ))}
            </div>
            <aside
              ref={answer}
              aria-live="polite"
              className="rounded-card border border-[#cedde2] bg-[#f0f5f7] p-4 pt-5 md:min-h-[363px] md:p-6"
            >
              <m.div
                key={active}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <Eyebrow className="md:mt-2">{topic.label}</Eyebrow>
                <h3 className="mb-3.5 mt-2.5 text-[23px] font-bold leading-[1.22] tracking-[-0.035em]">
                  {topic.title}
                </h3>
                <ArrowLinks links={topic.links} />
              </m.div>
            </aside>
          </Reveal>
          <p className="flex min-h-[42px] flex-wrap items-center gap-x-3 pt-1 text-[15px] leading-[1.55] text-[#344e60]">
            Need help with the choice?
            <TextLink href={routes.contact} className="text-[15px]!">
              Contact the team →
            </TextLink>
          </p>
        </div>
      </section>
    </>
  );
}
