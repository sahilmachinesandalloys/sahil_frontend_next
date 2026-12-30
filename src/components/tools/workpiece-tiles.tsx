"use client";

import Image from "next/image";
import { useState } from "react";
import * as m from "motion/react-m";
import { StepButtons } from "@/components/ui/step-buttons";
import { workpieces } from "@/data/workpieces";
import { cn } from "@/lib/cn";

const SIZE = 6;
const last = Math.ceil(workpieces.length / SIZE) - 1;

/** Workpieces with their photo, six at a time. Follows the chosen one. */
export function WorkpieceTiles({ chosen, onChoose }: { chosen: number; onChoose: (part: number) => void }) {
  const [place, setPlace] = useState({ chosen, page: Math.floor(chosen / SIZE), direction: 1 });
  // A workpiece chosen elsewhere on the page brings its own group into view.
  const { page, direction } =
    place.chosen === chosen ? place : { page: Math.floor(chosen / SIZE), direction: chosen > place.chosen ? 1 : -1 };
  const first = page * SIZE;

  return (
    <div className="mb-5 border-t border-[#d3dfe3]">
      <div className="flex items-center gap-[5px] py-2.5 text-[#092638] md:gap-2.5">
        <h2 className="mr-auto text-sm font-bold leading-[1.2] md:text-[17px] md:leading-[1.2]">
          01&ensp;Choose your workpiece
        </h2>
        <span aria-live="polite" className="text-xs text-[#425b69] md:text-[13px]">
          {first + 1}–{Math.min(first + SIZE, workpieces.length)} of {workpieces.length}
        </span>
        <StepButtons
          label="workpieces"
          atStart={false}
          atEnd={false}
          onStep={(step) =>
            setPlace({ chosen, page: page + step < 0 ? last : page + step > last ? 0 : page + step, direction: step })
          }
        />
      </div>
      <m.ul
        key={page}
        initial={{ opacity: 0, x: direction * 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="grid grid-cols-2 gap-1.5 md:grid-cols-3 md:gap-[9px] xl:grid-cols-6"
      >
        {workpieces.slice(first, first + SIZE).map(({ name, image }, i) => {
          const active = first + i === chosen;
          return (
            <li key={name}>
              <button
                type="button"
                aria-pressed={active}
                onClick={() => onChoose(first + i)}
                className={cn(
                  "group flex h-full min-h-[53px] w-full items-stretch gap-1.5 overflow-hidden rounded-card border text-left text-[13px] font-semibold leading-[1.24] transition md:min-h-16 md:gap-2.5 md:text-sm md:leading-[1.24]",
                  active
                    ? "border-[#092638] bg-[#092638] text-white shadow-[inset_0_-3px_0_#e24f18]"
                    : "border-[#c9d6db] bg-white text-[#092638] hover:border-brand",
                )}
              >
                <span className="relative w-[32%] shrink-0 overflow-hidden">
                  <Image
                    src={image}
                    alt=""
                    fill
                    sizes="120px"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </span>
                <span className="self-center py-1.5 pr-[5px]">{name}</span>
              </button>
            </li>
          );
        })}
      </m.ul>
    </div>
  );
}
