"use client";

import { useDeferredValue, useState } from "react";
import { Collapse } from "@/components/ui/collapse";
import { Icon } from "@/components/ui/icon";
import { ReviewTag } from "@/components/ui/review-tag";
import { SearchInput } from "@/components/ui/search-input";
import { Select } from "@/components/ui/select";
import { textLinkClass } from "@/components/ui/text-link";
import { cn } from "@/lib/cn";
import { matches } from "@/lib/search";
import { driveOf, splitUnit, type SpecGroup } from "@/lib/specs";

interface SpecSheetProps {
  code: string;
  groups: SpecGroup[];
  /** Line under the table. */
  note?: string;
  /** More about the construction, below the groups. */
  reference?: { note: string; rows: [string, string][] };
}

/** Full specifications in groups that open and close, with a filter. */
export function SpecSheet({ code, groups, note, reference }: SpecSheetProps) {
  const [drive, setDrive] = useState("");
  const [open, setOpen] = useState<string[]>([groups[0].title]);
  const [query, setQuery] = useState("");
  const search = useDeferredValue(query.trim());
  const drives = groups.flatMap((group) => driveOf(group.title) ?? []);
  const visible = groups
    .filter((group) => !drive || !driveOf(group.title) || driveOf(group.title) === drive)
    .map((group) => ({
      ...group,
      specs: search ? group.specs.filter((spec) => matches(`${spec.label} ${spec.value}`, search)) : group.specs,
    }))
    .filter((group) => group.specs.length > 0);
  const allOpen = open.length === groups.length;

  return (
    <div>
      {drives.length > 1 && (
        <label className="mb-3.5 flex w-fit items-center gap-3 text-[15px] font-bold">
          Table drive
          <Select value={drive} onChange={(event) => setDrive(event.target.value)} className="font-normal">
            <option value="">Compare both drives</option>
            {drives.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </Select>
        </label>
      )}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-[0.9rem] font-bold md:text-base">{code} specifications</h3>
        <button
          type="button"
          onClick={() => setOpen(allOpen ? [] : groups.map((g) => g.title))}
          className={cn(textLinkClass, "text-[0.88rem]!")}
        >
          {allOpen ? "Collapse all" : "Expand all"}
        </button>
      </div>
      <div className="mb-[19px] mt-3 rounded-[3px] bg-[#f4f4f2]">
        <SearchInput
          id="find-specification"
          label="Find a specification"
          placeholder="Find a specification"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="[&_input]:min-h-[46px] [&_input]:border-[#d6d8d6] md:max-w-[25.6rem] md:[&_input]:text-[15px]"
        />
      </div>
      {visible.length === 0 && <p className="text-body">No specification matches “{search}”.</p>}
      <div className="grid gap-2.5">
        {visible.map((group) => {
          const active = search !== "" || open.includes(group.title);
          return (
            <div key={group.title} className="overflow-hidden rounded-card border border-[#cedde2]">
              <h4>
                <button
                  type="button"
                  aria-expanded={active}
                  onClick={() =>
                    setOpen((list) =>
                      list.includes(group.title) ? list.filter((t) => t !== group.title) : [...list, group.title],
                    )
                  }
                  className={cn(
                    "flex min-h-[3.6rem] w-full items-center gap-3 px-5 text-left text-[1.06rem] font-bold transition-colors duration-300 focus-visible:-outline-offset-2",
                    active ? "border-l-4 border-brand bg-[#19272c] text-white" : "bg-[#f3f5f7] hover:bg-mist-deep",
                  )}
                >
                  <Icon name={group.icon} className="size-[1.1rem]" />
                  {group.title}
                  <Icon name="chevronDown" className="ml-auto size-[18px]" />
                </button>
              </h4>
              <Collapse open={active}>
                <table className="w-full table-fixed text-left text-[15px] leading-[1.47]">
                  <thead className="bg-[#22313a] text-[0.84rem] text-white md:text-[0.78rem]">
                    <tr>
                      <th scope="col" className="w-[38%] px-[17px] py-[11px] max-sm:px-3 md:w-[39%]">
                        Parameter
                      </th>
                      <th scope="col" className="w-[18%] px-[17px] py-[11px] max-sm:px-3 md:w-[16%]">
                        Unit
                      </th>
                      <th scope="col" className="px-[17px] py-[11px] max-sm:px-3">
                        Value
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e2e6eb]">
                    {group.specs.map((spec) => {
                      const { value, unit } = splitUnit(spec.value);
                      return (
                        <tr key={spec.label} className="even:bg-[#f6f8f9]">
                          <th scope="row" className="px-[18px] py-[13px] font-normal max-sm:px-3">
                            {spec.label}
                          </th>
                          <td className="px-[18px] py-[13px] text-body max-sm:px-3">{unit || "—"}</td>
                          <td className="break-words px-[18px] py-[13px] font-bold max-sm:px-3">
                            {value} {spec.review && <ReviewTag />}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </Collapse>
            </div>
          );
        })}
      </div>
      <p className="mt-3 text-[0.86rem] text-body">
        {note ?? "Preview specifications. Confirm the selected configuration with Sahil Engineering."}
      </p>
      {reference && (
        <details className="group mt-3.5 rounded-card border border-[#cedde2] bg-white">
          <summary className="flex min-h-[50px] cursor-pointer list-none items-center justify-between gap-3 px-[18px] font-bold hover:text-brand-dark [&::-webkit-details-marker]:hidden">
            Construction, controller and tooling details
            <Icon name="chevronDown" className="size-[18px] transition-transform group-open:rotate-180" />
          </summary>
          <p className="px-[18px] text-[15px] text-body">{reference.note}</p>
          <dl className="grid gap-x-10 px-[18px] pb-4 pt-2 md:grid-cols-2">
            {reference.rows.map(([label, value]) => (
              <div key={label} className="grid grid-cols-[2fr_3fr] gap-3 border-b border-[#e2e6eb] py-2.5 text-[15px]">
                <dt className="text-body">{label}</dt>
                <dd className="font-bold">{value}</dd>
              </div>
            ))}
          </dl>
        </details>
      )}
    </div>
  );
}
