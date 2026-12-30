import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { CookieChoices } from "@/components/legal/cookie-choices";
import { JumpList } from "@/components/sections/jump-list";
import { PageHero } from "@/components/sections/page-hero";
import { SalesCta } from "@/components/sections/sales-cta";
import { Button } from "@/components/ui/button";
import { routes } from "@/lib/routes";

const title = "Cookie preferences";
const summary =
  "Choose which optional categories to allow. This preview uses no tracking and keeps your choices in this browser.";

export const metadata: Metadata = {
  title,
  description: summary,
  alternates: { canonical: routes.cookiePreferences },
};

export default function CookiePreferencesPage() {
  return (
    <>
      <Breadcrumbs current={{ label: title, href: routes.cookiePreferences }} />
      <PageHero
        eyebrow="Your privacy"
        title={[title]}
        text={summary}
        tone="paper"
        photo="half"
        actions={
          <Button href={routes.cookies} variant="outline" className="-mt-3.5 border-ink! text-sm!">
            Cookie Policy
          </Button>
        }
      >
        <JumpList pale links={[{ label: "Read cookie policy", href: routes.cookies }]} />
      </PageHero>
      <CookieChoices />
      <SalesCta />
    </>
  );
}
