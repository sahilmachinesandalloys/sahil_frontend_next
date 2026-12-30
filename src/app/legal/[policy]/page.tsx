import type { Metadata } from "next";
import { TopicButton } from "@/components/enquiry/topic-button";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ChoiceBar, choiceClass } from "@/components/legal/choice-bar";
import { PolicySelect } from "@/components/legal/policy-select";
import { PrintButton } from "@/components/legal/print-button";
import { JumpList } from "@/components/sections/jump-list";
import { NotBuilt, notBuiltMetadata } from "@/components/sections/not-built";
import { PageHero } from "@/components/sections/page-hero";
import { RowLinks } from "@/components/sections/row-links";
import { SalesCta } from "@/components/sections/sales-cta";
import { Button } from "@/components/ui/button";
import { SideNote } from "@/components/sections/side-note";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionLink } from "@/components/ui/section-link";
import { policies } from "@/data/policies";
import { slugOf } from "@/lib/catalogue";
import { routes } from "@/lib/routes";

type Props = { params: Promise<{ policy: string }> };

/** Number of buttons in "On this page". */
const TABS = 6;

/** Order of the "Other policies" list. */
const selectOrder = [routes.cookies, routes.terms, routes.accessibility, routes.privacy];

export const generateStaticParams = () => policies.map(({ href }) => ({ policy: slugOf(href) }));

const find = async (params: Props["params"]) => {
  const { policy } = await params;
  return policies.find(({ href }) => slugOf(href) === policy);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const policy = await find(params);
  if (!policy) return notBuiltMetadata;
  return { title: policy.title, description: policy.text, alternates: { canonical: policy.href } };
}

export default async function PolicyPage({ params }: Props) {
  const policy = await find(params);
  if (!policy) return <NotBuilt path={["legal", (await params).policy]} />;

  const { title, text, href, sections, action } = policy;
  const others = policies.filter((item) => item !== policy).map((item) => ({ label: item.title, href: item.href }));
  const isCookies = href === routes.cookies;
  const heading = "scroll-mt-28 text-[clamp(21.6px,1.68vw,30px)] font-bold leading-[1.12] tracking-[-0.03em]";

  return (
    <>
      <Breadcrumbs current={{ label: title, href }} />
      <PageHero eyebrow="Legal / Preview" title={[title]} text={text} tone="paper" photo="half">
        <JumpList
          pale
          links={[
            ...policies
              .filter((item) => item !== policy && [routes.privacy, routes.cookies].some((name) => name === item.href))
              .map((item) => ({ label: item.short, href: item.href })),
            { label: "Preferences", href: routes.cookiePreferences },
          ]}
        />
      </PageHero>

      <ChoiceBar eyebrow="Document guide" title="On this page">
        {sections.slice(0, TABS).map((section, i) => (
          <SectionLink key={section.title} section={`section-${i + 1}`} className={choiceClass()}>
            {i + 1}. {section.title}
          </SectionLink>
        ))}
      </ChoiceBar>
      <PolicySelect key={href} policies={selectOrder.flatMap((name) => others.filter((item) => item.href === name))} />

      <section className="section-y">
        <div className="wrap grid items-start print:block gap-[26px] md:grid-cols-[minmax(0,280px)_minmax(0,780px)] md:gap-[5vw]">
          <aside className="md:sticky md:top-28">
            <nav aria-label="In this document" className="mb-6">
              <strong className="block pb-[15px] text-[19px] leading-[1.55] tracking-[-0.012em]">
                In this document
              </strong>
              <ol>
                {sections.map((section, i) => (
                  <li key={section.title} className="border-t border-[#cedde2]">
                    <SectionLink
                      section={`section-${i + 1}`}
                      className="block py-3 text-[15.2px] leading-[1.4] hover:text-brand-dark"
                    >
                      {section.title}
                    </SectionLink>
                  </li>
                ))}
              </ol>
            </nav>
            <PrintButton>Print document</PrintButton>
          </aside>

          <article data-print-article="">
            <p className="mb-4 hidden text-3xl font-bold print:block">Sahil Machines · {title}</p>
            <SideNote className="mb-5 max-w-[609px] leading-[1.68]!">
              Preview only. This example is for the website walkthrough and does not replace current policies or
              agreements.
            </SideNote>
            {sections.map((section, i) => (
              <div key={section.title} className="break-inside-avoid border-b border-[#d7dcdb] py-6">
                <h2 id={`section-${i + 1}`} className={`${heading} mb-3.5`}>
                  {i + 1}. {section.title}
                </h2>
                <div className="space-y-4 text-pretty text-[16.6px] leading-[1.68] text-[#555958] [&_a]:underline [&_a]:underline-offset-4 [&_li]:mb-3.5 [&_li]:text-ink [&_p]:max-w-[720px] [&_ul]:list-disc [&_ul]:pl-[22px]">
                  {section.body}
                </div>
              </div>
            ))}
            <div className="print:hidden">
              <h2 className={`${heading} mt-[5px]`}>{action}</h2>
              <div className="mt-3.5 flex flex-wrap gap-2.5">
                {isCookies && <Button href={routes.cookiePreferences}>Cookie preferences</Button>}
                <TopicButton
                  topic={title}
                  href={`${routes.contact}?type=general`}
                  variant={isCookies ? "outline" : "primary"}
                >
                  General enquiry
                </TopicButton>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="section-y bg-[#f4f4f2]">
        <div className="wrap">
          <SectionHeading bar size="title" title="Related documents" className="mb-4 md:mb-[18px]" />
          <RowLinks compact links={others} />
        </div>
      </section>
      <SalesCta />
    </>
  );
}
