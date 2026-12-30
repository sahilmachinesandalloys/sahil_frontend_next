import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { cn } from "@/lib/cn";

const tones = {
  navy: "bg-[linear-gradient(114deg,#10344a,#091c2c)] text-white",
  /** Same as navy, with an orange line above the title. */
  dusk: "bg-[linear-gradient(114deg,#10344a,#091c2c)] text-white",
  deep: "bg-[linear-gradient(114deg,#073b5a,#091c2c)] text-white",
  slate: "bg-[linear-gradient(114deg,#193347,#091c2c)] text-white",
  /** Same as slate, with an amber line above the title. */
  steel: "bg-[linear-gradient(114deg,#193347,#091c2c)] text-white",
  indigo: "bg-[linear-gradient(114deg,#1e316b,#091c2c)] text-white",
  black: "bg-[#071621] text-white",
  royal: "bg-[linear-gradient(114deg,#0a428f,#091c2c)] text-white",
  sky: "bg-[linear-gradient(114deg,#fff,#e6f2fc_115%)] text-ink",
  ocean: "bg-[linear-gradient(114deg,#004c50,#091c2c)] text-white",
  sea: "bg-[linear-gradient(114deg,#fff,#e1f4f0_115%)] text-ink",
  mint: "bg-[linear-gradient(114deg,#fff,#e1f4f0_115%)] text-ink",
  frost: "bg-[linear-gradient(114deg,#fff,#e1f4fb_115%)] text-ink",
  /** White with a line below. */
  paper: "border-b border-[#cedde2] bg-white text-ink",
  white: "bg-white text-ink",
  lilac: "bg-[linear-gradient(114deg,#fff,#eeefff_115%)] text-ink",
  cream: "bg-[linear-gradient(114deg,#fff,#fff1d9_115%)] text-ink",
  warm: "bg-[linear-gradient(114deg,#fff,#ffede2_115%)] text-ink",
} as const;

const columns = {
  half: "md:grid-cols-[1fr_1.18fr]",
  wide: "md:grid-cols-[1fr_1.375fr]",
  widest: "md:grid-cols-[1fr_1.88fr]",
} as const;

/** The same with the photo on the left. */
const flippedColumns = {
  half: "md:grid-cols-[1fr_1.18fr]",
  wide: "md:grid-cols-[1.02fr_1fr]",
  widest: "md:grid-cols-[1.02fr_1fr]",
} as const;

/** Colour of the small line above the title. */
const eyebrowTone = {
  navy: "light",
  dusk: "peach",
  deep: "sky",
  slate: "light",
  steel: "amber",
  indigo: "ice",
  black: "peach",
  royal: "aqua",
  sky: "blue",
  ocean: "aquaGreen",
  sea: "green",
  mint: "dark",
  frost: "teal",
  paper: "dark",
  white: "indigo",
  lilac: "indigo",
  cream: "rust",
  warm: "dark",
} as const;

export type HeroTone = keyof typeof tones;
export const isDark = (tone: HeroTone) =>
  ["navy", "dusk", "deep", "slate", "steel", "indigo", "black", "royal", "ocean"].includes(tone);

interface PageHeroProps {
  eyebrow: string;
  /** Each entry is one line of the heading. */
  title: string[];
  lead?: string;
  text: string;
  tone?: HeroTone;
  /** Breaks a title that only just fits into two lines on wide screens. */
  breakTitle?: boolean;
  /** Uses the size of a long title. */
  small?: boolean;
  /** White background instead of the light colour of the tone. */
  plain?: boolean;
  /** Shows the photo on the left. */
  flip?: boolean;
  /** Makes the photo as tall as the text. */
  stretch?: boolean;
  /** Less space above and below. */
  tight?: boolean;
  /** Share of the width given to the photo. */
  photo?: "half" | "wide" | "widest";
  /** Buttons under the text. */
  actions?: ReactNode;
  /** Photo or tiles beside the text. Without them the banner is low. */
  children?: ReactNode;
}

/** Banner of every inner page. */
export function PageHero({
  eyebrow,
  title,
  lead,
  text,
  tone = "navy",
  breakTitle,
  small,
  plain,
  flip,
  stretch,
  tight,
  photo = "wide",
  actions,
  children,
}: PageHeroProps) {
  const dark = isDark(tone);
  /** One long line gets a smaller size, so it stays on two rows. */
  const long = small || (title.length === 1 && title[0].length >= 30);

  return (
    <section className={cn("overflow-hidden", tones[tone], plain && "bg-none bg-white")}>
      <div
        className={cn(
          "wrap grid items-center gap-[15px] py-[22px] md:gap-[3.27vw]",
          tight ? "md:py-7" : children ? "md:py-[2.15vw]" : "md:py-6",
          !!children && (flip ? flippedColumns[photo] : columns[photo]),
        )}
      >
        <div>
          <Eyebrow
            line
            tone={eyebrowTone[tone]}
            className="max-md:text-[10.5px] max-md:tracking-[0.1em] motion-safe:animate-rise"
          >
            {eyebrow}
          </Eyebrow>
          <h1
            className={cn(
              "mt-3 font-bold leading-[1.055] tracking-[-0.05em]",
              breakTitle && "md:max-w-[80%]",
              long ? "text-[clamp(27px,2.95vw,3.7rem)]" : "text-[clamp(30px,3.35vw,4.2rem)]",
            )}
          >
            {title.map((line, i) => (
              <span key={line} className="-mb-[0.16em] block overflow-hidden pb-[0.16em]">
                <span
                  style={{ animationDelay: `${i * 110}ms` }}
                  className="block text-balance origin-bottom-left motion-safe:animate-line-up"
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>
          <div className="[animation-delay:200ms] motion-safe:animate-rise">
            {lead && (
              <p className="mt-3 text-[17px] font-bold leading-[1.58] md:text-xl md:leading-[1.58] tracking-[-0.028em]">
                {lead}
              </p>
            )}
            <p
              className={cn(
                "mt-[21px] text-pretty text-[15px] leading-[1.45] md:text-base",
                !!children && "max-w-[555px]",
                dark ? "text-[#e6f2f7]" : "text-[#425665]",
              )}
            >
              {text}
            </p>
            {actions && <div className="mt-[35px] flex flex-wrap items-center gap-x-2 gap-y-2.5">{actions}</div>}
          </div>
        </div>
        {children && (
          <div
            className={cn(
              "[animation-delay:260ms] motion-safe:animate-rise",
              flip && "md:order-first",
              stretch && "md:self-stretch",
            )}
          >
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
