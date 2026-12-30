import Link from "next/link";
import { Fragment } from "react";
import { Icon } from "@/components/ui/icon";
import { routes } from "@/lib/routes";
import type { NavLink } from "@/types/navigation";

const SITE = "https://www.sahilcnc.com";

/** Trail from Home to the current page, also given to search engines. */
export function Breadcrumbs({ parents = [], current }: { parents?: NavLink[]; current: NavLink }) {
  const trail = [{ label: "Home", href: routes.home }, ...parents];
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [...trail, current].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      item: SITE + item.href,
    })),
  };

  return (
    <nav aria-label="Breadcrumb" className="wrap text-[13px] text-[#565c60]">
      <ol className="flex min-h-[52px] flex-wrap items-center gap-x-1.5 py-2 md:min-h-[47px] md:gap-x-2.5">
        {trail.map((item) => (
          <Fragment key={item.href}>
            <li>
              <Link href={item.href} className="flex min-h-6 items-center hover:text-brand hover:underline">
                {item.label}
              </Link>
            </li>
            <li aria-hidden="true">
              <Icon name="chevronRight" className="size-3" />
            </li>
          </Fragment>
        ))}
        <li aria-current="page" className="text-charcoal">
          {current.label}
        </li>
      </ol>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
    </nav>
  );
}
