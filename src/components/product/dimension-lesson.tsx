"use client";

import { useState } from "react";
import { Reveal } from "@/components/motion/reveal";
import { AnimatedTitle } from "@/components/motion/animated-title";
import { Eyebrow } from "@/components/ui/eyebrow";
import { EnquiryButton } from "@/components/enquiry/enquiry-button";
import type { Lesson } from "@/data/lessons";

interface DimensionLessonProps {
  lesson: Lesson;
  code: string;
  context: string;
  focus: { label: string; question: string };
}

/** Short lesson with two sizes to fill in, such as the length of a cut and the travel it needs. */
export function DimensionLesson({ lesson, code, context, focus }: DimensionLessonProps) {
  const [first, setFirst] = useState(String(lesson.first.example));
  const [second, setSecond] = useState(String(lesson.second.example));
  const size = Math.max(0, Number(first) || 0);
  const total = size + Math.max(0, Number(second) || 0) * lesson.times;

  const fields = [
    [`${lesson.first.label} (mm)`, first, setFirst],
    [`${lesson.second.label} (mm)`, second, setSecond],
  ] as const;

  return (
    <section id="academy" className="wrap">
      <div className="grid items-center gap-[max(22px,3vw)] border-t border-[#d9e3e8] py-[max(25px,2.75vw)] md:grid-cols-2">
        <Reveal from="left">
          <Eyebrow>CNC Academy / {code}</Eyebrow>
          <AnimatedTitle
            text={lesson.title}
            className="mt-1.5 text-[clamp(26px,2.32vw,2.6rem)] font-bold leading-[1.15] tracking-[-0.04em] text-[#0b2b3e]"
          />
          <p className="mb-[9px] mt-5 leading-[1.52] text-[#3a5264]">{lesson.text}</p>
          <EnquiryButton
            kind="engineering"
            label="Discuss these dimensions →"
            className="min-h-[42px] text-[15px] font-bold text-[#b3390a] underline-offset-4 hover:underline"
            context={context}
            message={[
              `${code} — ${focus.label}`,
              `${lesson.first.label} ${size} mm`,
              `${lesson.second.label} ${second || 0} mm`,
              `${lesson.result} ${total.toLocaleString("en-IN")} mm`,
              focus.question,
            ].join("\n")}
          />
        </Reveal>
        <Reveal from="right" className="rounded-card bg-[#0a293e] p-4 text-white md:p-[22px]">
          <p className="text-[13px] font-bold uppercase leading-[1.4] tracking-[0.1em] text-[#ff9c72]">
            Editable example / mm
          </p>
          <div className="my-4 grid grid-cols-2 gap-3">
            {fields.map(([label, value, change]) => (
              <label key={label} className="pb-1.5 text-sm font-bold leading-[1.55]">
                {label}
                <input
                  type="number"
                  min={0}
                  inputMode="numeric"
                  value={value}
                  onChange={(event) => change(event.target.value)}
                  className="mt-[5px] block h-[47px] w-full rounded-[3px] bg-white px-3 text-base font-normal text-ink"
                />
              </label>
            ))}
          </div>
          <div aria-hidden="true" className="flex h-2.5 overflow-hidden rounded-[2px] bg-white/20">
            <span
              style={{ width: total ? `${(size / total) * 100}%` : 0 }}
              className="bg-[#7fd0d6] transition-[width] duration-500"
            />
            <span className="flex-1 bg-[#f2814f]" />
          </div>
          <p aria-live="polite" className="my-3 text-[17px] font-bold leading-[1.4]">
            {lesson.result} {total.toLocaleString("en-IN")} mm
          </p>
          <p className="text-[13px] leading-[1.4] text-[#cee0ed]">
            Example only. Confirm the actual setup with Engineering.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
