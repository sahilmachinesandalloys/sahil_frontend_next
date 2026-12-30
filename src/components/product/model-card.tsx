import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { ReviewTag } from "@/components/ui/review-tag";
import type { MachineCardData } from "@/types/catalogue";

interface ModelCardProps {
  model: MachineCardData;
  view?: "grid" | "list";
  /** Small line above the code, e.g. the family name. */
  eyebrow?: string;
}

/** One machine, shown as a card or as a wide row. Reused by every product listing. */
export function ModelCard({ model, view = "grid", eyebrow }: ModelCardProps) {
  const list = view === "list";

  return (
    <Link
      href={model.href}
      className={cn(
        "group flex overflow-hidden rounded-card border border-[#cedde2] bg-white transition duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-card",
        list ? "flex-row items-center gap-3 p-3 md:gap-6 md:px-5 md:py-2.5" : "h-full flex-col",
      )}
    >
      <div
        className={cn(
          "relative shrink-0 bg-[#f4f5f2]",
          list ? "h-20 rounded-lg w-24 md:h-20 md:w-32" : "h-[125px] w-full md:h-[clamp(170px,14.74vw,260px)]",
        )}
      >
        <Image
          src={model.image}
          alt={`${model.code} ${model.title}`}
          fill
          sizes={list ? "160px" : "(min-width: 1024px) 23vw, 45vw"}
          className={cn("object-contain mix-blend-multiply", list ? "p-1.5" : "px-[13px] pb-2 pt-[17px]")}
        />
      </div>
      <div
        className={cn(
          "min-w-0 flex-1",
          !list && "border-t border-[#e2e8ea] px-[11px] pb-2.5 pt-2.5 md:px-[1.32vw] md:pb-[15px]",
        )}
      >
        {eyebrow && !list && <p className="mb-1.5 text-[0.72rem] font-bold leading-snug text-body">{eyebrow}</p>}
        <h3 className="text-lg font-bold leading-[1.22] tracking-[-0.031em] group-hover:text-brand-dark md:text-[clamp(1.15rem,1.45vw,1.6rem)]">
          {model.code}
        </h3>
        <p className="mt-1 text-[0.82rem] leading-[1.4] text-body md:text-[0.93rem] md:leading-[1.4]">{model.title}</p>
        {model.caption && <p className="mt-1 text-[0.72rem] text-body">{model.caption}</p>}
      </div>
      <dl
        className={cn(
          "text-[0.8rem] md:text-[0.85rem]",
          list
            ? "flex w-28 shrink-0 divide-line md:w-1/2 md:divide-x"
            : "mx-[11px] divide-y divide-line border-t border-line md:mx-[1.32vw]",
        )}
      >
        {model.specs.map((spec, i) => (
          <div
            key={spec.label}
            className={cn(
              list
                ? "min-w-0 flex-1 border-l border-line pl-3 md:px-6"
                : "flex flex-wrap items-center justify-between gap-x-2 gap-y-[3px] py-[15px] max-md:flex-col max-md:items-start",
              list && i > 0 && "max-md:hidden",
            )}
          >
            <dt className="text-body">{spec.label}</dt>
            <dd className="text-[14.7px] font-bold text-charcoal md:text-base">
              {spec.value} {spec.review && <ReviewTag />}
            </dd>
          </div>
        ))}
      </dl>
    </Link>
  );
}
