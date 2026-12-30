import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import type { SizeOption } from "@/lib/size-search";

/** Choices for a search with a size in it. Each opens "Find by workpiece" with the size filled in. */
export function SizeResults({ options, onSelect }: { options: SizeOption[]; onSelect?: () => void }) {
  return (
    <div className="mb-3 overflow-hidden rounded-card border border-[#cedde2] bg-[#f0f4f5]">
      <p className="px-3 pt-3 text-sm text-body">Which size do you mean?</p>
      <ul className="divide-y divide-line">
        {options.map(({ label, note, href }) => (
          <li key={href}>
            <Link
              href={href}
              onClick={onSelect}
              className="group flex items-center gap-3 px-3 py-3 hover:bg-mist focus-visible:-outline-offset-2"
            >
              <Icon name="tune" className="size-5 shrink-0 text-brand" />
              <span className="min-w-0 flex-1">
                <strong className="block">{label}</strong>
                <span className="block text-[0.8rem] text-body">{note}</span>
              </span>
              <Icon name="arrowRight" className="text-brand transition-transform group-hover:translate-x-1" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
