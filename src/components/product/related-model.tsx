import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import type { MachineCardData } from "@/types/catalogue";
import { CompareButton } from "./compare-button";

interface RelatedModelProps {
  model: MachineCardData;
  /** Model of the current page; same-family machines can be compared with it. */
  currentId: string;
  /** Page of the machine's family. */
  familyHref: string;
  sameFamily: boolean;
}

/** Card under "Related products", with a compare or family link. */
export function RelatedModel({ model, currentId, familyHref, sameFamily }: RelatedModelProps) {
  const spec = model.specs[0];
  const action =
    "flex min-h-11 shrink-0 items-center gap-1.5 sm:min-h-10 text-[0.84rem] font-bold text-brand-dark hover:underline";

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-card border border-line bg-white transition duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-card">
      <Link href={model.href} className="group block flex-1 p-3 max-sm:flex max-sm:gap-3 sm:p-[min(1.25vw,20px)]">
        <span className="relative block h-24 max-sm:w-[110px] max-sm:shrink-0 max-sm:self-start sm:h-[clamp(130px,12.5vw,195px)]">
          <Image
            src={model.photo}
            alt={`${model.code} ${model.title}`}
            fill
            sizes="(min-width: 1024px) 22vw, 45vw"
            className="object-contain"
          />
        </span>
        <span className="block min-w-0">
          <h3 className="mt-4 max-sm:mt-0.5 text-base font-bold leading-[1.22] tracking-[-0.031em] sm:text-[clamp(1.04rem,1.35vw,1.26rem)] group-hover:text-brand-dark">
            {model.code}
          </h3>
          <p className="mt-[5px] text-[0.87rem] leading-[1.5] text-body sm:leading-[1.37]">{model.title}</p>
          {model.caption && (
            <p className="mt-[5px] text-[0.78rem] leading-[1.65] text-body sm:leading-[1.37]">{model.caption}</p>
          )}
        </span>
      </Link>
      <div className="flex flex-wrap items-center justify-between gap-x-2.5 border-t border-[#dedfdd] bg-[#fbfcfd] px-3 py-1.5 sm:px-[min(1.25vw,20px)] sm:py-2">
        {spec && (
          <p>
            <span className="block text-[0.78rem] leading-[1.37] text-body">{spec.label}</span>
            <strong className="mt-0.5 block leading-[1.37] text-charcoal">{spec.value}</strong>
          </p>
        )}
        {sameFamily ? (
          <CompareButton
            familyId={model.familyId}
            ids={[currentId, model.id]}
            className={action}
            ariaLabel={`Compare ${model.code}`}
            label={
              <>
                <Icon name="bars" className="size-[17px]" /> Compare
              </>
            }
          />
        ) : (
          <Link href={familyHref} className={action}>
            View family
          </Link>
        )}
      </div>
    </article>
  );
}
