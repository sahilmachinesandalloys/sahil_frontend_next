import type { ReactNode } from "react";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { cn } from "@/lib/cn";
import type { NavLink } from "@/types/navigation";

interface MarketSectionProps {
  id?: string;
  title: string;
  eyebrow?: string;
  lead?: string;
  /** Link beside the title. */
  link?: NavLink;
  /** Light grey background. */
  sand?: boolean;
  children: ReactNode;
}

/** Section of a Global Markets page, with the same heading everywhere. */
export function MarketSection({ id, title, eyebrow, lead, link, sand, children }: MarketSectionProps) {
  return (
    <section id={id} className={cn("section-y", sand && "bg-[#f5f5f2]")}>
      <div className="wrap">
        <SectionHeading title={title} eyebrow={eyebrow} lead={lead} bar={!eyebrow} className="mb-4">
          {link && (
            <TextLink href={link.href} className="min-h-[43px] max-md:mt-3.5">
              {link.label}
            </TextLink>
          )}
        </SectionHeading>
        {children}
      </div>
    </section>
  );
}
