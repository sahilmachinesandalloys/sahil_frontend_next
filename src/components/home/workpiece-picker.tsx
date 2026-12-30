import Link from "next/link";
import { PhotoTiles } from "@/components/sections/photo-tiles";
import { SectionHeading } from "@/components/ui/section-heading";
import { workpieces } from "@/data/home";
import { routes } from "@/lib/routes";

export function WorkpiecePicker() {
  return (
    <section className="border-b border-[#ccdae1] bg-mist-deep py-4 md:py-[1.8vw]">
      <div className="wrap">
        <SectionHeading
          size="compact"
          eyebrow="Select by workpiece"
          title="What are you machining?"
          className="mb-[13px] md:mb-[19px]"
          eyebrowClassName="mb-[11px]! leading-[1.35]! max-md:text-[10px]"
        >
          <Link
            href={routes.machiningFilm}
            className="my-[3px] flex min-h-11 items-center text-[15px] font-bold text-brand-dark underline underline-offset-4 hover:text-brand md:mr-4"
          >
            View machining film →
          </Link>
        </SectionHeading>
        <PhotoTiles items={workpieces} />
      </div>
    </section>
  );
}
