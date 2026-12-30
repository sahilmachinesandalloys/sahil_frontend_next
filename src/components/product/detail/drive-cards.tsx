import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import type { ProductDetail } from "@/data/product-details";
import { cn } from "@/lib/cn";
import { ConfigureButton } from "../configure-button";
import { DetailSection, detailLink, detailText } from "./detail-section";

interface DriveCardsProps {
  drives: ProductDetail["drives"];
  code: string;
  factors: string[];
}

/** The drives of a machine with their speed on the same scale. */
export function DriveCards({ drives, code, factors }: DriveCardsProps) {
  const { title, maxSpeed, options } = drives;
  const scale = [0, 1, 2, 3, 4].map((step) => (maxSpeed / 4) * step);

  return (
    <DetailSection id="configurations" look="mist" eyebrow="Drive selection" title={title}>
      <RevealGroup className="grid gap-[18px] md:grid-cols-2">
        {options.map(({ id, label, title, speed, text, tone }) => (
          <RevealItem key={id} from="tilt">
            <article
              className={cn(
                "h-full rounded-card border-t-[3px] bg-white p-4 md:p-6",
                tone === "blue" ? "border-[#0b465f]" : "border-[#cc4314]",
              )}
            >
              <Eyebrow className="leading-[1.35]!">{label}</Eyebrow>
              <h3 className="mt-2 text-[21px] font-bold leading-[1.22] tracking-[-0.026em]">{title}</h3>
              <p className="mt-3 text-[31px] font-bold leading-[1.55] tracking-[-0.04em]">
                {speed.from}–{speed.to}
                <span className="block text-base leading-normal text-body">rpm</span>
              </p>
              <div aria-hidden="true" className="mt-3 text-[13px] leading-[1.55] text-[#3a5668]">
                <span className="relative block h-[7px] overflow-hidden rounded-full bg-[#e7eef2]">
                  <span
                    style={{
                      left: `${(speed.from / maxSpeed) * 100}%`,
                      right: `${100 - (speed.to / maxSpeed) * 100}%`,
                    }}
                    className={cn("absolute inset-y-0 rounded-full", tone === "blue" ? "bg-[#155371]" : "bg-[#d84b13]")}
                  />
                </span>
                <span className="mt-2 flex justify-between">
                  {scale.map((rpm) => (
                    <span key={rpm}>{rpm}</span>
                  ))}
                </span>
              </div>
              <p className={cn(detailText, "mb-2.5 mt-2.5")}>{text}</p>
              <ConfigureButton
                code={code}
                factors={factors}
                drives={options.map((option) => option.id)}
                drive={id}
                label={`Configure ${id === "VFD" ? id : id.toLowerCase()} →`}
                className={detailLink}
              />
            </article>
          </RevealItem>
        ))}
      </RevealGroup>
    </DetailSection>
  );
}
