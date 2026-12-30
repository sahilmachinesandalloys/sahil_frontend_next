import { CaptionPhoto } from "@/components/sections/caption-photo";
import { StepsPhoto } from "@/components/sections/steps-photo";
import type { Solution } from "@/lib/solutions";

/** Line drawings: a blank on a table, a tilting head and a two-sided station. */
const drawings = {
  block: {
    lines:
      "M55 170 250 210 380 142 182 106Z M55 170v17l195 41 130-68v-18 M250 210v18 M100 153V80l32-16 182 33v70 M100 80l181 35 33-18 M281 115v68 M128 155v-50l128 25v51 M152 145l85 17 M95 239l41-22m-27 16-31-6m31 6v-40",
    accent: "M95 73l32-16 190 33",
  },
  tilt: {
    lines:
      "M68 195l148 40 169-53-153-34z M68 195v17l148 40 169-53v-17 M216 234v18 M152 139l85 23 90-32-92-23z M152 139v30l85 23 90-32v-30 M237 162v30 M243 17l37 20-45 73-37-21z M208 95l-18 30 14 8 18-30 M188 19a107 107 0 0 1 82 115",
    accent: "M227 18l-64 110m-2-16 2 16 14-8",
  },
  station: {
    lines:
      "M50 65h110v140H50z M278 65h110v140H278z M85 106h242v58H85z M109 106v58m191-58v58 M27 135h382 M181 79h75m-12-6 12 6-12 6m-51-12-12 6 12 6 M73 225h292 M73 217v16m292-16v16",
    accent: "M168 135h102m-12-9 12 9-12 9",
  },
};

const numbered = (steps: string[]) => steps.map((step, i) => [String(i + 1).padStart(2, "0"), step]);

/** Banner picture of a solution: a photo with a caption or three steps, or a drawing when there is no photo. */
export function SolutionVisual({ hero }: { hero: Solution["hero"] }) {
  const { label, caption, steps = [], photo, ruler, size } = hero;
  const drawing = drawings[hero.drawing ?? "block"];

  if (!photo)
    return (
      <div className="flex h-full flex-col justify-between rounded-card bg-[#084682] bg-[linear-gradient(#ffffff0f_1px,transparent_1px),linear-gradient(90deg,#ffffff0f_1px,transparent_1px)] bg-size-[22px_22px] px-6 pb-4 pt-2 text-white shadow-[6px_6px_0_rgb(182_74_25/0.12)]">
        <svg
          aria-hidden="true"
          viewBox="0 0 440 280"
          fill="none"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-40 w-full md:h-[clamp(200px,16.44vw,290px)]"
        >
          <path stroke="currentColor" opacity=".9" d={drawing.lines} />
          <path stroke="#ff8150" strokeWidth="3" d={drawing.accent} />
        </svg>
        <ol className="grid grid-cols-3 gap-1.5 text-center">
          {numbered(steps).map(([number, step]) => (
            <li key={step} className="text-sm font-bold leading-[1.35]">
              <span className="mb-[3px] block text-xs leading-[1.35] text-[#ffb737]">{number}</span>
              {step}
            </li>
          ))}
        </ol>
      </div>
    );

  if (caption) {
    const large = size === "large" && "md:min-h-[clamp(220px,18.5vw,326px)] xl:-mr-[calc(var(--gutter)*0.79)]";
    return (
      <CaptionPhoto
        image={photo}
        label={label}
        caption={caption}
        tone="amber"
        bar={size === "large"}
        ruler={ruler}
        className={large || undefined}
      />
    );
  }
  return (
    <StepsPhoto
      image={photo}
      label={label}
      steps={steps}
      tone="amber"
      ruler={ruler}
      className={size === "low" ? "md:min-h-[clamp(200px,15vw,265px)]" : undefined}
    />
  );
}
