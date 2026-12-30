"use client";

import { useState } from "react";
import { EnquiryButton } from "@/components/enquiry/enquiry-button";
import { Button } from "@/components/ui/button";
import { SelectField } from "@/components/ui/select-field";
import { textLinkClass } from "@/components/ui/text-link";
import copy from "@/data/product-copy.json";
import { useCatalogue } from "@/hooks/use-catalogue";
import { routes } from "@/lib/routes";
import { ProductRow } from "./product-row";

const useOf = (id: string) => (copy as Record<string, { use?: string }>)[id]?.use;

/** Contents of the machine selector dialog: choose the operation, then a category. */
export function CategorySelector({ onSelect }: { onSelect?: () => void }) {
  const catalogue = useCatalogue();
  const [divisionId, setDivisionId] = useState("d0");

  if (!catalogue) return <p className="p-8 text-center text-body">Loading categories…</p>;
  const division = catalogue.divisions.find(({ id }) => id === divisionId)!;
  const imageOf = (categoryId: string) => {
    const families = catalogue.families.filter((family) => family.categoryId === categoryId);
    return catalogue.models.find((model) => model.familyId === families[0].id)?.image;
  };

  return (
    <div className="px-5 pb-4 pt-10 md:px-7 md:pb-8 md:pt-12">
      <Button href={routes.findByWorkpiece} iconAfter="arrowRight" onClick={onSelect}>
        Select by workpiece
      </Button>
      <p className="mb-5 mt-[18px] text-pretty leading-[1.61] text-body md:text-[17px]">
        Select the type of work, then choose a category to see its families and models.
      </p>
      <SelectField label="Operation" value={divisionId} onChange={(event) => setDivisionId(event.target.value)}>
        {catalogue.divisions.map(({ id, name }) => (
          <option key={id} value={id}>
            {name} · {useOf(id)}
          </option>
        ))}
      </SelectField>
      <ul aria-live="polite" aria-label={division.name}>
        {catalogue.categories
          .filter((category) => category.divisionId === divisionId)
          .map(({ id, name, href }) => (
            <ProductRow
              key={id}
              title={name}
              text={division.name}
              href={href}
              image={imageOf(id)}
              onSelect={onSelect}
            />
          ))}
      </ul>
      <EnquiryButton
        kind="custom"
        context={division.name}
        label="Discuss a custom requirement"
        className={textLinkClass}
      />
    </div>
  );
}
