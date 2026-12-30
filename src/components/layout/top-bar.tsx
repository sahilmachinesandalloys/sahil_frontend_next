import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { IndiaFlag } from "@/components/ui/india-flag";
import { topBarLinks } from "@/data/site";
import { routes } from "@/lib/routes";

export function TopBar() {
  return (
    <div className="bg-topbar text-xs text-[#fafbf9]">
      <div className="wrap flex h-[33px] items-center justify-between">
        <div className="flex items-center gap-2.5">
          <IndiaFlag />
          <Link href={routes.makeInIndia} className="flex min-h-6 items-center hover:underline">
            Make in India
          </Link>
          <span className="ml-2 hidden border-l border-white/40 pl-[19px] text-[#e3e9ef] sm:block">
            Manufacturing Excellence Since 1965
          </span>
        </div>
        <nav aria-label="Utility" className="hidden items-center gap-[19px] lg:flex">
          {topBarLinks.map((link) => (
            <Link key={link.label} href={link.href} className="flex min-h-6 items-center gap-1.5 hover:underline">
              {link.globe && <Icon name="globe" className="size-4" />}
              {link.label}
            </Link>
          ))}
        </nav>
        <Link href={routes.app} className="flex min-h-6 min-w-6 items-center justify-end hover:underline lg:hidden">
          App
        </Link>
      </div>
    </div>
  );
}
