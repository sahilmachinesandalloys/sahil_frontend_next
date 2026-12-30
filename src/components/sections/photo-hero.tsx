import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import type { HeroSlide } from "@/data/category-content";
import { Eyebrow, type EyebrowTone } from "@/components/ui/eyebrow";
import { cn } from "@/lib/cn";
import { HeroSlides } from "./hero-slides";

export interface HeroTheme {
  /** Colour behind the text. */
  wall: string;
  tone: EyebrowTone;
  /** Shade over the photo on wide screens, when it differs from the standard one. */
  fade?: string;
  /** Colour of a line under the banner. */
  edge?: string;
}

const standardFade =
  "md:bg-[linear-gradient(90deg,var(--wall)_30%,#071e32df_43%,#06172a28_73%,transparent),linear-gradient(0deg,#061c31a0,transparent_36%)]";

interface PhotoHeroProps {
  eyebrow: string;
  title: string;
  text: string;
  image: string;
  /** Photos to page through, instead of `image`. */
  slides?: HeroSlide[];
  /** Puts the photo beside the text, in these colours. Without it, a navy shade covers the whole photo. */
  theme?: HeroTheme;
  /** Shows the whole photo on white, for a machine without a background. */
  isolated?: boolean;
  /** Buttons under the text. */
  actions?: ReactNode;
  /** Content beside the text. */
  children?: ReactNode;
}

/** Banner with the photo behind the text. */
export function PhotoHero({ eyebrow, title, text, image, slides, theme, isolated, actions, children }: PhotoHeroProps) {
  return (
    <section
      className={cn(
        "relative isolate overflow-hidden text-white",
        theme ? "bg-(--wall)" : "bg-[#092c42]",
        theme?.edge && "border-b-6 border-(--edge)",
      )}
      style={theme && ({ "--wall": theme.wall, "--edge": theme.edge } as CSSProperties)}
    >
      {slides ? (
        <HeroSlides slides={slides} />
      ) : (
        <div
          className={cn(
            "-z-20 motion-safe:animate-rise",
            theme
              ? cn(
                  "relative h-[60vw] md:absolute md:inset-y-0 md:right-0 md:h-auto",
                  isolated ? "bg-white md:w-[52%]" : "md:w-[65%]",
                )
              : "absolute inset-y-0 right-0 w-full",
          )}
        >
          <Image
            src={image}
            alt=""
            fill
            preload
            sizes="100vw"
            className={
              isolated
                ? "object-contain object-[50%_30%] md:object-[80%_50%]"
                : cn("object-cover", theme && "object-[50%_58%]")
            }
          />
        </div>
      )}
      <div
        aria-hidden="true"
        className={cn(
          "absolute -z-10",
          theme
            ? cn(
                "inset-x-0 top-0 h-[60vw] bg-[linear-gradient(transparent_60%,var(--wall))] md:h-full",
                theme.fade ??
                  (isolated ? "md:bg-[linear-gradient(100deg,var(--wall)_48%,transparent_58%)]" : standardFade),
              )
            : "inset-0 bg-[linear-gradient(95deg,#07263b_10%,#0b3047e0_50%,#0f3c58b3)]",
        )}
      />
      <div
        className={cn(
          "wrap grid items-center gap-x-[4vw]",
          theme && "max-md:min-h-[300px] max-md:items-start",
          isolated ? "md:grid-cols-[49%_1fr] md:gap-x-0" : (theme || Boolean(children)) && "md:grid-cols-[1.15fr_1fr]",
          theme
            ? "py-5 md:gap-y-6 md:min-h-[clamp(18rem,23vw,406px)] md:py-[30px]"
            : "gap-x-[3.27vw]! gap-y-[15px] py-[22px] md:py-[2.15vw]",
        )}
      >
        <div>
          <Eyebrow line tone={theme?.tone ?? "light"} className="motion-safe:animate-rise">
            {eyebrow}
          </Eyebrow>
          <h1
            className={cn(
              "overflow-hidden pb-1 font-bold leading-[1.055] tracking-[-0.05em]",
              theme
                ? "mt-[9px] text-[clamp(2.25rem,3.57vw,63px)] md:mt-[17px]"
                : "mt-[22px] text-[clamp(30px,3.35vw,4.2rem)] md:text-balance",
            )}
          >
            <span className={cn("block origin-bottom-left motion-safe:animate-line-up", slides && "md:max-w-[8em]")}>
              {title}
            </span>
          </h1>
          <div className="[animation-delay:200ms] motion-safe:animate-rise">
            <p
              className={cn(
                "text-pretty leading-[1.45] text-[#dfe6e8]",
                theme
                  ? "mt-2 max-w-[29.6rem] tracking-[-0.01em] md:mt-[15px]"
                  : cn("mt-[13px] text-[15px] md:text-base", Boolean(children) && "max-w-[555px]"),
              )}
            >
              {text}
            </p>
            {actions && (
              <div
                className={cn(
                  "mt-[19px] flex flex-wrap items-center gap-[5px] md:gap-3",
                  theme ? "md:mt-[29px]" : "md:mt-[22px]",
                )}
              >
                {actions}
              </div>
            )}
          </div>
        </div>
        {children && (
          <div className={cn("[animation-delay:260ms] motion-safe:animate-rise", theme && "self-end")}>{children}</div>
        )}
      </div>
    </section>
  );
}
