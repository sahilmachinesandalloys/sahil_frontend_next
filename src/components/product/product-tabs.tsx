import Image from "next/image";
import { EnquiryButton } from "@/components/enquiry/enquiry-button";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Notice } from "@/components/ui/notice";
import { Tabs } from "@/components/ui/tabs";
import { TextLink, textLinkClass } from "@/components/ui/text-link";
import type { ProductDetail } from "@/data/product-details";
import type { Brochure, ProductMedia } from "@/data/product-media";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";
import { groupSpecs } from "@/lib/specs";
import type { MachineCardData, MachineModel } from "@/types/catalogue";
import { BrochureButton } from "./brochure-button";
import { ConfigureButton } from "./configure-button";
import { FactorList } from "./factor-list";
import { MediaRequest } from "./media-request";
import { ModelChoices } from "./model-choices";
import { ModelViewer } from "./model-viewer";
import { SimulationPlayer } from "./simulation-player";
import { SpecSheet } from "./spec-sheet";
import { TechnicalDocuments, documentButton, strongLinkClass } from "./technical-documents";
import { TechnologyPanel } from "./technology-panel";
import { ActionRow, TextPanel } from "./text-panel";

interface ProductTabsProps {
  model: MachineCardData;
  siblings: MachineModel[];
  family: { id: string; name: string; href: string; intro: string; use: string; factors: string[] };
  category: { id: string; name: string; href: string };
  media: ProductMedia;
  familyBrochure?: Brochure;
  drives?: string[];
  reference?: ProductDetail["reference"];
}

function MediaNote({ text }: { text?: string }) {
  return (
    text && (
      <Notice className="mb-3.5 max-w-[42.6rem] border-l-[3px]! border-[#a85400]! bg-[#fff1d6]! px-3.5! text-[15px]! text-[#693509]!">
        {text}
      </Notice>
    )
  );
}

/** "Technical information" of a product. Without a 3D model or simulation, the 3D tabs show a request form. */
export function ProductTabs({
  model,
  siblings,
  family,
  category,
  media,
  familyBrochure,
  drives,
  reference,
}: ProductTabsProps) {
  const { code } = model;
  const context = `${family.name} · ${code}`;

  return (
    <Tabs
      label="Technical information"
      items={[
        {
          id: "specifications",
          label: "Specifications",
          content: (
            <SpecSheet code={code} groups={groupSpecs(model.specs)} note={media.specNote} reference={reference} />
          ),
        },
        {
          id: "construction",
          label: "Construction",
          content: (
            <TechnologyPanel
              context={context}
              title={family.name}
              text={family.intro}
              factors={family.factors}
              image={model.image}
            />
          ),
        },
        {
          id: "configurations",
          label: "Configurations",
          content: (
            <TextPanel
              title={code}
              text="Include the workpiece dimensions, control preference and tooling in your request."
            >
              <ConfigureButton
                code={code}
                factors={family.factors}
                drives={drives}
                variant="primary"
                label="Configure machine"
              />
              <ModelChoices models={siblings} currentId={model.id} />
            </TextPanel>
          ),
        },
        {
          id: "accessories",
          label: "Accessories",
          content: (
            <TextPanel
              title="Tooling and workholding"
              text={`Review standard supply and optional equipment with Engineering for ${code}. The accessory library is for discovery. Compatibility requires a machine-specific check.`}
            >
              <ActionRow>
                <Button variant="outline" href={routes.accessories} className={documentButton}>
                  Explore Accessories
                </Button>
                <EnquiryButton kind="engineering" variant="primary" label="Request equipment list" context={context} />
              </ActionRow>
            </TextPanel>
          ),
        },
        {
          id: "applications",
          label: "Applications",
          content: (
            <TextPanel title={family.use} text={family.intro}>
              <FactorList factors={family.factors} />
              <EnquiryButton
                kind="engineering"
                label="Discuss your component"
                className={textLinkClass}
                context={context}
              />
            </TextPanel>
          ),
        },
        {
          id: "videos",
          label: "Videos",
          content: (
            <div className="grid items-center gap-6 md:grid-cols-2 md:gap-[5vw]">
              <div className="relative aspect-[1.61] max-h-[360px] w-full overflow-hidden rounded-card bg-sand">
                <Image
                  src={model.image}
                  alt={code}
                  fill
                  sizes="(min-width: 768px) 45vw, 90vw"
                  className="object-contain"
                />
              </div>
              <div>
                <Eyebrow className="mb-3.5">Machine demonstration</Eyebrow>
                <TextPanel
                  title={`${code} in operation`}
                  text="A dedicated film for this selection is pending. Tell us which part, material and operation you want to see."
                >
                  <ActionRow>
                    <EnquiryButton
                      kind="engineering"
                      label="Request a demonstration"
                      className={strongLinkClass}
                      context={context}
                      message={`Please arrange a demonstration for ${code}.\nWorkpiece and material: \nOperation to demonstrate: `}
                    />
                    <TextLink href={routes.videos}>All machine videos</TextLink>
                  </ActionRow>
                </TextPanel>
              </div>
            </div>
          ),
        },
        {
          id: "documents",
          label: "Documents",
          content: (
            <TechnicalDocuments
              model={model}
              family={family}
              category={category}
              brochure={media.brochure}
              familyBrochure={familyBrochure}
              context={context}
            />
          ),
        },
        {
          id: "resources",
          label: "Resources",
          content: (
            <ActionRow className="pt-3.5">
              {media.brochure && (
                <BrochureButton
                  brochure={media.brochure}
                  variant="outline"
                  label={`${media.brochure.label} ↓`}
                  className={documentButton}
                />
              )}
              {familyBrochure ? (
                <BrochureButton
                  brochure={familyBrochure}
                  label={`${familyBrochure.label} ↓`}
                  className={cn(textLinkClass, "min-h-[42px] text-[15px]! tracking-normal!")}
                />
              ) : (
                <TextLink href={routes.catalogues} className="min-h-[42px] text-[15px]! tracking-normal!">
                  Other brochures →
                </TextLink>
              )}
              <TextLink href={routes.catalogues}>All catalogues</TextLink>
              <TextLink href={routes.academy}>CNC Academy</TextLink>
              <TextLink href={routes.care}>CARE & Service</TextLink>
              <a href="#support" className={textLinkClass}>
                All resources
              </a>
            </ActionRow>
          ),
        },
        {
          id: "model-3d",
          label: "3D Model",
          icon: "cube",
          content: media.model3d ? (
            <div className="pt-2">
              <MediaNote text={media.mediaNote} />
              <ModelViewer code={code} {...media.model3d} />
            </div>
          ) : (
            <MediaRequest kind="model" code={code} photo={model.photo} context={context} />
          ),
        },
        {
          id: "simulation",
          label: "3D Simulation",
          icon: "play",
          content: media.simulation ? (
            <div className="pt-2">
              <MediaNote text={media.mediaNote} />
              <SimulationPlayer code={code} film={media.simulation} />
            </div>
          ) : (
            <MediaRequest kind="simulation" code={code} photo={model.photo} context={context} />
          ),
        },
      ]}
    />
  );
}
