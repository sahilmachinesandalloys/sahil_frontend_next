import Image from "next/image";
import type { ReactNode } from "react";
import { Parallax } from "@/components/motion/parallax";
import { Reveal } from "@/components/motion/reveal";
import { TextBlock } from "@/components/sections/text-block";
import { IndiaFlag } from "@/components/ui/india-flag";

const sizes = "(min-width: 768px) 45vw, 90vw";

interface WorksPhotoProps {
  image: string;
  alt: string;
  /** Shows a machine cut-out whole instead of filling the frame. */
  whole?: boolean;
  /** Line with the flag under the photo. */
  caption: string;
  title: string;
  text: string;
  /** Links under the text. */
  children: ReactNode;
}

/** Large photo from the works, with the Indian flag under it and text beside it. */
export function WorksPhoto({ image, alt, whole, caption, title, text, children }: WorksPhotoProps) {
  return (
    <div className="grid items-center gap-[18px] md:grid-cols-2 md:gap-[52px]">
      <figure>
        <Reveal
          from="wipe"
          className="relative h-[222px] overflow-hidden rounded-card md:h-[clamp(240px,24.9vw,439px)]"
        >
          {whole ? (
            <Image src={image} alt={alt} fill sizes={sizes} className="object-contain" />
          ) : (
            <Parallax>
              <Image src={image} alt={alt} fill sizes={sizes} className="object-cover" />
            </Parallax>
          )}
        </Reveal>
        <figcaption className="mt-4 flex items-center gap-3 text-[0.85rem] font-bold uppercase leading-[1.45] tracking-[0.095em] text-[#475b72]">
          <IndiaFlag className="h-5 w-[29px]" /> {caption}
        </figcaption>
      </figure>
      <TextBlock title={title} text={text}>
        {children}
      </TextBlock>
    </div>
  );
}
