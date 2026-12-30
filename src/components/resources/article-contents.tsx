import { Icon } from "@/components/ui/icon";
import { SectionLink } from "@/components/ui/section-link";
import { anchor } from "@/lib/anchor";

/** Numbered list of the headings in an article. */
export function ArticleContents({ titles }: { titles: string[] }) {
  return (
    <nav id="contents" aria-label="In this article" className="border-t border-[#d7dbdb] pt-1">
      <p className="flex items-center justify-between gap-2.5 py-3">
        <strong className="text-[11.5px] uppercase leading-[1.35] tracking-[0.105em]">In this article</strong>
        <span className="text-[13.8px] leading-[1.35] text-[#485158]">1 min read</span>
      </p>
      <ol className="border-b border-[#d7dbdb]">
        {titles.map((title, i) => (
          <li key={title} className="border-t border-[#d7dbdb]">
            <SectionLink
              section={anchor(title)}
              className="group flex min-h-[43px] items-center gap-3.5 py-2.5 text-[15.2px] font-bold leading-[1.35] transition-colors hover:text-brand-dark"
            >
              <span className="text-xs text-brand-dark">{String(i + 1).padStart(2, "0")}</span>
              {title}
              <Icon
                name="arrowRight"
                className="ml-auto size-4 rotate-90 text-brand-dark transition-transform group-hover:translate-y-0.5"
              />
            </SectionLink>
          </li>
        ))}
      </ol>
    </nav>
  );
}
