"use client";

import * as m from "motion/react-m";
import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";
import { ScrollButton } from "@/components/resources/scroll-button";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { deskKinds, deskMachines, sampleRequests, type DeskRequest } from "@/data/service-desk";
import { cn } from "@/lib/cn";
import { RequestForm } from "./request-form";
import { RequestTimeline } from "./request-timeline";

const ALL = -1;
const stagesOf = (request: DeskRequest) => deskKinds[request.kind].stages;
const isOpen = (request: DeskRequest) => request.stage < stagesOf(request).length - 1;
const reference = (request: DeskRequest) => `DEMO-${request.id}`;

/** Box that can be chosen: a red edge marks the current one. */
const box = (active: boolean) =>
  cn(
    "rounded-card border text-left transition duration-300 hover:border-[#a52e13]",
    active ? "border-[#a52e13] bg-[#f5f5f3] shadow-[inset_3px_0_0_#a52e13]" : "border-[#dedfdd] bg-white",
  );

/**
 * Demo of a service desk: sample machines, their requests and the steps of each request.
 * Nothing is sent or saved. `children` is shown between the banner and the desk.
 */
export function ServiceDesk({ children }: { children: ReactNode }) {
  const [requests, setRequests] = useState(sampleRequests);
  const [machine, setMachine] = useState(ALL);
  const [activeId, setActiveId] = useState(sampleRequests[0].id);
  const [creating, setCreating] = useState(false);
  const [status, setStatus] = useState("");
  const title = useRef<HTMLHeadingElement>(null);

  const active = requests.find(({ id }) => id === activeId)!;
  const shown = requests.filter((request) => machine === ALL || request.machine === machine);
  const openCount = (index: number) =>
    requests.filter((request) => isOpen(request) && (index === ALL || request.machine === index)).length;

  /** On a phone the details are below the list, so the page moves there. */
  const showDetails = () =>
    requestAnimationFrame(() => {
      title.current?.focus({ preventScroll: true });
      title.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

  const reset = () => {
    setRequests(sampleRequests);
    setMachine(ALL);
    setActiveId(sampleRequests[0].id);
    setCreating(false);
    setStatus("Demo restored");
  };

  const filter = (index: number) => {
    setMachine(index);
    setActiveId(requests.find((request) => index === ALL || request.machine === index)!.id);
    setCreating(false);
    setStatus(`${index === ALL ? "All machines" : deskMachines[index].code} selected`);
  };

  const startNew = () => {
    setCreating(true);
    showDetails();
  };

  const create = (values: Omit<DeskRequest, "id" | "stage">) => {
    const request = { ...values, id: Math.max(...requests.map(({ id }) => id)) + 1, stage: 0 };
    setRequests([request, ...requests]);
    setActiveId(request.id);
    if (machine !== ALL) setMachine(request.machine);
    setCreating(false);
    setStatus(`${reference(request)} created in this demo`);
    showDetails();
  };

  const step = () => {
    setRequests(requests.map((request) => (request === active ? { ...request, stage: request.stage + 1 } : request)));
    setStatus(`Simulation · ${stagesOf(active)[active.stage + 1].title}`);
  };

  return (
    <>
      <section className="relative isolate overflow-hidden bg-[linear-gradient(120deg,#052c56,#06283e)] text-white">
        <div className="absolute inset-y-0 right-0 -z-10 w-[54%] motion-safe:animate-rise max-md:hidden">
          <Image src="/images/menu/boring.jpg" alt="" fill preload sizes="54vw" className="object-cover" />
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(90deg,#06294a,#06294a66_35%,transparent_75%)]"
          />
        </div>
        <div className="wrap flex flex-wrap items-start justify-between gap-x-4 gap-y-2.5 py-[25px] md:items-center md:py-[52px]">
          <div className="max-md:w-full">
            <Eyebrow tone="sky" className="tracking-[0.13em] motion-safe:animate-rise">
              SURAJ CARE / Customer portal
            </Eyebrow>
            <h1 className="mt-3 overflow-hidden pb-1 text-[32px] font-bold leading-[1.085] tracking-[-0.049em] md:mt-3.5 md:text-5xl md:leading-[1.085]">
              <span className="block origin-bottom-left motion-safe:animate-line-up">Service & spare parts</span>
            </h1>
            <div className="mt-8 [animation-delay:200ms] motion-safe:animate-rise">
              <ScrollButton section="service-notes" down>
                Prepare a request
              </ScrollButton>
            </div>
          </div>
          <Button variant="azure" onClick={reset} className="border-white/80!">
            Reset demo
          </Button>
          <div className="w-full">
            <p className="max-w-[547px] text-pretty text-[15px] leading-[1.61] md:text-[17px]">
              Explore a sample fleet. Requests stay in this tab and clear on reload.
            </p>
          </div>
        </div>
      </section>

      <div id="service-notes" className="scroll-mt-28">
        {children}
      </div>

      <section id="desk" aria-label="Sample service desk" className="wrap scroll-mt-28 py-5 md:py-8">
        <p role="status" className="sr-only">
          {status}
        </p>
        <div
          role="group"
          aria-label="Filter requests by machine"
          className="grid grid-cols-2 gap-2 md:gap-3 lg:grid-cols-[250fr_384fr_384fr_384fr]"
        >
          {[ALL, ...deskMachines.keys()].map((index) => {
            const item = deskMachines[index];
            return (
              <button
                key={index}
                type="button"
                aria-pressed={machine === index}
                onClick={() => filter(index)}
                className={cn(
                  box(machine === index),
                  "flex min-h-[125px] flex-col justify-center gap-[5px] p-3 md:min-h-[108px] md:flex-row md:items-center md:justify-start md:gap-3 md:p-[15px]",
                )}
              >
                {item && (
                  <Image
                    src={item.image}
                    alt=""
                    width={196}
                    height={152}
                    className="h-[50px] w-[74px] object-contain mix-blend-multiply md:h-[76px] md:w-[98px]"
                  />
                )}
                <span>
                  <b className="block text-[14.7px] leading-[1.34] md:text-base md:leading-[1.34]">
                    {item?.code ?? "All machines"}
                  </b>
                  <span className="mt-[5px] block text-[12.6px] leading-normal text-[#555958] md:text-sm">
                    {item && `Unit 0${index + 1} · `}
                    {openCount(index)} open
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-5 grid items-start gap-7 md:mt-8 lg:grid-cols-[548fr_822fr] lg:gap-[70px]">
          <div>
            <div className="mb-3.5 flex min-h-11 items-center justify-between gap-3">
              <h2 className="text-[21.6px] font-bold leading-[1.085] tracking-[-0.035em] md:text-[28.8px]">Requests</h2>
              <button
                type="button"
                onClick={startNew}
                className="flex min-h-11 items-center gap-2 text-[14.4px] font-bold tracking-[-0.015em] text-brand-dark hover:underline md:gap-2.5 md:text-[15.4px]"
              >
                <Icon name="plus" /> New request
              </button>
            </div>
            <ul className="grid gap-2">
              {shown.map((request) => (
                <m.li
                  key={request.id}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <button
                    type="button"
                    aria-pressed={!creating && request === active}
                    onClick={() => {
                      setActiveId(request.id);
                      setCreating(false);
                      showDetails();
                    }}
                    className={cn(box(!creating && request === active), "grid w-full gap-[5px] px-[18px] py-3.5")}
                  >
                    <span className="text-sm leading-normal text-[#555958]">
                      {reference(request)} · {deskKinds[request.kind].name}
                    </span>
                    <b className="text-[17.6px] leading-[1.34]">{request.topic}</b>
                    <span className="text-[14.4px] leading-[1.34] text-[#555958]">
                      {deskMachines[request.machine].code} ·{" "}
                      <strong className="tracking-[-0.012em] text-[#175f5d]">
                        {stagesOf(request)[request.stage].title}
                      </strong>
                    </span>
                  </button>
                </m.li>
              ))}
            </ul>
          </div>

          <section
            aria-labelledby="desk-title"
            className="overflow-hidden rounded-card border border-[#dce0df] bg-white p-[18px] md:p-11"
          >
            <m.div
              key={creating ? "new" : active.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              {!creating && (
                <div className="mb-2.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-3.5 text-sm text-[#555958]">
                  {reference(active)} · {deskKinds[active.kind].name}
                  <b className="rounded-md bg-[#e1f3ee] px-2.5 py-[5px] text-[13.6px] leading-[1.55] text-[#13514f]">
                    {stagesOf(active)[active.stage].title}
                  </b>
                </div>
              )}
              <h2
                id="desk-title"
                ref={title}
                tabIndex={-1}
                className={cn(
                  "scroll-mt-40 text-[21.6px] font-bold leading-[1.085] tracking-[-0.035em] outline-none md:text-[28.8px]",
                  creating && "mb-3",
                )}
              >
                {creating ? "New demo request" : active.topic}
              </h2>
              {creating ? (
                <RequestForm machine={active.machine} onCreate={create} onCancel={() => setCreating(false)} />
              ) : (
                <RequestTimeline request={active} onStep={step} onNew={startNew} />
              )}
            </m.div>
          </section>
        </div>
      </section>
    </>
  );
}
