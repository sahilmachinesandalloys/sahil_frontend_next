"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import type { Quiz } from "@/types/article";

/** One question at the end of a lesson. */
export function ArticleQuiz({ question, options, answer, reason }: Quiz) {
  const [chosen, setChosen] = useState<string>();

  return (
    <div>
      <h3 className="my-2 text-balance text-[clamp(1.28rem,2vw,1.6rem)] font-bold leading-[1.22] tracking-[-0.031em] text-charcoal">
        {question}
      </h3>
      <div className="mt-[18px] flex flex-col gap-2 md:flex-row md:flex-wrap">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={chosen === option}
            onClick={() => setChosen(option)}
            className={cn(
              "min-h-[42px] rounded-sm border px-3.5 py-2.5 text-left text-[14.4px] font-bold leading-[1.38] tracking-[-0.012em] transition-colors md:px-[21px] md:text-[15px]",
              chosen === option
                ? "border-charcoal bg-charcoal text-white"
                : "border-[#8e9da7] hover:border-ink hover:bg-white",
            )}
          >
            {option}
          </button>
        ))}
      </div>
      <p role="status" className="text-base leading-[1.68] text-[#1c2022] [&:not(:empty)]:mt-[18px]">
        {chosen && `${chosen === answer ? "Correct" : "Try again"}. ${reason}`}
      </p>
    </div>
  );
}
