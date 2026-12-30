import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { HeroLinks } from "@/components/sections/hero-links";
import { PhotoHero } from "@/components/sections/photo-hero";
import { ResourcesSupport } from "@/components/sections/resources-support";
import { SalesCta } from "@/components/sections/sales-cta";
import { TopicBar } from "@/components/sections/topic-bar";
import { Assistant } from "@/components/tools/assistant";
import { TextLink } from "@/components/ui/text-link";
import { routes } from "@/lib/routes";

const title = "Enquiry assistant";
const summary = "Choose what you need and follow a direct route to a machine, spare part or team.";

export const metadata: Metadata = {
  title,
  description: summary,
  alternates: { canonical: routes.assistant },
};

const shortcuts = [
  { label: "Sales", href: routes.contact },
  { label: "Service", href: routes.technicalSupport },
  { label: "Spare parts", href: routes.spareParts },
];

export default function EnquiryAssistantPage() {
  return (
    <>
      <TopicBar topic="Application engineering">
        <TextLink href={routes.findByWorkpiece}>Choose by workpiece</TextLink>
      </TopicBar>
      <Breadcrumbs current={{ label: title, href: routes.assistant }} />
      <PhotoHero eyebrow="Guided help" title={title} text={summary} image="/images/menu/turn.jpg">
        <HeroLinks links={shortcuts} />
      </PhotoHero>
      <Assistant />
      <ResourcesSupport />
      <SalesCta />
    </>
  );
}
