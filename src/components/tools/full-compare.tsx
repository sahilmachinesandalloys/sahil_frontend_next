"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { TopicButton } from "@/components/enquiry/topic-button";
import { Button } from "@/components/ui/button";
import { SideNote } from "@/components/sections/side-note";
import { SearchInput } from "@/components/ui/search-input";
import { SelectField } from "@/components/ui/select-field";
import { cn } from "@/lib/cn";
import { compareRows, CONFIRM, type SpecList } from "@/lib/compare";
import { routes } from "@/lib/routes";
import type { ToolModel } from "@/types/catalogue";

const cell = "border-b border-[#e1e5e5] px-2 py-[11px] align-top md:px-[17px] md:py-[15px]";
const head = "sticky top-0 z-10 bg-[#1c2325] px-1.5 py-[11px] text-left md:px-[17px] md:py-[15px]";

interface FullCompareProps {
  models: ToolModel[];
  pair: [ToolModel, ToolModel];
  specsOf: (model: ToolModel) => SpecList;
  onChange: (first: string, second: string) => void;
}

/** Every specification of any two machines, with filters. */
export function FullCompare({ models, pair, specsOf, onChange }: FullCompareProps) {
  const [first, second] = pair;
  const [differences, setDifferences] = useState(false);
  const [verify, setVerify] = useState(false);
  const [text, setText] = useState("");

  const all = compareRows(first, second, specsOf(first), specsOf(second)).filter((row) => !differences || row.differs);
  const open = all.filter((row) => row.verify).length;
  const onlyOpen = verify && open > 0;
  const typed = text.trim().toLowerCase();
  const rows = all.filter(
    (row) =>
      (!onlyOpen || row.verify) && [row.label, ...row.values].some((value) => value.toLowerCase().includes(typed)),
  );
  const same = first.id === second.id;

  return (
    <div className="wrap">
      <div className="rounded-card border border-[#d7dcda] bg-[#f3f5f3] p-4 md:p-[26px]">
        <p className="rounded-card bg-[#103248] px-[18px] py-3.5 text-sm leading-[1.4] text-[#e0edf4]">
          <strong className="mb-0.5 block text-base leading-[1.45] text-white">
            Detailed comparison · {first.code} / {second.code}
          </strong>
          Select any two machines below, including different families.
        </p>
        <div className="grid gap-3.5 md:grid-cols-2">
          {(["Machine A", "Machine B"] as const).map((label, side) => (
            <SelectField
              key={label}
              label={label}
              value={pair[side].id}
              onChange={(event) =>
                side ? onChange(first.id, event.target.value) : onChange(event.target.value, second.id)
              }
            >
              {models.map(({ id, code, family }) => (
                <option key={id} value={id}>
                  {code} · {family}
                </option>
              ))}
            </SelectField>
          ))}
        </div>
        <label className="mt-[17px] flex w-fit items-center gap-3 text-[15px] font-semibold leading-[1.55] text-[#283032]">
          <input
            type="checkbox"
            className="size-[18px] accent-brand"
            checked={differences}
            onChange={(event) => setDifferences(event.target.checked)}
          />
          Show differences only
        </label>
      </div>

      {same ? (
        <SideNote role="status" className="mt-6">
          Choose a different model in the second column.
        </SideNote>
      ) : (
        <>
          <div className="my-[22px] mt-6 grid grid-cols-2 gap-[9px] md:gap-4">
            {pair.map((model, side) => (
              <div
                key={side}
                className="grid items-center gap-x-5 gap-y-1.5 rounded-card border border-[#d6dcd9] bg-white p-[9px] md:grid-cols-[31%_1fr] md:p-3.5"
              >
                <Image
                  src={model.image}
                  alt={model.caption ?? model.code}
                  width={422}
                  height={244}
                  className="h-[105px] w-full object-contain md:h-[122px]"
                />
                <div>
                  <p className="text-[11.5px] font-bold uppercase leading-normal tracking-[0.128em] text-[#526264]">
                    Machine {side ? "B" : "A"}
                  </p>
                  <Link
                    href={model.href}
                    className="mt-1 inline-block py-2.5 text-[17px] font-bold leading-[1.3] tracking-[-0.025em] text-[#1c2829] hover:text-brand-dark md:text-[26px] md:leading-[1.3]"
                  >
                    {model.code}
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mb-2 flex flex-wrap items-center gap-2 text-sm font-semibold md:gap-3">
            <SearchInput
              label="Find a specification or value"
              placeholder="Find a specification or value"
              value={text}
              onChange={(event) => setText(event.target.value)}
              className="w-full font-normal md:w-[445px] [&_input]:min-h-[46px]"
            />
            {open > 0 && (
              <button
                type="button"
                aria-pressed={onlyOpen}
                onClick={() => setVerify(!verify)}
                className={cn(
                  "min-h-11 rounded-sm border px-2.5 transition-colors md:px-[15px]",
                  onlyOpen ? "border-ink bg-ink text-white" : "border-[#c9d0d0] bg-white hover:border-ink",
                )}
              >
                To verify · {open}
              </button>
            )}
            <button
              type="button"
              disabled={!typed && !onlyOpen}
              onClick={() => {
                setText("");
                setVerify(false);
              }}
              className="min-h-11 px-1.5 text-brand-dark hover:underline disabled:text-[#727a7e] disabled:no-underline disabled:opacity-60 md:px-2"
            >
              Reset filters
            </button>
          </div>
          <p role="status" className="mb-2 text-sm font-semibold leading-[1.45] text-[#47545a] md:py-1">
            {rows.length ? `${rows.length} of ${all.length} rows` : "No matching rows. Reset the filters to show all."}
          </p>
          <div
            tabIndex={0}
            role="region"
            aria-label="Machine comparison"
            className="mb-2.5 max-h-[680px] overflow-auto rounded-card border border-[#cedde2] bg-white"
          >
            <table className="w-full table-fixed border-separate border-spacing-0 text-sm leading-[1.42] md:text-[15px] md:leading-normal">
              <colgroup>
                <col className="w-[34%] md:w-[33%]" />
                <col />
                <col />
              </colgroup>
              <thead className="text-[#e9eded]">
                <tr>
                  <th scope="col" className={cn(head, "align-middle")}>
                    Specification
                  </th>
                  {pair.map(({ code }, side) => (
                    <th key={side} scope="col" className={cn(head, "border-l border-[#4a5356]")}>
                      <small className="block text-[13px] font-semibold leading-[1.45] text-[#d5dcdc]">
                        Machine {side ? "B" : "A"}
                      </small>
                      <span className="mt-1 block font-semibold tracking-[-0.02em] text-white md:text-base">
                        {code}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map(({ label, values, differs }) => (
                  <tr key={label} className="group">
                    <th
                      scope="row"
                      className={cn(
                        cell,
                        "bg-[#f3f5f4] text-left [overflow-wrap:anywhere] group-even:bg-[#ebeeed]",
                        differs ? "font-bold text-[#18282c]" : "font-semibold text-[#384446]",
                      )}
                    >
                      {label}
                    </th>
                    {values.map((value, side) => (
                      <td
                        key={side}
                        className={cn(
                          cell,
                          "border-l font-medium hyphens-auto [overflow-wrap:anywhere]",
                          value === CONFIRM ? "bg-[#ffefdc] text-[#744320]" : "text-[#1c2428] group-even:bg-[#fafafa]",
                        )}
                      >
                        {value}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {open > 0 && (
            <p className="my-3 text-sm leading-[1.45] text-[#744320]">
              <span className="mr-2 inline-block size-3 border border-[#e4b98c] bg-[#ffefdc]" />
              Highlighted entries need engineering confirmation.
            </p>
          )}
          <div className="mt-3.5 flex flex-wrap gap-2.5">
            <TopicButton topic={`Comparison: ${first.code} and ${second.code}`} href={routes.engineeringEnquiry}>
              Discuss comparison
            </TopicButton>
            <Button href={routes.machineSelector} variant="outline">
              Machine selector
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
