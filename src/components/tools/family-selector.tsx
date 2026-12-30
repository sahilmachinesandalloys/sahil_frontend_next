"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { TopicButton } from "@/components/enquiry/topic-button";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { SearchInput } from "@/components/ui/search-input";
import { SelectField } from "@/components/ui/select-field";
import { routes } from "@/lib/routes";
import type { Category, Division, Family, ToolModel } from "@/types/catalogue";

interface FamilySelectorProps {
  divisions: Division[];
  categories: Category[];
  families: Family[];
  models: ToolModel[];
}

/** Division, category and family, one after the other, with the models of the family below. */
export function FamilySelector({ divisions, categories, families, models }: FamilySelectorProps) {
  const [familyId, setFamilyId] = useState(families[0].id);
  const [text, setText] = useState("");

  const family = families.find(({ id }) => id === familyId)!;
  const division = divisions.find(({ id }) => id === family.divisionId)!;
  const inFamily = models.filter((model) => model.familyId === familyId);
  const typed = text.trim().toLowerCase();
  const found = inFamily.filter(({ code, title }) => `${code} ${title}`.toLowerCase().includes(typed));

  const choose = (next: Family) => {
    setFamilyId(next.id);
    setText("");
  };

  const steps = [
    {
      label: "01 Division",
      value: family.divisionId,
      options: divisions,
      onChange: (id: string) => choose(families.find((item) => item.divisionId === id)!),
    },
    {
      label: "02 Category",
      value: family.categoryId,
      options: categories.filter((item) => item.divisionId === family.divisionId),
      onChange: (id: string) => choose(families.find((item) => item.categoryId === id)!),
    },
    {
      label: "03 Family",
      value: family.id,
      options: families.filter((item) => item.categoryId === family.categoryId),
      onChange: (id: string) => choose(families.find((item) => item.id === id)!),
    },
  ];

  return (
    <>
      <Reveal className="grid gap-[22px] rounded-card border border-[#d7dcda] bg-[#f3f5f3] p-4 md:grid-cols-3 md:p-[26px]">
        {steps.map(({ label, value, options, onChange }) => (
          <SelectField key={label} label={label} value={value} onChange={(event) => onChange(event.target.value)}>
            {options.map(({ id, name }) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </SelectField>
        ))}
      </Reveal>

      <div className="mt-[22px] mb-4 flex flex-wrap justify-between gap-x-3.5 gap-y-[22px] md:mt-9">
        <p
          role="status"
          className="text-[11.5px] font-bold uppercase leading-normal tracking-[0.128em] text-brand-dark max-md:basis-full"
        >
          {inFamily.length} model {inFamily.length === 1 ? "entry" : "entries"}
        </p>
        <div className="flex flex-wrap gap-2.5">
          <Button href={family.href} variant="outline">
            View family
          </Button>
          <TopicButton topic={`${family.name} · ${division.name}`} href={routes.engineeringEnquiry}>
            Check suitability
          </TopicButton>
        </div>
      </div>

      {inFamily.length > 2 && (
        <div className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-2.5 text-sm font-semibold leading-[1.45] text-[#47545a]">
          <SearchInput
            label="Filter models in this family"
            placeholder="Filter models in this family"
            value={text}
            onChange={(event) => setText(event.target.value)}
            className="min-w-0 flex-1 font-normal md:max-w-[445px] [&_input]:min-h-[46px]"
          />
          <button
            type="button"
            disabled={!typed}
            onClick={() => setText("")}
            className="min-h-11 px-2 text-brand-dark hover:underline disabled:text-[#727a7e] disabled:no-underline disabled:opacity-60"
          >
            Clear
          </button>
          <p role="status" className="max-md:basis-full">
            {found.length ? `${found.length} of ${inFamily.length} models` : "No matching model"}
          </p>
        </div>
      )}

      <RevealGroup key={familyId} className="grid gap-3 md:grid-cols-2">
        {found.map(({ id, code, title, caption, href, image }) => (
          <RevealItem key={id}>
            <Link
              href={href}
              className="group flex h-full min-h-24 items-center gap-3 rounded-card border border-[#d7dcda] bg-white p-3 transition hover:border-brand hover:shadow-card md:min-h-[118px] md:gap-[18px] md:px-[18px] md:py-3.5"
            >
              <Image
                src={image}
                alt=""
                width={184}
                height={176}
                className="h-[65px] w-16 shrink-0 object-contain transition-transform duration-500 group-hover:scale-105 md:h-[88px] md:w-[92px]"
              />
              <span className="min-w-0 flex-1 font-bold leading-[1.4] tracking-[-0.02em] md:text-lg md:leading-[1.4]">
                {code}
                <small className="mt-1.5 block text-sm font-normal leading-normal tracking-normal text-[#555958] md:mt-1">
                  {code} {title}
                </small>
                {caption && (
                  <small className="block text-xs font-normal leading-normal tracking-normal text-[#555958]">
                    {caption}
                  </small>
                )}
              </span>
              <Icon name="chevronRight" className="text-brand transition-transform group-hover:translate-x-1" />
            </Link>
          </RevealItem>
        ))}
      </RevealGroup>
    </>
  );
}
