import type { Metadata } from "next";
import { AppStores } from "@/components/company/app-stores";
import { SocialCards } from "@/components/company/social-cards";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { CaptionPhoto } from "@/components/sections/caption-photo";
import { DarkBand } from "@/components/sections/dark-band";
import { JumpTo } from "@/components/sections/jump-to";
import { LinkCards } from "@/components/sections/link-cards";
import { PageHero } from "@/components/sections/page-hero";
import { ResourcesSupport } from "@/components/sections/resources-support";
import { SalesCta } from "@/components/sections/sales-cta";
import { StepNav } from "@/components/sections/step-nav";
import { blockLink, TextBlock } from "@/components/sections/text-block";
import { TileStrip } from "@/components/sections/tile-strip";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionLink } from "@/components/ui/section-link";
import { textLinkClass } from "@/components/ui/text-link";
import { company } from "@/data/company";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Digital Platforms",
  description:
    "Discover the official website, Sahil CNC app, social channels and technical resources of Sahil Machines and SURAJ machine tools.",
  alternates: { canonical: routes.digitalPlatforms },
};

const tiles = [
  { label: "Machining films", href: routes.videos, image: "/images/menu/boring.jpg", cover: true },
  { label: "Technical articles", href: routes.technicalArticles, image: "/images/menu/gear.jpg", cover: true },
  { label: "App support", href: routes.appSupport, image: "/images/menu/machine.jpg", cover: true },
];

const resources = [
  { label: "Media Centre", href: routes.mediaCentre, text: "Videos, catalogues and events" },
  { label: "News & Insights", href: routes.news, text: "Corporate news and industrial developments" },
  { label: "CNC Academy", href: routes.academy, text: "Technical knowledge and engineering education" },
  { label: "Global Markets", href: routes.globalMarkets, text: "International market and product information" },
  { label: "Products", href: routes.products, text: "Complete SURAJ machine tool portfolio" },
  { label: "CARE", href: routes.care, text: "OEM customer support and lifecycle services" },
];

const outside = { target: "_blank", rel: "noopener noreferrer", className: cn(textLinkClass, blockLink) };

export default function DigitalPlatformsPage() {
  return (
    <>
      <Breadcrumbs
        parents={[{ label: "Company", href: routes.company }]}
        current={{ label: "Connected Beyond Manufacturing.", href: routes.digitalPlatforms }}
      />
      <PageHero
        eyebrow="Explore the Sahil Machines digital ecosystem"
        title={["Connected Beyond Manufacturing."]}
        text="Discover our official digital platforms, mobile applications, manufacturing resources and communication channels. Stay connected with Sahil Machines and explore SURAJ machine tools, engineering capabilities and technical knowledge from anywhere in the world."
        tone="warm"
        photo="half"
        actions={
          <SectionLink
            section="experience"
            className="btn-primary inline-flex items-center justify-center gap-2.5 max-md:px-3.5! max-md:text-[13px]!"
          >
            Explore Our Platforms <Icon name="chevronDown" className="size-[1.1rem]" />
          </SectionLink>
        }
      >
        <CaptionPhoto
          image="/images/machines/bg-70.jpg"
          label="Explore"
          caption="Digital channels"
          className="md:min-h-[clamp(220px,18.93vw,334px)]"
        />
      </PageHero>

      <TileStrip eyebrow="Quick access" title="Choose a digital resource" items={tiles} />
      <StepNav
        warm
        items={[
          { label: "Connect With Us", section: "social" },
          { label: "Connect Directly With Sahil Machines", section: "whatsapp" },
          { label: "Your Digital Resource Centre", section: "resources" },
        ]}
      />

      <section id="experience" className="section-y">
        <div className="wrap">
          <SectionHeading
            size="title"
            title="Experience Sahil Machines Digitally"
            bar
            lead="Explore our machines, engineering capabilities and technical resources from anywhere through our official website and mobile application."
            className="mb-4"
          />
          <div className="grid items-center gap-[18px] md:grid-cols-2 md:gap-[52px]">
            <TextBlock
              title="Official Website"
              text="Discover our complete machine tool portfolio, manufacturing capabilities, industrial applications, engineering solutions and technical resources."
            >
              <a href={company.website.href} {...outside}>
                Visit Website
              </a>
            </TextBlock>
            <TextBlock
              title="Sahil CNC App"
              text="Explore SURAJ machine tools, product information and available technical resources through the official Sahil CNC mobile application."
            >
              <Button href={routes.app} className="mb-[22px] normal-case! max-md:px-3.5! max-md:text-[13px]!">
                Try The iOS & Android Preview
              </Button>
              <AppStores />
            </TextBlock>
          </div>
        </div>
      </section>

      <section id="social" className="section-y bg-sand">
        <div className="wrap">
          <SectionHeading
            size="title"
            title="Connect With Us"
            bar
            lead="Follow our manufacturing journey, machine demonstrations, engineering developments and corporate updates across our official digital platforms."
            className="mb-4"
          />
          <SocialCards />
        </div>
      </section>

      <section id="whatsapp" className="section-y">
        <div className="wrap">
          <SectionHeading size="title" title="Connect Directly With Sahil Machines" bar className="mb-4" />
          <TextBlock
            title={`WhatsApp · ${company.phone.label}`}
            text="Connect with our team for machine enquiries, technical discussions, product information and customer assistance."
          >
            <a href={company.whatsapp} {...outside}>
              WhatsApp Us
            </a>
          </TextBlock>
        </div>
      </section>

      <section id="resources" className="section-y bg-sand">
        <div className="wrap">
          <SectionHeading
            size="title"
            title="Your Digital Resource Centre"
            bar
            lead="Access our complete range of digital resources, technical information and customer support services."
            className="mb-4"
          />
          <LinkCards cards={resources} />
        </div>
      </section>

      <JumpTo label="Channel" links={resources} />
      <DarkBand
        accent
        title="Stay Connected. Stay Informed."
        text={`Your manufacturing partner, wherever you are. ${company.salesEmail} · ${company.website.label}`}
      >
        <Button href={routes.contact}>Contact Sahil Machines</Button>
      </DarkBand>
      <ResourcesSupport />
      <SalesCta />
    </>
  );
}
