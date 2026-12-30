import { TopicButton } from "@/components/enquiry/topic-button";
import { DarkBand } from "@/components/sections/dark-band";
import { ResourcesSupport } from "@/components/sections/resources-support";
import { SalesCta } from "@/components/sections/sales-cta";
import { Button } from "@/components/ui/button";
import { FollowBand } from "@/components/resources/follow-band";
import { routes } from "@/lib/routes";

/** Last sections of every Global Markets page. `topic` is written in the enquiry form. */
export function MarketClosing({ topic, follow }: { topic: string; follow?: boolean }) {
  return (
    <>
      <DarkBand
        title="Discuss your project with our team in India."
        text="Share your destination, workpiece and production requirements so our engineers can review the application."
      >
        <TopicButton topic={topic}>International enquiry</TopicButton>
        <Button href={routes.care} variant="ghost">
          Explore CARE
        </Button>
      </DarkBand>
      {follow && <FollowBand name="Global Markets" />}
      <ResourcesSupport />
      <SalesCta />
    </>
  );
}
