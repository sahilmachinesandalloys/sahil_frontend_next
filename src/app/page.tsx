import { AppPromo } from "@/components/home/app-promo";
import { FeaturedModel } from "@/components/home/featured-model";
import { FindMachine } from "@/components/home/find-machine";
import { HeroSlider } from "@/components/home/hero-slider";
import { MachineShowcase } from "@/components/home/machine-showcase";
import { QuickLinks } from "@/components/home/quick-links";
import { ShopFloorGallery } from "@/components/home/shop-floor-gallery";
import { StartWithPart } from "@/components/home/start-with-part";
import { WorkpiecePicker } from "@/components/home/workpiece-picker";
import { CtaBand } from "@/components/sections/cta-band";
import { ImageCardGrid } from "@/components/sections/image-card-grid";
import { ResourcesSupport } from "@/components/sections/resources-support";
import { StatsStrip } from "@/components/sections/stats-strip";
import { StoryCardGrid } from "@/components/sections/story-card-grid";
import { WorksBanner } from "@/components/sections/works-banner";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { companyStats, heroSlides, industryCards, shopFloorPhotos, showcaseTabs, stories } from "@/data/home";
import { hrefOf } from "@/lib/catalogue";
import { routes } from "@/lib/routes";

export default function HomePage() {
  return (
    <>
      <HeroSlider slides={heroSlides} photos={shopFloorPhotos} filmModelHref={hrefOf("m3-0-0-4-0")} />
      <QuickLinks />
      <WorkpiecePicker />
      <FindMachine />
      <MachineShowcase tabs={showcaseTabs} />
      <FeaturedModel />

      <section className="bg-sand">
        <ShopFloorGallery photos={shopFloorPhotos} />
        <StatsStrip stats={companyStats} label="Sahil Machines at a glance" />
      </section>

      <section className="section-y bg-sand">
        <div className="wrap">
          <SectionHeading title="Industries & applications" bar align="center" className="relative mb-4">
            {/* Sits in the middle of the row, over the second photo. */}
            <TextLink href={routes.findByWorkpiece} className="lg:absolute lg:right-[34%]">
              Choose by workpiece
            </TextLink>
            <TextLink href={routes.industries}>All industries</TextLink>
          </SectionHeading>
          <ImageCardGrid cards={industryCards} />
        </div>
      </section>

      <StartWithPart />
      <WorksBanner />

      <section className="section-y">
        <div className="wrap">
          <SectionHeading title="From the machine shop" bar align="center" className="mb-4">
            <TextLink href={routes.mediaCentre}>Media Centre</TextLink>
          </SectionHeading>
          <StoryCardGrid stories={stories} />
        </div>
      </section>

      <AppPromo />
      <ResourcesSupport />
      <CtaBand />
    </>
  );
}
