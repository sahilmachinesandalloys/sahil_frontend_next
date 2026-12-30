"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useDeferredValue, useEffect, useState } from "react";
import { EnquiryButton } from "@/components/enquiry/enquiry-button";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Icon } from "@/components/ui/icon";
import { SearchInput } from "@/components/ui/search-input";
import { SectionHeading } from "@/components/ui/section-heading";
import { Select } from "@/components/ui/select";
import { textLinkClass } from "@/components/ui/text-link";
import type { CapacityField } from "@/data/capacity-fields";
import { readAddress, writeAddress } from "@/lib/address";
import { cn } from "@/lib/cn";
import { withCommas } from "@/lib/names";
import { findNames } from "@/lib/match";
import { largestNumber, splitUnit } from "@/lib/specs";
import type { MachineCardData } from "@/types/catalogue";
import { useCapacity } from "./capacity";
import { CompareTable } from "./compare-table";
import { ViewToggle, type View } from "./view-toggle";

const FIRST_ROWS = 8;
/** Widths of the value columns in a table with four of them. */
const FOUR = ["13.5%", "13.1%", "18.2%", "10.3%"];

interface RangeTableProps {
  /** Name of the category. */
  name: string;
  families: { id: string; name: string }[];
  columns: CapacityField[];
  /** Text of the link to the size fields. */
  filtersLabel?: string;
  /** Columns hold sizes, so the list can be sorted by them. */
  sortable?: boolean;
}

const specOf = (model: MachineCardData, label: string) => model.specs.find((spec) => spec.label === label);

/** Every model of a category in one table, with search, sorting and a two-model comparison. */
export function RangeTable({
  name,
  families,
  columns,
  filtersLabel = "Capacity filters",
  sortable = true,
}: RangeTableProps) {
  const { matching, total, minimums, clear } = useCapacity();
  const [query, setQuery] = useState("");
  const [familyId, setFamilyId] = useState("");
  const [sort, setSort] = useState("");
  const [view, setView] = useState<View>("list");
  const [all, setAll] = useState(false);
  const [picked, setPicked] = useState<string[]>([]);
  const [comparing, setComparing] = useState(false);
  const search = useDeferredValue(query.trim());
  // Search, family, order and chosen models are kept in the address, so Back brings them back.
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const asked = readAddress();
    setQuery(asked.get("q") ?? "");
    setFamilyId(families.some(({ id }) => id === asked.get("family")) ? asked.get("family")! : "");
    setSort(columns.some(({ spec }) => spec === asked.get("sort")) ? asked.get("sort")! : "");
    setView(asked.get("view") === "grid" ? "grid" : "list");
    setAll(asked.has("all"));
    setPicked(asked.get("compare")?.split(",") ?? []);
    setReady(true);
    // Only when the page opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (!ready) return;
    writeAddress({
      q: query,
      family: familyId,
      sort,
      view: view === "grid" ? "grid" : "",
      all: all ? "1" : "",
      compare: picked.join(","),
    });
  }, [ready, query, familyId, sort, view, all, picked]);

  const familyName = new Map(families.map((family) => [family.id, family.name]));

  const rows = findNames(
    matching.filter((model) => !familyId || model.familyId === familyId),
    (model) => `${model.code} ${model.title} ${familyName.get(model.familyId)}`,
    search,
  ).slice();
  if (sort) {
    const size = (model: MachineCardData) => largestNumber(specOf(model, sort)?.value) ?? Infinity;
    rows.sort((a, b) => size(a) - size(b));
  }
  /** Models with a missing or unconfirmed value are listed last, under a notice. */
  const unclear = (model: MachineCardData) =>
    columns.some(({ spec }) => {
      const found = specOf(model, spec);
      return !found || found.review;
    });
  rows.sort((a, b) => Number(unclear(a)) - Number(unclear(b)));
  const review = rows.filter(unclear).length;
  const shown = all ? rows : rows.slice(0, FIRST_ROWS);
  const groups = [
    { models: shown.filter((model) => !unclear(model)), notice: false },
    { models: shown.filter(unclear), notice: true },
  ].filter((group) => group.models.length > 0);
  const single = total === 1;
  const filtered = query !== "" || familyId !== "" || Object.values(minimums).some(Boolean);
  const pickedModels = matching.filter((model) => picked.includes(model.id));

  const toggle = (id: string) =>
    setPicked((list) => (list.includes(id) ? list.filter((item) => item !== id) : [...list.slice(-1), id]));

  const value = (model: MachineCardData, column: CapacityField) => {
    const spec = specOf(model, column.spec);
    if (!spec || spec.review)
      return <strong className="text-[12.5px] text-[#9f4902]">{spec ? "Review" : "Ask"}</strong>;
    const { value, unit } = splitUnit(spec.value);
    return (
      <>
        <strong className="tracking-[-0.022em] max-md:text-[13px]">{column.unit ? withCommas(value) : value}</strong>
        {column.unit ? <span className="ml-0.5 text-xs text-body">{unit}</span> : unit && <strong> {unit}</strong>}
      </>
    );
  };

  /** Family name, with a note when the photo shows a similar machine. */
  const familyOf = (model: MachineCardData) => {
    const similar =
      !model.photoNote.endsWith("Catalogue image") && /reference|series|illustration/i.test(model.photoNote);
    return `${familyName.get(model.familyId)}${similar ? " · Series photo" : ""}`;
  };

  const actions = (model: MachineCardData) => (
    <>
      {!single && (
        <label className="flex min-h-11 cursor-pointer items-center gap-1.5 text-[13px] text-[#36454c] max-md:min-h-8 max-md:flex-1 md:text-[12.5px]">
          <input
            type="checkbox"
            checked={picked.includes(model.id)}
            onChange={() => toggle(model.id)}
            aria-label={`Compare ${model.code}`}
            className="size-4 accent-brand"
          />
          Compare
        </label>
      )}
      <EnquiryButton
        kind="engineering"
        label="Enquire"
        ariaLabel={`Enquire about ${model.code}`}
        className="min-h-11 text-[13px] font-bold text-brand-dark hover:underline max-md:min-h-8"
        context={`${familyName.get(model.familyId)} · ${model.code}`}
        message={`Please review ${model.code} for my workpiece.`}
      />
      <Link
        href={model.href}
        aria-label={`Open ${model.code}`}
        className="grid size-8 place-items-center rounded-full bg-[#eef2f3] transition-colors hover:bg-navy hover:text-white"
      >
        <Icon name="arrowRight" className="size-[1.1rem]" />
      </Link>
    </>
  );

  const notice = (
    <p className="flex flex-wrap gap-x-2.5 bg-[#fff2e8] p-3 text-[13px] leading-normal text-[#834411] max-md:rounded-card md:px-[17px] md:py-[15px] md:text-sm md:leading-[1.5]">
      <strong>Engineering review required</strong> Some capacities are unverified. These entries are not confirmed
      matches.
    </p>
  );

  return (
    <section id="range" className="section-y bg-[#f2f5f6]">
      <div className="wrap">
        <SectionHeading
          eyebrow="Model comparison"
          title="Complete model range"
          align="end"
          eyebrowClassName="mb-0! max-md:hidden"
          className="mb-4"
        >
          <button
            type="button"
            onClick={() => document.getElementById("finder")?.scrollIntoView({ behavior: "smooth", block: "center" })}
            className={cn(textLinkClass, "text-xs! md:text-sm!")}
          >
            <Icon name="tune" className="size-[1.1rem]" /> {filtersLabel}
          </button>
        </SectionHeading>
        <div
          className={cn(
            "grid gap-1.5 md:gap-3",
            single
              ? "md:grid-cols-[2fr_1fr]"
              : sortable
                ? "grid-cols-[1fr_1fr_auto] md:grid-cols-[2fr_1fr_1fr_auto]"
                : "grid-cols-[1fr_auto] md:grid-cols-[2fr_1fr_auto]",
            "[&_input]:min-h-[43px] md:[&_input]:min-h-[47px] [&_select]:min-h-[43px] md:[&_select]:min-h-[47px] md:[&_:is(input,select)]:text-sm",
          )}
        >
          <SearchInput
            label="Search this range"
            placeholder="Search a model or family"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="max-md:col-span-full"
          />
          <Select aria-label="Family" value={familyId} onChange={(event) => setFamilyId(event.target.value)}>
            <option value="">All families</option>
            {families.map((family) => (
              <option key={family.id} value={family.id}>
                {family.name}
              </option>
            ))}
          </Select>
          {sortable && !single && (
            <Select aria-label="Sort by" value={sort} onChange={(event) => setSort(event.target.value)}>
              <option value="">Catalogue order</option>
              {columns.map((column) => (
                <option key={column.spec} value={column.spec}>
                  {column.label}
                </option>
              ))}
            </Select>
          )}
          {!single && <ViewToggle listFirst view={view} onChange={setView} />}
        </div>
        <div className="mb-[13px] mt-[13px] flex min-h-[27px] items-center justify-between gap-4 text-xs text-[#374950] md:mb-3.5 md:mt-[18px] md:text-[13.5px]">
          <p role="status">
            {rows.length} of {total} entries{review > 0 && ` · ${review} for review`}
          </p>
          <button
            type="button"
            disabled={!filtered}
            onClick={() => {
              setQuery("");
              setFamilyId("");
              clear();
            }}
            className="text-xs font-bold text-brand-dark hover:underline md:text-[13px]"
          >
            Clear all filters
          </button>
        </div>

        {rows.length === 0 ? (
          <p className="rounded-card border border-line bg-white p-6 text-body">
            No model matches these requirements. Clear the filters, or ask Engineering about a custom machine.
          </p>
        ) : view === "grid" ? (
          <div key={shown.length} className="grid gap-3.5">
            {groups.map(({ models, notice: flagged }) => (
              <Fragment key={String(flagged)}>
                {flagged && notice}
                <RevealGroup className="grid grid-cols-2 gap-2.5 md:gap-3.5 lg:grid-cols-4">
                  {models.map((model) => (
                    <RevealItem key={model.id} from="tilt">
                      <article className="flex h-full flex-col overflow-hidden rounded-card border border-[#cedde2] bg-white p-3 md:p-4">
                        <Link href={model.href} className="group block">
                          <span className="relative mb-3 block aspect-[3/2]">
                            <Image
                              src={model.photo}
                              alt=""
                              fill
                              sizes="(min-width: 1024px) 22vw, 45vw"
                              className="object-contain"
                            />
                          </span>
                          <span className="block text-xs text-body">{familyName.get(model.familyId)}</span>
                          <strong className="text-lg tracking-[-0.03em] group-hover:text-brand-dark">
                            {model.code}
                          </strong>
                        </Link>
                        <dl className="mt-2 divide-y divide-line border-y border-line text-sm">
                          {columns.map((column) => (
                            <div key={column.spec} className="py-2">
                              <dt className="text-xs text-body">{column.label}</dt>
                              <dd>{value(model, column)}</dd>
                            </div>
                          ))}
                        </dl>
                        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 pt-1.5 text-sm">
                          {actions(model)}
                        </div>
                      </article>
                    </RevealItem>
                  ))}
                </RevealGroup>
              </Fragment>
            ))}
          </div>
        ) : (
          <>
            <div className="grid gap-3 md:hidden">
              {groups.map(({ models, notice: flagged }) => (
                <Fragment key={String(flagged)}>
                  {flagged && notice}
                  <ul className="grid gap-3 md:hidden">
                    {models.map((model) => (
                      <li
                        key={model.id}
                        className="rounded-card border border-[#d8e0e2] bg-white px-4 pb-[11px] pt-[13px]"
                      >
                        <Link href={model.href} className="mb-[11px] flex items-center gap-4">
                          <Image
                            src={model.image}
                            alt=""
                            width={72}
                            height={60}
                            className="h-[60px] w-[72px] object-contain"
                          />
                          <span>
                            <span className="block pb-1 text-xs leading-normal text-[#53636c]">{familyOf(model)}</span>
                            <strong className="block text-lg leading-[1.28] tracking-[-0.035em]">{model.code}</strong>
                          </span>
                        </Link>
                        <dl className="grid grid-cols-[1.25fr_1fr] gap-x-4">
                          {columns.map((column) => (
                            <div
                              key={column.spec}
                              className="border-t border-[#e3e8ea] py-[12.5px] text-[13px] leading-[1.55]"
                            >
                              <dt className="mb-0.5 text-[11.5px] text-[#53636c]">{column.label}</dt>
                              <dd>{value(model, column)}</dd>
                            </div>
                          ))}
                        </dl>
                        <div className="flex items-center justify-between gap-6 border-t border-[#e3e8ea] pt-2">
                          {actions(model)}
                        </div>
                      </li>
                    ))}
                  </ul>
                </Fragment>
              ))}
            </div>
            <div className="grid gap-5 max-md:hidden">
              {groups.map(({ models, notice: flagged }) => (
                <Reveal
                  key={String(flagged)}
                  className="relative overflow-x-auto rounded-card border border-[#d9e0e3] bg-white"
                >
                  {flagged && notice}
                  <table className="w-full min-w-[54rem] text-left">
                    <thead className="bg-[#202e35] text-[12.25px] text-[#d9e3e7]">
                      <tr>
                        <th scope="col" className="w-[24.9%] py-3 pl-[21px] leading-[1.6]">
                          Machine / family
                        </th>
                        {columns.map((column, i) => (
                          <th
                            key={column.spec}
                            scope="col"
                            style={{ width: columns.length === FOUR.length ? FOUR[i] : undefined }}
                          >
                            {column.label}
                          </th>
                        ))}
                        <th scope="col" className="w-[20%] pr-[21px] text-right">
                          {single ? "Enquiry" : "Select two to compare"}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#d9e0e3]">
                      {models.map((model) => (
                        <tr key={model.id} className="h-[68px] transition-colors hover:bg-mist">
                          <th scope="row" className="pl-[21px] pr-3 font-normal">
                            <Link href={model.href} className="flex items-center gap-[15px] hover:text-brand-dark">
                              <Image
                                src={model.image}
                                alt=""
                                width={85}
                                height={63}
                                className="h-[63px] w-[85px] shrink-0 object-contain"
                              />
                              <span>
                                <span className="block pb-1 text-xs leading-normal text-[#53636c]">
                                  {familyOf(model)}
                                </span>
                                <strong className="block text-lg leading-[1.28] tracking-[-0.035em]">
                                  {model.code}
                                </strong>
                              </span>
                            </Link>
                          </th>
                          {columns.map((column) => (
                            <td key={column.spec} className="pr-3">
                              {value(model, column)}
                            </td>
                          ))}
                          <td className="pr-[21px]">
                            <span className={cn("flex items-center gap-2", single ? "justify-end" : "justify-between")}>
                              {actions(model)}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </Reveal>
              ))}
            </div>
          </>
        )}

        {(rows.length > FIRST_ROWS || pickedModels.length > 0) && (
          <div className="mt-[22px] flex flex-wrap items-center justify-center gap-3">
            {rows.length > FIRST_ROWS && (
              <Button
                variant="outline"
                aria-expanded={all}
                onClick={() => setAll(!all)}
                className="min-h-[46px]! border-[#9fabb1]! text-sm!"
              >
                {all ? "Show fewer" : `Show all ${rows.length} entries`}
                <Icon name="chevronDown" className={all ? "size-4 rotate-180" : "size-4"} />
              </Button>
            )}
            {pickedModels.length > 0 && (
              <Button
                variant="navy"
                icon="compare"
                disabled={pickedModels.length < 2}
                onClick={() => setComparing(true)}
              >
                {pickedModels.length < 2
                  ? "Select one more to compare"
                  : `Compare ${pickedModels.map((m) => m.code).join(" and ")}`}
              </Button>
            )}
          </div>
        )}
        <div className="mt-[22px] flex flex-wrap items-center justify-between gap-x-6 gap-y-3.5">
          <p className="max-w-[741px] text-xs leading-[1.55] text-[#53636c] md:text-[13.5px]">
            Use these figures for initial selection. Capacity depends on the build, tooling and workholding. Ask
            Engineering about values marked “Review” or “Ask”.
          </p>
          <EnquiryButton
            kind="engineering"
            className={cn(textLinkClass, "text-sm!")}
            context={name}
            label={
              <>
                Ask an engineer <Icon name="arrowRight" className="size-[1.1rem]" />
              </>
            }
          />
        </div>
      </div>
      {comparing && (
        <Dialog title="Compare models" size="lg" onClose={() => setComparing(false)}>
          <div className="p-5">
            <CompareTable models={pickedModels} />
          </div>
        </Dialog>
      )}
    </section>
  );
}
