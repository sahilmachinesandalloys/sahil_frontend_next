import { cn } from "@/lib/cn";
import { Icon } from "./icon";

interface StepButtonsProps {
  /** Name of the list, read by screen readers. */
  label: string;
  onStep: (step: 1 | -1) => void;
  atStart: boolean;
  atEnd: boolean;
}

const steps = [
  ["Previous", "arrowLeft", -1],
  ["Next", "arrowRight", 1],
] as const;

/** Previous and next buttons of every row that can be moved sideways. */
export function StepButtons({ label, onStep, atStart, atEnd }: StepButtonsProps) {
  return (
    <div className="flex gap-1.5 md:gap-[5px]">
      {steps.map(([name, icon, step]) => (
        <button
          key={name}
          type="button"
          aria-label={`${name}: ${label}`}
          disabled={step < 0 ? atStart : atEnd}
          onClick={() => onStep(step)}
          className={cn(
            "grid size-11 place-items-center rounded-sm border border-[#c6d2d9] bg-white transition md:h-10",
            "hover:border-ink disabled:cursor-default disabled:opacity-40 disabled:hover:border-[#c6d2d9]",
          )}
        >
          <Icon name={icon} />
        </button>
      ))}
    </div>
  );
}
