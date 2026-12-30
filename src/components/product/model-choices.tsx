import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import type { MachineModel } from "@/types/catalogue";

/** Picture cards for the models of one family. */
export function ModelChoices({ models, currentId }: { models: MachineModel[]; currentId: string }) {
  return (
    <ul className="scrollbar-none flex gap-1 overflow-x-auto pb-2.5 md:gap-2.5">
      {models.map((model) => {
        const current = model.id === currentId;
        return (
          <li key={model.id} className="min-w-[93px] flex-1">
            <Link
              href={model.href}
              aria-current={current ? "page" : undefined}
              className={cn(
                "flex flex-col items-center rounded-t-card border-b-[3px] px-1 py-1.5 text-[0.82rem] font-bold transition-colors md:py-[9px] md:text-[0.88rem]",
                current
                  ? "border-[#de5026] bg-[#f9fafb] text-[#a52e13]"
                  : "border-transparent hover:border-line hover:text-brand-dark",
              )}
            >
              <Image
                src={model.image}
                alt=""
                width={134}
                height={134}
                className="mb-2 h-12 w-full object-contain mix-blend-multiply md:h-[67px]"
              />
              {model.code}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
