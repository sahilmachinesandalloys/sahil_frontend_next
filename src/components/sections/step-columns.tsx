import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { cn } from "@/lib/cn";

interface StepColumnsProps {
  steps: { title: string; text: string }[];
  /** Smaller titles and no line across the top. More than three steps are always compact, five or six in a row. */
  compact?: boolean;
}

/** Numbered steps side by side, each under a line. */
export function StepColumns({ steps, compact }: StepColumnsProps) {
  const three = steps.length <= 3 && !compact;

  return (
    <RevealGroup
      className={cn(
        "grid",
        three
          ? "gap-[22px] border-t border-[#cedde2] pt-[22px] md:grid-cols-3 md:gap-[3.6vw]"
          : cn(
              "gap-4 md:gap-8",
              steps.length <= 3 ? "md:grid-cols-3" : "sm:grid-cols-2",
              steps.length > 5 ? "lg:grid-cols-6" : steps.length > 3 && "lg:grid-cols-5",
            ),
      )}
    >
      {steps.map(({ title, text }, i) => (
        <RevealItem
          key={title}
          from="tilt"
          className="relative border-t-2 border-[#d7dcdb] pt-4 before:absolute before:-top-0.5 before:left-0 before:h-0.5 before:w-10 before:bg-[#c54217]"
        >
          <p className="mt-0.5 font-bold leading-[1.55] tracking-[-0.025em] text-[#c54217]">
            {String(i + 1).padStart(2, "0")}
          </p>
          <h3
            className={cn(
              "font-bold leading-[1.19] tracking-[-0.027em]",
              three
                ? "my-2 text-[21px] md:mb-2.5 md:mt-4 md:text-[clamp(21px,1.59vw,28px)]"
                : "mb-2.5 mt-4 text-xl md:text-[clamp(20px,1.33vw,23.4px)]",
            )}
          >
            {title}
          </h3>
          <p className="text-pretty text-[0.97rem] leading-[1.62] text-[#4a5357]">{text}</p>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
