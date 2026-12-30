import type { Metadata } from "next";
import { WorkspaceCards } from "@/components/account/workspace-cards";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PhotoHero } from "@/components/sections/photo-hero";
import { SalesCta } from "@/components/sections/sales-cta";
import { TileStrip } from "@/components/sections/tile-strip";
import { SectionHeading } from "@/components/ui/section-heading";
import { publicResources } from "@/data/workspaces";
import { routes } from "@/lib/routes";

const title = "Account access";
const summary = "Explore customer, dealer and supplier tools. This preview uses public resources only.";

export const metadata: Metadata = {
  title,
  description: summary,
  alternates: { canonical: routes.account },
};

export default function AccountPage() {
  return (
    <>
      <Breadcrumbs current={{ label: title, href: routes.account }} />
      <PhotoHero eyebrow="Portal preview" title={title} text={summary} image="/images/home/plant.jpg" />
      <section className="section-y">
        <div className="wrap">
          <SectionHeading bar title="Choose your workspace" className="mb-4" />
          <WorkspaceCards />
        </div>
      </section>
      <TileStrip eyebrow="Quick access" title="Public resources" items={publicResources} />
      <SalesCta />
    </>
  );
}
