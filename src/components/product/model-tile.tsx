import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import type { MachineCardData } from "@/types/catalogue";
import type { View } from "./view-toggle";

interface ModelTileProps {
  model: MachineCardData;
  family?: string;
  view?: View;
  /** Lower row in the list. */
  compact?: boolean;
}

/** One machine in a catalogue listing, as a card or as a wide row. */
export function ModelTile({ model, family, view = "grid", compact }: ModelTileProps) {
  const specs = model.specs.slice(0, 2);
  const frame =
    "group overflow-hidden rounded-card border border-[#cedde2] bg-white transition duration-300 hover:border-brand hover:shadow-card";
  const more = (
    <span className="block pb-1.5 pt-2 text-sm font-bold leading-[1.32] text-[#ad370f] group-hover:underline">
      View product
    </span>
  );

  if (view === "list")
    return (
      <Link
        href={model.href}
        className={cn(
          frame,
          "relative grid grid-cols-[74px_1fr] items-center md:grid-cols-[102px_413fr_396fr_424fr_auto]",
        )}
      >
        <span className={cn("relative block h-[71px]", !compact && "md:h-[87px]")}>
          <Image src={model.photo} alt="" fill sizes="102px" className="object-contain p-[3px]" />
        </span>
        <span className="grid grid-cols-2 gap-x-1.5 p-2.5 md:contents">
          <strong className="col-span-2 mb-[5px] flex min-h-[38px] items-center tracking-[-0.036em] md:col-span-1 md:mb-0 md:pl-3.5 md:text-[clamp(1.19rem,1.6vw,1.625rem)]">
            {model.code}
          </strong>
          {[0, 1].map((i) => (
            <span key={i} className={cn("text-sm leading-[1.36]", i === 1 && "md:border-l md:border-line md:pl-3")}>
              {specs[i] && (
                <>
                  <span className="block text-[#515b62]">{specs[i].label}</span>
                  <b className="mt-0.5 block leading-[1.4] text-[#102b43] md:text-[15px]">{specs[i].value}</b>
                </>
              )}
            </span>
          ))}
        </span>
        <span className="pr-3.5 max-md:hidden">{more}</span>
        <Icon name="arrowRight" className="absolute right-3 top-5 size-[18px] text-[#ad370f] md:hidden" />
      </Link>
    );

  return (
    <Link href={model.href} className={cn(frame, "flex h-full flex-col hover:-translate-y-1")}>
      <span className="relative block h-[clamp(119px,10vw,176px)] border-b border-[#e2e6e7] bg-[#f5f6f5]">
        <Image
          src={model.photo}
          alt={`${model.code} ${model.title}`}
          fill
          sizes="(min-width: 1024px) 23vw, 45vw"
          className="object-contain p-[7px]"
        />
      </span>
      <span className="flex flex-1 flex-col p-[15px] md:p-[1.4vw]">
        {family && (
          <span className="mb-[11px] text-[13px] font-semibold leading-[1.45] tracking-[0.015em] text-[#626c70]">
            {family}
          </span>
        )}
        <strong className="text-xl leading-[1.19] tracking-[-0.036em] group-hover:text-brand-dark md:text-[clamp(1.25rem,1.68vw,1.69rem)]">
          {model.code}
        </strong>
        {model.caption && (
          <span className="mt-[11px] text-[13px] font-semibold leading-[1.45] tracking-[0.015em] text-[#626c70]">
            {model.caption}
          </span>
        )}
        <span className="mb-[17px] mt-[17px] block text-sm">
          {specs.map((spec) => (
            <span
              key={spec.label}
              className="flex items-baseline justify-between gap-2 border-b border-[#e2e6eb] py-[5px] leading-[1.4]"
            >
              <span className="text-[#515b62]">{spec.label}</span>
              <b className="text-right font-bold text-[#102b43]">{spec.value}</b>
            </span>
          ))}
        </span>
        <span className="mt-auto">{more}</span>
      </span>
    </Link>
  );
}
