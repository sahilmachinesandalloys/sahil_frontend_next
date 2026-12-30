import Image from "next/image";
import { cn } from "@/lib/cn";
import { Ruler } from "./ruler";

const tones = {
  amber: { box: "border-[#ffb737] bg-[#193347]", label: "text-[#ffb737]", bar: "bg-[#ffb737]" },
  green: { box: "border-[#8df4d2] bg-[#004c50]", label: "text-[#8df4d2]", bar: "bg-[#8df4d2]" },
  orange: { box: "border-[#ff8956] bg-[#10344a]", label: "text-[#ff8956]", bar: "bg-[#ff8956]" },
} as const;

interface CaptionPhotoProps {
  image: string;
  label?: string;
  caption: string;
  tone?: keyof typeof tones;
  /** Shows the caption very large on orange, for a year. */
  big?: boolean;
  /** Orange line under the photo. */
  underline?: boolean;
  /** Orange bar down the left side. */
  bar?: boolean;
  /** Ruler marks along the bottom. */
  ruler?: boolean;
  className?: string;
}

/** Banner photo with a caption box in the lower left corner. */
export function CaptionPhoto({
  image,
  label,
  caption,
  tone = "orange",
  big,
  underline,
  bar,
  ruler,
  className,
}: CaptionPhotoProps) {
  const colours = tones[tone];

  return (
    <div
      className={cn(
        "relative flex h-full min-h-40 items-end overflow-hidden rounded-card",
        !className?.includes("min-h") && "md:min-h-[clamp(200px,14.4vw,254px)]",
        underline && "border-b-4 border-[#ed5923]",
        className,
      )}
    >
      <Image src={image} alt="" fill preload sizes="(min-width: 768px) 50vw, 95vw" className="object-cover" />
      <p
        className={cn(
          "relative max-w-[93%] rounded-tr-card px-[15px] py-3 text-white md:py-[18px]",
          big ? "bg-[#cf3e0c] md:pl-[25px] md:pr-11" : cn("border-l-[5px] md:px-[25px]", colours.box),
        )}
      >
        <span
          className={cn(
            "mb-1 block text-[10.5px] font-bold uppercase leading-[1.45] tracking-[0.12em]",
            !big && colours.label,
          )}
        >
          {label}
        </span>
        <strong
          className={cn(
            "block leading-[1.14]",
            big
              ? "text-[50px] tracking-[-0.065em] md:text-[clamp(50px,7vw,123.5px)]"
              : "text-[19px] tracking-[-0.038em] md:text-[clamp(19px,1.8vw,31.75px)]",
          )}
        >
          {caption}
        </strong>
      </p>
      {bar && <span aria-hidden="true" className={cn("absolute inset-y-0 left-0 w-2", colours.bar)} />}
      {ruler && <Ruler />}
    </div>
  );
}
