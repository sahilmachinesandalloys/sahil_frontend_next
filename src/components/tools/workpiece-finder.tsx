"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { EnquiryButton } from "@/components/enquiry/enquiry-button";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Collapse } from "@/components/ui/collapse";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { Select } from "@/components/ui/select";
import { TextLink, textLinkClass } from "@/components/ui/text-link";
import { requirements, workpieces, type Operation } from "@/data/workpieces";
import { useOperationSearch, type OperationChoice } from "@/hooks/use-operation-search";
import { useSpecs } from "@/hooks/use-specs";
import { writeAddress } from "@/lib/address";
import { cn } from "@/lib/cn";
import type { SpecList } from "@/lib/compare";
import { routes } from "@/lib/routes";
import { findCandidates } from "@/lib/workpiece-fit";
import { clearJob, jobLines, saveJob, type WorkpieceJob } from "@/lib/workpiece-job";
import type { ToolModel } from "@/types/catalogue";
import { CandidateCard } from "./candidate-card";
import { OperationFields } from "./operation-fields";
import { WorkpieceTiles } from "./workpiece-tiles";

const SHORT = 3;
const label = "block text-[14.9px] font-bold leading-[1.3]";

/** Place in the list named in the address, e.g. "2-0" for the third workpiece and its first operation. */
const readChoice = (text: string | null) => {
  const [part, operation = 0] = (text ?? "").split("-").map(Number);
  if (!text || !workpieces[part]) return { part: 0, operation: 0 };
  return { part, operation: workpieces[part].operations[operation] ? operation : 0 };
};

/** The same operation with the table diameter in place of the turning diameter. */
const byTableDiameter = (operation: Operation): Operation => ({
  ...operation,
  requirements: operation.requirements.map((id) => (id === "diameter" ? "table" : id)),
});

interface WorkpieceFinderProps {
  models: ToolModel[];
  families: { id: string; name: string; href: string }[];
  /** Specifications for the first list, so it is there before the rest has loaded. */
  startSpecs: Record<string, SpecList>;
}

/** Workpiece, operation and dimensions on the left, the machines that reach them on the right. */
export function WorkpieceFinder({ models, families, startSpecs }: WorkpieceFinderProps) {
  const params = useSearchParams();
  const [place, setPlace] = useState(() => readChoice(params.get("choice") ?? params.get("part")));
  const [values, setValues] = useState(() => params.get("need")?.split(",") ?? []);
  const [byTable, setByTable] = useState(params.get("by") === "table");
  const [more, setMore] = useState(false);
  /** The longer list is built the first time it is opened. */
  const [longList, setLongList] = useState(false);
  const [searching, setSearching] = useState(false);
  const search = useOperationSearch();
  const fields = useRef<HTMLDivElement>(null);
  const result = useRef<HTMLElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const id = useId();

  const part = workpieces[place.part];
  const listedOperation = part.operations[place.operation];
  const hasDiameter = listedOperation.requirements.includes("diameter");
  const operation = byTable ? byTableDiameter(listedOperation) : listedOperation;
  // The first list comes with the page. The rest is downloaded for another operation.
  const listed = models.filter(({ familyId }) => operation.families.includes(familyId));
  const { ready, withSpecs } = useSpecs(listed.some(({ id }) => !startSpecs[id]));
  const specsOf = (model: ToolModel): SpecList =>
    ready ? withSpecs(model as never).specs.map(({ label, value }) => [label, value]) : (startSpecs[model.id] ?? []);

  const wrong = values.some((value) => value !== "" && !(Number(value) > 0));
  const candidates = wrong ? [] : findCandidates(models, operation, values, specsOf);
  const familyOf = (familyId: string) => families.find((family) => family.id === familyId)!;

  const choose = (next: { part: number; operation: number }) => {
    setPlace({ part: next.part, operation: next.operation });
    setValues([]);
    setByTable(false);
    setMore(false);
    clearJob();
  };

  const job: WorkpieceJob = {
    part: part.name,
    operation: operation.name,
    sizes: operation.requirements.flatMap((name, i) => (values[i] ? [{ id: name, value: values[i] }] : [])),
  };
  const entered = values.some(Boolean);

  // Back returns to the same choice, and the next pages know the job.
  useEffect(() => {
    writeAddress({
      choice: place.part || place.operation ? `${place.part}-${place.operation}` : "",
      need: values.some(Boolean) ? values.join(",") : "",
      by: byTable ? "table" : "",
      part: "",
    });
    if (entered) saveJob(job);
    // `job` is made from these values.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [place, values, byTable]);

  const clear = () => {
    setValues([]);
    clearJob();
  };

  const focusDimensions = () => fields.current?.querySelector("input")?.focus({ preventScroll: true });

  const brief = [...jobLines(job), "Please check the complete setup and advise on machine selection."].join("\n");

  const picked =
    search.found.find((item) => item.part === place.part && item.operation === place.operation) ?? search.found[0];
  const [chosen, setChosen] = useState<OperationChoice | null>(null);
  const choice = search.found.find((item) => item.label === chosen?.label) ?? picked;

  const card = (candidate: (typeof candidates)[number]) => (
    <CandidateCard
      candidate={candidate}
      operation={operation}
      familyHref={familyOf(candidate.model.familyId).href}
      brief={brief}
    />
  );

  return (
    <>
      <div className="overflow-hidden rounded-t-card border-b border-[#ccdae1] bg-[#f1f6f9] px-5 py-1">
        <button
          type="button"
          aria-expanded={searching}
          aria-controls={`${id}-search`}
          onClick={() => setSearching(!searching)}
          className="flex min-h-11 w-full flex-wrap items-center gap-x-2.5 text-left text-[15px] font-bold leading-[1.45] text-[#133549] hover:text-brand-dark"
        >
          <Icon
            name="plus"
            className={cn("size-3.5 text-brand transition-transform duration-500", searching && "rotate-[225deg]")}
          />
          Search by part or operation
          <span role="status" className="text-sm font-semibold text-[#466173] max-md:basis-full max-md:pl-6">
            {search.count}
          </span>
        </button>
        <Collapse open={searching} id={`${id}-search`}>
          <OperationFields
            search={search}
            choice={choice}
            onChoose={setChosen}
            className="py-1 md:grid-cols-[1fr_1.74fr]"
          >
            <Button
              className="min-h-11 px-4!"
              iconAfter="arrowRight"
              onClick={() => {
                if (!choice) return;
                choose(choice);
                setChosen(null);
                fields.current?.scrollIntoView({ behavior: "smooth", block: "center" });
                requestAnimationFrame(focusDimensions);
              }}
            >
              Use selection
            </Button>
          </OperationFields>
        </Collapse>
      </div>

      <WorkpieceTiles
        chosen={place.part}
        onChoose={(next) => {
          if (next !== place.part) choose({ part: next, operation: 0 });
          document.getElementById(`${id}-operation`)?.focus({ preventScroll: true });
        }}
      />

      <div className="grid items-start gap-[18px] md:grid-cols-[1fr_1.88fr] md:gap-7">
        <div className="overflow-hidden rounded-card border border-[#d3dfe3] bg-[#f1f5f6]">
          <h2 className="bg-[#092638] px-5 py-3.5 text-[17px] font-bold leading-[1.2] text-white">
            02&ensp;Operation &amp; dimensions
          </h2>
          <form
            noValidate
            onSubmit={(event: FormEvent) => {
              event.preventDefault();
              result.current?.scrollIntoView({ behavior: "smooth" });
              heading.current?.focus({ preventScroll: true });
            }}
            className="px-3.5 py-3.5 md:px-5 md:py-4 [&_select]:mt-1.5 [&_select]:min-h-[42px] [&_select]:text-base [&_select]:font-normal [&_svg]:mt-[3px]"
          >
            <label className={cn(label, "mb-3.5")}>
              Workpiece
              <Select
                value={place.part}
                onChange={(event) => choose({ part: Number(event.target.value), operation: 0 })}
              >
                {workpieces.map(({ name }, i) => (
                  <option key={name} value={i}>
                    {name}
                  </option>
                ))}
              </Select>
            </label>
            <label className={cn(label, "mb-3.5")}>
              Operation
              <Select
                id={`${id}-operation`}
                value={place.operation}
                onChange={(event) => choose({ part: place.part, operation: Number(event.target.value) })}
              >
                {part.operations.map(({ name }, i) => (
                  <option key={name} value={i}>
                    {name}
                  </option>
                ))}
              </Select>
            </label>
            {part.operations.length > 1 && (
              <div role="group" aria-label="Available operations" className="mb-1.5 flex flex-wrap gap-[5px]">
                {part.operations.map(({ name }, i) => (
                  <button
                    key={name}
                    type="button"
                    aria-pressed={i === place.operation}
                    onClick={() => {
                      choose({ part: place.part, operation: i });
                      requestAnimationFrame(focusDimensions);
                    }}
                    className={cn(
                      "min-h-11 rounded-sm border px-[11px] py-2 text-[13px] font-semibold leading-tight transition-colors md:min-h-[38px]",
                      i === place.operation
                        ? "border-[#092638] bg-[#092638] text-white shadow-[inset_0_-3px_0_#e24f18]"
                        : "border-[#c6d6dd] bg-white hover:border-ink",
                    )}
                  >
                    {name}
                  </button>
                ))}
              </div>
            )}
            <div ref={fields} className="grid grid-cols-2 items-end gap-x-3.5">
              {operation.requirements.map((name, i) => (
                <label key={name} className={cn(label, "mb-3.5 max-md:text-[13.9px]")}>
                  {requirements[name].label} <span className="font-normal">({requirements[name].unit})</span>
                  <input
                    type="number"
                    inputMode="decimal"
                    min="0.001"
                    step="any"
                    placeholder="Any"
                    value={values[i] ?? ""}
                    aria-invalid={Boolean(values[i]) && !(Number(values[i]) > 0)}
                    onChange={(event) =>
                      setValues(
                        operation.requirements.map((_, k) => (k === i ? event.target.value : (values[k] ?? ""))),
                      )
                    }
                    className="mt-1.5 h-[42px] w-full rounded-sm border border-[#a9bdc9] bg-white px-2.5 text-base font-normal placeholder:text-body aria-invalid:border-[#b42318]"
                  />
                </label>
              ))}
            </div>
            <div className="flex flex-wrap gap-x-5 [&>*]:min-h-[42px] [&>*]:text-[14.5px]!">
              <button type="button" className={textLinkClass} onClick={() => setValues(operation.example.map(String))}>
                Try example
              </button>
              <button type="button" className={textLinkClass} onClick={clear}>
                Clear dimensions
              </button>
              {hasDiameter && byTable && (
                <button type="button" className={textLinkClass} onClick={() => setByTable(false)}>
                  Use turning diameter
                </button>
              )}
            </div>
            <Button type="submit" className="mt-3 w-full">
              View shortlist
            </Button>
          </form>
          <div className="px-3.5 pb-4 pt-px md:px-5">
            <Eyebrow className="tracking-[0.115em] text-[#ae3c10]">Related machine families</Eyebrow>
            <ul>
              {[
                ...operation.families.map(familyOf),
                { id: "brief", name: "Prepare a machine brief", href: routes.machineBrief },
              ].map(({ id: key, name, href }) => (
                <li key={key}>
                  <Link
                    href={href}
                    onClick={() => key === "brief" && saveJob(job)}
                    className="flex min-h-9 items-center text-sm font-semibold leading-tight text-[#092638] hover:text-brand-dark hover:underline"
                  >
                    {name}&ensp;→
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <section ref={result} aria-labelledby={`${id}-result`} className="scroll-mt-24">
          <h2
            ref={heading}
            id={`${id}-result`}
            tabIndex={-1}
            aria-live="polite"
            className="mb-2 mt-1 text-[23px] font-bold leading-[1.085] tracking-[-0.035em] outline-none md:text-[clamp(23px,2vw,2.2rem)] md:leading-[1.085]"
          >
            {wrong
              ? "Check dimensions"
              : candidates.length
                ? `${candidates.length} candidate${candidates.length === 1 ? "" : "s"} for ${part.name.toLowerCase()}`
                : "Engineering review needed"}
          </h2>
          {wrong ? (
            <p>Use a positive number for each requirement or leave the field blank.</p>
          ) : (
            <>
              <p className="mb-2.5 max-w-[46rem] text-[15px] leading-[1.61] text-[#555958]">{part.advice}</p>
              <p className="mb-2.5 max-w-[636px] rounded-r-card border-l-[3px] border-[#de5026] bg-[#f5f5f3] px-3.5 py-[11px] text-sm leading-normal text-[#555958]">
                {candidates.length
                  ? "Preview specifications. Each limit is checked separately against the largest listed option. Engineering must confirm the combination."
                  : "No standard entry covers all the values entered. Ask our engineers to check other configurations."}
              </p>
              <RevealGroup key={`${place.part}-${place.operation}`} className="grid gap-2.5">
                {candidates.slice(0, SHORT).map((candidate) => (
                  <RevealItem key={candidate.model.id}>{card(candidate)}</RevealItem>
                ))}
              </RevealGroup>
              {candidates.length > SHORT && (
                <>
                  <Collapse open={more} id={`${id}-more`}>
                    <div className="grid gap-2.5 pt-2.5">
                      {longList &&
                        candidates
                          .slice(SHORT)
                          .map((candidate) => <div key={candidate.model.id}>{card(candidate)}</div>)}
                    </div>
                  </Collapse>
                  <button
                    type="button"
                    aria-expanded={more}
                    aria-controls={`${id}-more`}
                    onClick={() => {
                      setLongList(true);
                      setMore(!more);
                    }}
                    className="min-h-14 font-bold text-[#a52e13] hover:underline"
                  >
                    {more ? "Show less" : `Show ${candidates.length - SHORT} more`}
                  </button>
                </>
              )}
              <div className="mt-[22px] flex flex-wrap items-center gap-x-3.5 gap-y-[5px] md:gap-x-5">
                <EnquiryButton
                  kind="engineering"
                  variant="outline"
                  label="Ask engineering"
                  className="border-charcoal!"
                  context={`${familyOf(operation.families[0]).name} · ${part.name}`}
                  message={brief}
                />
                <TextLink href={routes.machines}>All machines</TextLink>
              </div>
            </>
          )}
        </section>
      </div>
    </>
  );
}
