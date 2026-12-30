import * as m from "motion/react-m";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { TextLink } from "@/components/ui/text-link";
import { deskKinds, deskMachines, type DeskRequest } from "@/data/service-desk";
import { cn } from "@/lib/cn";

interface RequestTimelineProps {
  request: DeskRequest;
  onStep: () => void;
  onNew: () => void;
}

/** Steps of one sample request, with the current one explained. */
export function RequestTimeline({ request, onStep, onNew }: RequestTimelineProps) {
  const { stages } = deskKinds[request.kind];
  const machine = deskMachines[request.machine];
  const closed = request.stage === stages.length - 1;

  return (
    <>
      <div className="flex min-h-11 flex-wrap items-center gap-x-3.5 text-[14.9px] text-[#555958]">
        <TextLink href={machine.href}>{machine.code}</TextLink>
        Unit 0{request.machine + 1}
        {request.kind === 1 && ` · Quantity ${request.quantity}`}
      </div>
      <ol aria-label="Sample request history" className="mb-6 mt-5">
        {stages.map(({ title, text }, i) => {
          const done = i < request.stage;
          const current = i === request.stage;
          return (
            <li
              key={title}
              aria-current={current ? "step" : undefined}
              className="relative min-h-[51px] pb-[22px] pl-12 pt-1 last:pb-0"
            >
              {i < stages.length - 1 && (
                <span aria-hidden="true" className="absolute bottom-0 left-[15px] top-8 w-0.5 bg-[#dedfdd]">
                  <span
                    className={cn(
                      "block h-full origin-top bg-[#1b1c1b] transition-transform duration-700",
                      done ? "scale-y-100" : "scale-y-0",
                    )}
                  />
                </span>
              )}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute left-0 top-0 grid size-8 place-items-center rounded-full border text-[14.7px] transition-colors duration-500",
                  done
                    ? "border-[#1b1c1b] bg-[#1b1c1b] text-white"
                    : current
                      ? "border-[#a52e13] bg-[#a52e13] text-white"
                      : "border-[#ccd1d0] bg-white text-[#555958]",
                )}
              >
                {done ? <Icon name="check" className="size-[17px]" /> : i + 1}
              </span>
              <b className={cn("leading-[1.55]", current ? "text-[#a52e13]" : "text-[#555958]")}>{title}</b>
              {current && (
                <m.p
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="my-[5px] text-[15.4px] leading-[1.61] text-[#555958]"
                >
                  {text}
                </m.p>
              )}
            </li>
          );
        })}
      </ol>
      <Button variant="outline" onClick={closed ? onNew : onStep} className="border-[#1b1c1b]!">
        {closed ? "Create another request" : "Simulate next step"}
      </Button>
      <p className="mt-2.5 text-sm leading-normal text-[#555958]">This simulation sends nothing to Sahil Machines.</p>
    </>
  );
}
