import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { quickLinks } from "@/data/home";

export function QuickLinks() {
  return (
    <nav aria-label="Quick links" className="bg-[#0b293f] text-white">
      <div className="wrap">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {quickLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="group flex min-h-12 items-center gap-3 border-l border-white/25 px-3 text-[0.82rem] font-bold tracking-[-0.015em] hover:bg-white/10 max-lg:nth-[n+3]:border-t md:min-h-[58px] md:px-[17px] md:text-[0.94rem]"
            >
              <Icon name={link.icon} className="text-brand-soft" />
              {link.label}
              <Icon
                name="arrowUpRight"
                className="ml-auto size-4 text-brand-bright transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 max-md:hidden"
              />
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
