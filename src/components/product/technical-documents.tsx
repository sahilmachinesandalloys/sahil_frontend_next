import type { ReactNode } from "react";
import { EnquiryButton } from "@/components/enquiry/enquiry-button";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { TextLink, textLinkClass } from "@/components/ui/text-link";
import type { Brochure } from "@/data/product-media";
import { brochureOf, previewPdf } from "@/lib/brochures";
import { modelsIn } from "@/lib/catalogue";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";
import { BrochureButton } from "./brochure-button";
import { FamilyDocumentsButton } from "./family-documents-button";
import { ActionRow, TextPanel } from "./text-panel";

/** Black outline used by the document buttons. */
export const documentButton = "border-charcoal!";
/** Slightly larger link for the main request of a panel. */
export const strongLinkClass = cn(textLinkClass, "min-h-11 text-base! tracking-normal! text-[#a52e13]!");

interface TechnicalDocumentsProps {
  model: { id: string; code: string };
  family: { id: string; name: string; href: string };
  category: { id: string; name: string; href: string };
  brochure?: Brochure;
  familyBrochure?: Brochure;
  context: string;
}

function Row({ label, id, name, children }: { label: string; id: string; name: string; children: ReactNode }) {
  return (
    <li className="flex flex-wrap items-center justify-between gap-x-3 gap-y-4 border-b border-[#dedfdd] py-[18px]">
      <div>
        <span className="block text-[0.86rem] leading-normal text-body">
          {label} · SURAJ-{id}
        </span>
        <h4 className="mb-[7px] mt-0.5 font-bold leading-[1.55]">{name}</h4>
      </div>
      {children}
    </li>
  );
}

/** Brochures of the model, its family and its category, with document requests below. */
export function TechnicalDocuments({
  model,
  family,
  category,
  brochure,
  familyBrochure,
  context,
}: TechnicalDocumentsProps) {
  const { code } = model;

  return (
    <TextPanel
      title={`${code} · Technical documents`}
      text="Check the selected model, document revision and quoted configuration. Engineering must confirm all technical values."
    >
      <ul>
        <Row label="Model" id={model.id} name={code}>
          {brochure ? (
            <BrochureButton
              brochure={brochure}
              variant="outline"
              label={`${brochure.label} ↓`}
              className={documentButton}
            />
          ) : (
            <Button variant="outline" href={routes.catalogues} className={documentButton}>
              Catalogues →
            </Button>
          )}
        </Row>
        <Row label="Family" id={family.id} name={family.name}>
          {familyBrochure ? (
            <BrochureButton
              brochure={familyBrochure}
              variant="outline"
              label={`${familyBrochure.label} ↓`}
              className={documentButton}
            />
          ) : brochure ? (
            <FamilyDocumentsButton
              family={family.name}
              documents={modelsIn(family.id).map(({ id, code }) => ({ code, brochure: brochureOf(id) }))}
              variant="outline"
              label="Family documents →"
              className={documentButton}
            />
          ) : (
            <Button variant="outline" href={family.href} className={documentButton}>
              Family page →
            </Button>
          )}
        </Row>
        <Row label="Category" id={category.id} name={category.name}>
          <a
            href={previewPdf(category)}
            target="_blank"
            rel="noopener"
            className="inline-flex min-h-11 items-center gap-2.5 rounded-sm border border-charcoal bg-white px-4 text-[0.9rem] font-bold tracking-[-0.012em] text-charcoal hover:border-brand hover:text-brand-dark md:min-h-12 md:px-[1.35rem] md:text-[0.96rem]"
          >
            <Icon name="download" className="size-[18px]" /> Preview PDF
          </a>
        </Row>
      </ul>
      <ActionRow className="mt-3.5">
        <EnquiryButton
          kind="engineering"
          label="Request verified data"
          className={strongLinkClass}
          context={context}
          message={`Please confirm the specifications for ${code} and share the latest approved catalogue. Reference SURAJ-${model.id}.`}
        />
        <EnquiryButton kind="drawing" label="Request GA drawing" className={textLinkClass} context={context} />
        <TextLink href={routes.catalogues}>Media Centre catalogues</TextLink>
      </ActionRow>
    </TextPanel>
  );
}
