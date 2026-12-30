import Image from "next/image";
import { EnquiryButton } from "@/components/enquiry/enquiry-button";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Icon } from "@/components/ui/icon";
import type { ProductDetail } from "@/data/product-details";
import { PhotoButton } from "../photo-button";
import { WorkpieceButton } from "../workpiece-button";
import type { WorkpieceName } from "../workpiece-drawing";
import { DetailSection, detailLink } from "./detail-section";

interface WorkpiecePhotosProps {
  workpieces: ProductDetail["workpieces"];
  code: string;
  context: string;
}

/** Typical parts of the machine with a photo. */
export function WorkpiecePhotos({ workpieces, code, context }: WorkpiecePhotosProps) {
  return (
    <DetailSection id="workpieces" eyebrow="Applications" title="Typical workpieces">
      <RevealGroup className="grid grid-cols-2 gap-x-3 gap-y-3.5 lg:grid-cols-4 lg:gap-x-[18px]">
        {workpieces.map(({ name, text, image, imageAlt }) => (
          <RevealItem key={name} from="tilt">
            <article className="flex h-full flex-col items-start pb-[7px]">
              <PhotoButton
                src={image}
                title={name}
                ariaLabel={`Enlarge ${name.toLowerCase()} image`}
                className="group relative block aspect-[1.52] w-full cursor-zoom-in overflow-hidden rounded-card bg-[#e9f0f3]"
              >
                <Image
                  src={image}
                  alt={imageAlt}
                  fill
                  sizes="(min-width: 1024px) 22vw, 45vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute bottom-3 right-3 grid size-7 place-items-center rounded-full bg-white">
                  <Icon name="plus" className="size-3.5 stroke-3 text-ink" />
                </span>
              </PhotoButton>
              <h3 className="mt-4 text-lg font-bold leading-[1.22] tracking-[-0.026em] md:text-[21px] md:leading-[1.22]">
                {name}
              </h3>
              <p className="mb-2.5 mt-[9px] text-pretty text-sm leading-[1.52] text-[#3a5264] md:text-[15px] md:leading-[1.52]">
                {text}
              </p>
              <EnquiryButton
                kind="engineering"
                label="Discuss this part →"
                className={`${detailLink} mt-auto max-md:min-h-11 max-md:text-sm`}
                context={context}
                message={`${code} — Discuss a ${name.toLowerCase()}`}
              />
              <WorkpieceButton
                name={name as WorkpieceName}
                code={code}
                context={context}
                className="min-h-11 text-sm font-bold text-[#35576b] underline-offset-4 hover:underline md:min-h-10"
              >
                View application ↗
              </WorkpieceButton>
            </article>
          </RevealItem>
        ))}
      </RevealGroup>
    </DetailSection>
  );
}
