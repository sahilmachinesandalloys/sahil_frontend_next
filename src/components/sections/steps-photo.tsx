import Image from "next/image";
import { cn } from "@/lib/cn";
import { Ruler } from "./ruler";

const tones = {
  amber: { panel: "border-[#ffb737] bg-[#193347]", text: "text-[#ffb737]" },
  blue: { panel: "border-[#95e2ff] bg-[#0b4185]", text: "text-[#95e2ff]" },
  orange: { panel: "border-[#ff8956] bg-[#10344a]", text: "text-[#ff8956]" },
} as const;

interface StepsPhotoProps {
  image: string;
  label?: string;
  steps: string[];
  tone?: keyof typeof tones;
  /** Ruler marks along the bottom. */
  ruler?: boolean;
  className?: string;
}

/** Banner photo with a row of numbered steps along the bottom. */
export function StepsPhoto({ image, label, steps, tone = "orange", ruler, className }: StepsPhotoProps) {
  const colours = tones[tone];

  return (
    <div
      className={cn(
        "relative flex h-full min-h-40 items-end overflow-hidden rounded-card",
        !className?.includes("min-h") && "md:min-h-[clamp(220px,18.5vw,326px)]",
        className,
      )}
    >
      <Image src={image} alt="" fill preload sizes="(min-width: 768px) 50vw, 95vw" className="object-cover" />
      <div
        className={cn(
          "relative w-full border-t-[3px] px-3 py-2.5 text-white md:px-5 md:pb-[19px] md:pt-[17px]",
          colours.panel,
        )}
      >
        <p
          className={cn(
            "mb-[5px] text-[10px] font-bold uppercase leading-[1.45] tracking-[0.12em] md:mb-2.5 md:text-[11px]",
            colours.text,
          )}
        >
          {label}
        </p>
        <ol className="grid grid-cols-3 gap-1.5">
          {steps.map((step, i) => (
            <li
              key={step}
              className="border-l border-white/33 pl-1.5 text-xs font-bold leading-[1.2] md:pl-2.5 md:text-sm md:leading-[1.35]"
            >
              <span className={cn("mb-0.5 block text-xs leading-[1.2] md:leading-[1.35]", colours.text)}>
                {String(i + 1).padStart(2, "0")}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </div>
      {ruler && <Ruler />}
    </div>
  );
}
