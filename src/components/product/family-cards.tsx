import Image from "next/image";
import Link from "next/link";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import type { FamilyListing } from "@/types/catalogue";

interface FamilyCardsProps {
  families: FamilyListing[];
  /** Short names and texts, by family id. */
  short?: Record<string, { name: string; text: string; image?: string; noun?: string }>;
}

const columns = ["", "md:grid-cols-2", "md:grid-cols-3", "md:grid-cols-2 lg:grid-cols-4"];

/** Numbered families of a category. A single family has its photo beside the text. */
export function FamilyCards({ families, short }: FamilyCardsProps) {
  const count = (n: number) => String(n).padStart(2, "0");
  const single = families.length === 1;
  return (
    <RevealGroup className={cn("grid gap-3.5", short && "grid-cols-2", columns[families.length - 1])}>
      {families.map((family, i) => (
        <RevealItem key={family.id} from="tilt">
          <Link
            href={family.href}
            className={cn(
              "group flex h-full flex-col border-b-2 border-[#d9e0e3] pb-3 hover:border-brand",
              single && "max-md:gap-2 md:grid md:grid-cols-[1fr_1.2fr] md:gap-x-[5%] md:gap-y-2 md:pb-3.5",
            )}
          >
            <span
              className={cn(
                "relative block h-[clamp(120px,10.4vw,183px)] overflow-hidden rounded-card bg-[radial-gradient(#fff,#edf0f2)]",
                single && "md:row-span-3",
              )}
            >
              <Image
                src={short?.[family.id]?.image ?? family.models[0].image}
                alt=""
                fill
                sizes="(min-width: 768px) 30vw, 95vw"
                className="object-contain p-[3px] mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute left-0 top-0 rounded-br-lg bg-[#152026] px-1.5 py-1 text-[9px] font-bold leading-[1.4] tracking-[0.1em] md:px-2.5 md:py-[7px] md:text-[10px] text-white">
                {count(i + 1)} / {count(families.length)}
              </span>
            </span>
            <span
              className={cn(
                "mt-[27px] flex items-center justify-between gap-2 text-balance text-base font-bold leading-[1.12] tracking-[-0.032em] group-hover:text-brand-dark md:mt-8 md:text-[clamp(1.1rem,1.53vw,1.69rem)]",
                single && "md:mt-0! md:self-end",
              )}
            >
              {short?.[family.id]?.name ?? family.name}
              <Icon name="arrowUpRight" className="text-brand-dark" />
            </span>
            <span
              className={cn(
                "mb-2.5 mt-3.5 block text-sm leading-[1.45] text-[#53636c]",
                single && "max-md:mt-1.5 md:my-0!",
              )}
            >
              {short?.[family.id]?.text ?? family.intro}
            </span>
            <span
              className={cn(
                "mt-auto flex min-h-[27px] items-center gap-[9px] text-[13px] font-bold text-brand-dark",
                single && "md:mt-0! md:self-start",
              )}
            >
              Browse {family.models.length}{" "}
              {short?.[family.id]?.noun ?? (family.models.length === 1 ? "entry" : "models")}
              <Icon name="arrowRight" className="size-[1.1rem] transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
