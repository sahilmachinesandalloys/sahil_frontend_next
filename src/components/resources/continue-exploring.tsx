import { RowLinks } from "@/components/sections/row-links";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import type { NavLink } from "@/types/navigation";

interface ContinueExploringProps {
  title?: string;
  back: NavLink;
  links: NavLink[];
}

/** Links to related pages, with the way back to the list. */
export function ContinueExploring({ title = "Continue exploring", back, links }: ContinueExploringProps) {
  return (
    <section className="section-y bg-mist">
      <div className="wrap">
        <SectionHeading title={title} bar className="mb-4">
          <TextLink href={back.href} className="min-h-[43px] max-md:mt-3.5">
            Back to {back.label}
          </TextLink>
        </SectionHeading>
        <RowLinks links={links} compact />
      </div>
    </section>
  );
}
