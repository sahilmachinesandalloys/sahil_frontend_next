"use client";

import { useRef, useState } from "react";
import { Icon } from "@/components/ui/icon";
import type { Simulation } from "@/data/product-media";
import { cn } from "@/lib/cn";

const pad = (value: number) => String(value).padStart(2, "0");
const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${pad(Math.round(seconds % 60))}`;
const longClock = (seconds: number) => clock(seconds).padStart(5, "0");

/** Film with chapters and a transcript. The file downloads only when it is played. */
export function SimulationPlayer({ code, film }: { code: string; film: Simulation }) {
  const video = useRef<HTMLVideoElement>(null);
  const [time, setTime] = useState(0);
  const current = film.chapters.findLastIndex((chapter) => time >= chapter.time);

  const jump = (seconds: number) => {
    if (!video.current) return;
    video.current.currentTime = seconds;
    setTime(seconds);
    video.current.play().catch(() => video.current?.focus());
  };

  return (
    <div>
      <div className="grid overflow-hidden rounded-card border border-[#d8dcdb] bg-white text-[#222b2d] lg:grid-cols-[minmax(0,2.846fr)_minmax(286px,1fr)]">
        <video
          ref={video}
          controls
          playsInline
          preload="none"
          poster={film.poster}
          src={film.src}
          aria-label={`${code} · ${film.title} · ${film.seconds}-second 3D simulation`}
          onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
          className="aspect-video h-full w-full bg-mist object-cover"
        />
        <div className="flex flex-col">
          <div className="px-[18px] pb-[15px] pt-[18px] lg:px-[22px] lg:pb-[19px] lg:pt-6">
            <p className="whitespace-pre text-xs font-bold leading-[24.8px] tracking-[0.09em] text-[#aa3916]">
              {`${code}  /  ${longClock(film.seconds)}`}
            </p>
            <h3 className="mt-[7px] text-[clamp(1.25rem,1.42vw,1.5rem)] font-bold leading-[1.22] tracking-[-0.031em]">
              {film.title}
            </h3>
          </div>
          <div className="grid flex-1 sm:grid-cols-2 lg:grid-cols-1">
            {film.chapters.map((chapter, i) => {
              const active = i === current;
              return (
                <button
                  key={chapter.time}
                  type="button"
                  aria-current={active}
                  onClick={() => jump(chapter.time)}
                  className={cn(
                    "flex min-h-[46px] items-center gap-2.5 border-t border-[#e1e4e3] py-2.5 pl-[21px] pr-[19px] text-left text-sm font-bold hover:text-brand-dark focus-visible:-outline-offset-2",
                    active && "bg-[#fff5f0] text-[#a3310e] shadow-[inset_3px_0_0_#c74316]",
                  )}
                >
                  <Icon name="play" className={cn("size-[15px]", active && "fill-current")} />
                  {chapter.title}
                  <span className="ml-auto text-[13px] font-normal text-[#5d6667]">{clock(chapter.time)}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <details className="border-b border-[#ddd] text-[15px] text-[#2e3435]">
        <summary className="cursor-pointer list-none py-3.5 text-sm font-bold [&::-webkit-details-marker]:hidden">
          English transcript
        </summary>
        <div className="grid max-w-[42.6rem] gap-2 pb-4 leading-[1.4]">
          {film.transcript.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </details>
      <a
        href={film.src}
        download
        className="inline-flex min-h-11 items-center text-sm font-bold text-[#912d0c] underline underline-offset-2 hover:text-brand"
      >
        Save simulation MP4 · {film.seconds} sec
      </a>
      <p className="mt-3 text-[13px] text-[#555f60]">
        Illustrative preview. Machine specifications await Engineering approval.
      </p>
    </div>
  );
}
