import Image from "next/image";
import { EnquiryButton } from "@/components/enquiry/enquiry-button";
import { Reveal } from "@/components/motion/reveal";
import { Icon } from "@/components/ui/icon";
import { company } from "@/data/company";
import type { ProductDetail } from "@/data/product-details";
import { cn } from "@/lib/cn";
import { DetailHeading, DetailSection, detailLink } from "./detail-section";

interface FilmBandProps {
  film: ProductDetail["film"];
  code: string;
  context: string;
}

/** Dark band that leads to the films on YouTube. */
export function FilmBand({ film, code, context }: FilmBandProps) {
  const outside = { href: film.playlist, target: "_blank", rel: "noopener noreferrer" };

  return (
    <DetailSection id="films" look="dark">
      <div className="grid items-center gap-[22px] md:grid-cols-2 md:gap-[52px]">
        <Reveal from="left">
          <a
            {...outside}
            aria-label="Watch the playlist on YouTube"
            className="group relative block aspect-[1.91] overflow-hidden rounded-card"
          >
            <Image
              src={film.image}
              alt={film.imageAlt}
              fill
              sizes="(min-width: 768px) 46vw, 92vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-linear-to-r from-[#990400] to-[#ff8a00] transition-transform group-hover:scale-110">
              <Icon name="play" className="size-6 fill-current" />
            </span>
            <span className="absolute bottom-0 left-0 rounded-tr-card bg-[#091f30ec] px-3.5 py-[9px] text-[13px] leading-[1.55]">
              {film.caption}
            </span>
          </a>
        </Reveal>
        <Reveal from="right">
          <DetailHeading light eyebrow="Machine videos" title={film.title} />
          <p className="mb-4 mt-5 text-pretty leading-[1.52] text-[#d2e4eb]">{film.text}</p>
          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2.5">
            <a {...outside} className="btn-primary inline-flex">
              Watch playlist
            </a>
            <a
              href={company.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[15px] font-bold leading-[1.85] hover:underline"
            >
              Sahil Machines on YouTube
            </a>
          </div>
          <EnquiryButton
            kind="engineering"
            label="Request a demo"
            className={cn(detailLink, "text-brand-soft!")}
            context={context}
            message={`${code} — Request a demonstration`}
          />
        </Reveal>
      </div>
    </DetailSection>
  );
}
