import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import type { ModelMatch } from "@/lib/search";

/** Result rows shared by the header search and the page search boxes. */
export function ModelResults({ results, onSelect }: { results: ModelMatch[]; onSelect?: () => void }) {
  return (
    <ul className="divide-y divide-line">
      {results.map((model) => (
        <li key={model.id}>
          <Link
            href={model.href}
            onClick={onSelect}
            className="group flex items-center gap-4 px-3 py-2.5 hover:bg-mist focus-visible:-outline-offset-2"
          >
            <Image src={model.image} alt="" width={82} height={64} className="h-14 w-18 rounded-sm object-contain" />
            <span className="min-w-0 flex-1">
              <strong className="block">{model.code}</strong>
              <span className="block text-[0.8rem] text-body">{model.family}</span>
            </span>
            <Icon name="arrowRight" className="text-brand transition-transform group-hover:translate-x-1" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
