import { Icon } from "@/components/ui/icon";
import { SectionLink } from "@/components/ui/section-link";
import { cn } from "@/lib/cn";

interface ScrollButtonProps {
  /** Id of the section to scroll to. */
  section: string;
  /** Shows an arrow that points down. */
  down?: boolean;
  /** Shows a small arrowhead in place of the arrow. `white` also changes the button. */
  look?: "orange" | "white";
  children: string;
}

/** Banner button that scrolls down the page. Orange unless `look` is white. */
export function ScrollButton({ section, down, look, children }: ScrollButtonProps) {
  return (
    <SectionLink
      section={section}
      className={cn(
        "inline-flex items-center justify-center gap-2.5",
        look === "white"
          ? "min-h-11 whitespace-nowrap rounded-sm border border-line bg-white px-4 text-[0.9rem] font-bold tracking-[-0.02em] text-charcoal transition hover:border-ink md:min-h-12 md:px-[1.35rem] md:text-[0.96rem]"
          : "btn-primary max-md:px-3.5! max-md:text-[13px]!",
        !look && (down ? "-mt-2" : "-mt-3.5"),
      )}
    >
      {children}{" "}
      {look ? (
        <Icon name="chevronDown" className="size-4" />
      ) : (
        <Icon name="arrowRight" className={cn(down && "rotate-90")} />
      )}
    </SectionLink>
  );
}
