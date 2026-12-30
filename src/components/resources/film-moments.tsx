"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";

interface FilmMomentsProps {
  /** Id of the video on the same page. */
  film: string;
  moments: { at: number; label: string }[];
}

/** Moments of a film. A click plays the video from there. */
export function FilmMoments({ film, moments }: FilmMomentsProps) {
  const [current, setCurrent] = useState(0);

  const play = (index: number) => {
    setCurrent(index);
    const video = document.getElementById(film);
    if (!(video instanceof HTMLVideoElement)) return;
    video.currentTime = moments[index].at;
    video.scrollIntoView({ behavior: "smooth", block: "center" });
    // Some browsers refuse to start a video. The visitor can still press play.
    video.play().catch(() => {});
  };

  return (
    <ul className="mb-[26px] mt-[18px]">
      {moments.map(({ at, label }, i) => (
        <li key={at} className="border-t border-[#d7dbdb]">
          <button
            type="button"
            aria-current={i === current}
            onClick={() => play(i)}
            className={cn(
              "flex min-h-12 w-full items-center gap-4 px-2.5 py-3 text-left leading-[1.34] transition",
              i === current
                ? "bg-[#fff4ef] text-[#98300e] shadow-[inset_3px_0_0_#be3c15]"
                : "text-charcoal hover:bg-mist",
            )}
          >
            <strong className="text-[13.4px] tracking-[-0.012em] text-brand-dark">{at.toFixed(1)} s</strong>
            {label}
            <Icon name="play" className="ml-auto size-3.5 fill-current" />
          </button>
        </li>
      ))}
    </ul>
  );
}
