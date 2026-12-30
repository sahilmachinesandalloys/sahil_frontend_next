import Image from "next/image";
import { EnquiryButton } from "@/components/enquiry/enquiry-button";
import { PhotoButton } from "@/components/product/photo-button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import type { Accessory } from "@/lib/accessories";
import { cn } from "@/lib/cn";
import { CheckFitButton } from "./check-fit-button";
import { themeOf, themes } from "./themes";

/** Top of an accessory page: photo on the colour of its group, and the introduction. */
export function AccessoryHero({ accessory }: { accessory: Accessory }) {
  const { name, group, description, photo, reference, include } = accessory;
  const theme = themes[themeOf(group)];
  const flip = "flip" in theme;
  const note = reference && `Reference only · ${reference}`;

  return (
    <section className="relative isolate overflow-hidden bg-[linear-gradient(120deg,#f8fafa,#e8eff1)]">
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-y-0 left-0 -z-10 w-[43%] bg-linear-138 to-94% [clip-path:polygon(0_0,100%_0,67%_100%,0_100%)] max-md:hidden",
          theme.slant,
          flip && "left-auto right-0 [clip-path:polygon(0_0,100%_0,100%_100%,33%_100%)]",
        )}
      />
      <div className="wrap grid items-center gap-x-[3.5%] gap-y-[18px] py-[22px] md:grid-cols-2">
        <div
          className={cn(
            "overflow-hidden rounded-card border border-[#dadee0] bg-white motion-safe:animate-rise",
            flip && "md:order-last",
            !reference && "max-md:mx-auto max-md:w-[75%]",
          )}
        >
          <PhotoButton
            src={photo}
            title={name}
            note={note}
            ariaLabel={`Enlarge ${reference ? "reference photo" : "photo"} of ${name}`}
            className={cn(
              "group relative block w-full cursor-zoom-in focus-visible:-outline-offset-2",
              reference ? "h-[205px] md:h-[clamp(240px,23.2vw,410px)]" : "h-[217px] md:h-[clamp(230px,20.97vw,370px)]",
            )}
          >
            <Image
              src={photo}
              alt={reference ?? name}
              fill
              preload
              sizes="(min-width: 768px) 40vw, 90vw"
              className={cn(
                "object-contain transition-transform duration-500 group-hover:scale-[1.03]",
                reference ? "p-1" : "p-6",
              )}
            />
            <span className="absolute bottom-3.5 right-3.5 grid size-[2.4rem] place-items-center rounded-sm border border-line bg-white group-hover:border-brand group-hover:text-brand">
              <Icon name="zoom" />
            </span>
          </PhotoButton>
          {note && (
            <p className="flex min-h-[60px] items-center bg-[#102e42] px-3 py-2 text-sm leading-[1.4] text-white">
              {note}
            </p>
          )}
        </div>

        <div>
          <Eyebrow line tone={theme.line} className="text-[13px]! tracking-[0.105em]! motion-safe:animate-rise">
            {group}
          </Eyebrow>
          <h1 className="mt-4 overflow-hidden pb-1.5 text-[clamp(1.75rem,3.02vw,3.33rem)] font-bold leading-[1.07] tracking-[-0.05em]">
            <span className="block origin-bottom-left text-balance motion-safe:animate-line-up">{name}</span>
          </h1>
          <div className="text-base leading-[1.62] text-[#3c505b] [animation-delay:160ms] motion-safe:animate-rise md:text-[clamp(1rem,1.17vw,1.25rem)] md:leading-[1.62]">
            <p className="mt-[9px]">{description}</p>
            <div className="my-3.5 mb-2.5 flex flex-wrap gap-2.5">
              <CheckFitButton />
              <EnquiryButton
                variant="outline"
                label="Request quotation"
                className="border-charcoal! bg-transparent!"
                context={`${group} · ${name}`}
              />
            </div>
            <p>Details to include — {include}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
