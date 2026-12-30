import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { TextLink, textLinkClass } from "@/components/ui/text-link";
import { cn } from "@/lib/cn";
import type { MachineModel } from "@/types/catalogue";
import { CompareButton } from "./compare-button";

interface ModelRailProps {
  family: { id: string; name: string; href: string };
  models: MachineModel[];
  currentId: string;
}

const link = "min-h-11 text-[12.5px]! leading-[1.3] sm:min-h-10 sm:text-[14.4px]!";

/** Link back to the family and, when it has more models, a quick switch between them. */
export function ModelRail({ family, models, currentId }: ModelRailProps) {
  const next = models.find((model) => model.id !== currentId);

  return (
    <nav aria-label="Models in this family" className="border-b border-line">
      <div className="wrap py-[15px]">
        <div className="flex items-center justify-between gap-3">
          <TextLink href={family.href} className={link}>
            <Icon name="chevronLeft" className="size-4 shrink-0" /> {family.name}
          </TextLink>
          {next && (
            <CompareButton
              familyId={family.id}
              ids={[currentId, next.id]}
              className={cn(textLinkClass, link, "shrink-0")}
              label={
                <>
                  <Icon name="bars" className="size-[17px] max-sm:hidden" /> Compare Models
                </>
              }
            />
          )}
        </div>
        {next && (
          <ul className="scrollbar-none flex gap-1.5 overflow-x-auto md:justify-center">
            {models.map((model) => {
              const current = model.id === currentId;
              return (
                <li key={model.id} className="flex shrink-0">
                  <Link
                    href={model.href}
                    aria-current={current ? "page" : undefined}
                    className={cn(
                      "flex min-h-[77px] w-[91px] flex-col items-center justify-between rounded-card border px-4 py-[9px] text-center text-[12.2px] font-bold leading-[1.25] transition sm:h-[88px] sm:w-[172px] sm:text-[12.8px]",
                      current
                        ? "border-[#172429] bg-[#172429] text-white shadow-[inset_0_-3px_0_var(--color-brand)]"
                        : "border-[#dee2e3] bg-white hover:border-brand hover:text-brand-dark",
                    )}
                  >
                    <Image
                      src={model.image}
                      alt=""
                      width={92}
                      height={92}
                      className="h-[38px] w-auto max-w-full object-contain sm:h-[46px]"
                    />
                    {model.code}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </nav>
  );
}
