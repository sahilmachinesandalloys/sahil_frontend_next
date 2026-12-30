import type { ComponentProps, ReactNode } from "react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { JumpTo } from "@/components/sections/jump-to";
import { RowLinks } from "@/components/sections/row-links";
import { routes } from "@/lib/routes";
import { MarketClosing } from "./market-closing";
import { MarketExplorer } from "./market-explorer";
import { MarketSection } from "./market-section";

const hubs = [
  { label: "Countries", href: routes.marketCountries },
  { label: "Machine Markets", href: routes.machineMarkets },
  { label: "Industries & Applications", href: routes.industryMarkets },
];

interface MarketHubProps {
  name: string;
  href: string;
  explorer: ComponentProps<typeof MarketExplorer>;
  /** Line under the cards. */
  note?: string;
  jump: ComponentProps<typeof JumpTo>;
  /** Banner. */
  children: ReactNode;
}

/** Overview of countries, machine families or industries: banner, search with cards, and links to the other two. */
export function MarketHub({ name, href, explorer, note, jump, children }: MarketHubProps) {
  return (
    <>
      <Breadcrumbs
        parents={[{ label: "Global Markets", href: routes.globalMarkets }]}
        current={{ label: name, href }}
      />
      {children}
      <section className="section-y">
        <div className="wrap">
          <MarketExplorer {...explorer} />
          {note && (
            <p className="mt-5 rounded-r-card border-l-[3px] border-[#de5026] bg-[#f1f4f6] px-[22px] py-4 text-sm leading-[1.61] text-[#3a5061]">
              {note}
            </p>
          )}
        </div>
      </section>
      <MarketSection title="Explore Global Markets" sand>
        <RowLinks links={hubs.filter((hub) => hub.href !== href)} />
      </MarketSection>
      <JumpTo {...jump} />
      <MarketClosing topic={`International enquiry · ${name}`} />
    </>
  );
}
