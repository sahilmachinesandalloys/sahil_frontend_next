import Image from "next/image";
import type { ReactNode } from "react";
import { AnimatedTitle } from "@/components/motion/animated-title";
import { Parallax } from "@/components/motion/parallax";
import { Reveal } from "@/components/motion/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { cn } from "@/lib/cn";

interface ImageTextSectionProps {
  image: string;
  imageAlt: string;
  eyebrow?: string;
  title: string;
  text?: string;
  /** "guide" has a larger title, a wider photo and smaller text. */
  look?: "standard" | "guide";
  /** Buttons or links under the text. */
  children?: ReactNode;
}

/** Large photo beside a title, text and buttons. */
export function ImageTextSection({ image, imageAlt, eyebrow, title, text, look, children }: ImageTextSectionProps) {
  const guide = look === "guide";
  return (
    <section className="section-y">
      <div
        className={cn(
          "wrap grid grid-cols-[minmax(0,1fr)] items-center gap-6 md:grid-cols-2",
          guide ? "md:gap-[4.76vw]" : "md:gap-[5vw]",
        )}
      >
        <Reveal
          from="wipe"
          className={cn("relative overflow-hidden rounded-card", guide ? "aspect-[1.88]" : "aspect-[1.65]")}
        >
          <Parallax>
            <Image src={image} alt={imageAlt} fill sizes="(min-width: 768px) 45vw, 90vw" className="object-cover" />
          </Parallax>
        </Reveal>
        <Reveal from="right">
          {eyebrow && <Eyebrow line>{eyebrow}</Eyebrow>}
          <AnimatedTitle
            text={title}
            className={cn(
              "font-bold",
              guide
                ? "text-balance text-[clamp(23px,2.75vw,3.03rem)] leading-[1.12] tracking-[-0.046em]"
                : "text-title",
              eyebrow && (guide ? "mt-[9px]" : "mt-3"),
            )}
          />
          {text ? (
            <p
              className={cn(
                "text-pretty text-body",
                guide
                  ? "mb-3 mt-[18px] text-[15px] leading-[1.58] md:mt-6"
                  : "mb-6 mt-4 leading-relaxed md:text-[1.06rem]",
              )}
            >
              {text}
            </p>
          ) : (
            <div className="mt-6" />
          )}
          {children}
        </Reveal>
      </div>
    </section>
  );
}
