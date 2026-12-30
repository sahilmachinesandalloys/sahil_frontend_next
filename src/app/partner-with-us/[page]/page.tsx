import type { Metadata } from "next";
import { DestinationPhoto } from "@/components/company/destination-photo";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { ApplicationForm, ApplicationProvider, CategoryCards } from "@/components/partners/application";
import { ProductPortfolio } from "@/components/partners/product-portfolio";
import { ScrollButton } from "@/components/resources/scroll-button";
import { NotBuilt, notBuiltMetadata } from "@/components/sections/not-built";
import { NumberedCards } from "@/components/sections/numbered-cards";
import { PageHero } from "@/components/sections/page-hero";
import { PhotoChecklist } from "@/components/sections/photo-checklist";
import { ProjectNotes } from "@/components/sections/project-notes";
import { QuickQuestion } from "@/components/sections/quick-question";
import { RowLinks } from "@/components/sections/row-links";
import { SalesCta } from "@/components/sections/sales-cta";
import { SideNote } from "@/components/sections/side-note";
import { StepColumns } from "@/components/sections/step-columns";
import { StepNav } from "@/components/sections/step-nav";
import { Accordion } from "@/components/ui/accordion";
import { SectionHeading } from "@/components/ui/section-heading";
import { countries } from "@/data/countries";
import { partnerPages } from "@/data/partners";
import { catalogue, slugOf } from "@/lib/catalogue";
import { routes } from "@/lib/routes";

type Props = { params: Promise<{ page: string }> };

export const generateStaticParams = () => partnerPages.map(({ href }) => ({ page: slugOf(href) }));

const find = async (params: Props["params"]) => {
  const { page } = await params;
  return partnerPages.find(({ href }) => slugOf(href) === page);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const partner = await find(params);
  if (!partner) return notBuiltMetadata;
  return { title: partner.title, description: partner.text, alternates: { canonical: partner.href } };
}

const toolNames = { checks: "Preparation checklist", notes: "Project notes", questions: "Review questions" };
const divisions = catalogue.divisions.map(({ name }) => name);

export default async function PartnerPage({ params }: Props) {
  const partner = await find(params);
  if (!partner) return <NotBuilt path={["partner-with-us", (await params).page]} />;

  const { title, tool, short, categories, criteria, portfolio, process, resources, form } = partner;
  const enquiryHref = `${routes.contact}?type=${form.enquiry}`;

  return (
    <ApplicationProvider categories={categories.names}>
      <Breadcrumbs
        parents={[{ label: "Partner With Us", href: routes.partners }]}
        current={{ label: title, href: partner.href }}
      />
      <PageHero
        eyebrow={partner.eyebrow}
        title={[title]}
        text={partner.text}
        tone="sea"
        photo="half"
        flip={partner.flip}
        tight={partner.tight}
        actions={
          <>
            <ScrollButton section="application" look="orange">
              {partner.start}
            </ScrollButton>
            <ScrollButton section="criteria" look="white">
              View eligibility
            </ScrollButton>
          </>
        }
      >
        {partner.hero ? (
          <PhotoChecklist {...partner.hero} tone="green" />
        ) : (
          <DestinationPhoto image="/images/markets/cargo-ship.jpg" countries={countries} large shadow />
        )}
      </PageHero>

      <ProjectNotes
        eyebrow={toolNames[tool.kind]}
        title={tool.title}
        fields={tool.fields}
        checks={tool.kind === "checks"}
        questions={tool.kind === "questions"}
        subject={title}
        enquiryHref={enquiryHref}
      />
      <StepNav
        tone="green"
        items={[
          { label: categories.title, section: "categories" },
          { label: portfolio, section: "portfolio" },
          { label: process.title, section: "process" },
          { label: "Relevant resources", section: "resources" },
        ]}
      />
      <QuickQuestion title={short.title} question={short.question} subject={title} enquiryHref={enquiryHref} />

      <section id="categories" className="section-y">
        <div className="wrap">
          <SectionHeading
            size="title"
            bar
            title={categories.title}
            lead="Choose a category to start your application."
          />
          <CategoryCards />
        </div>
      </section>

      <section id="criteria" className="section-y scroll-mt-24 bg-sand">
        <div className="wrap">
          <SectionHeading
            size="title"
            bar
            title={criteria.title}
            lead="Applications are reviewed individually against these criteria."
          />
          <RevealGroup>
            <ul className="my-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {criteria.points.map((point) => (
                <li key={point}>
                  <RevealItem
                    from="left"
                    className="flex items-start gap-3 border-t border-[#d7dcdb] py-[18px] pr-4 leading-[1.45] before:mt-2 before:size-[7px] before:shrink-0 before:rounded-full before:bg-[#cf390a]"
                  >
                    {point}
                  </RevealItem>
                </li>
              ))}
            </ul>
          </RevealGroup>
        </div>
      </section>

      <ProductPortfolio title={portfolio} />

      <section id="process" className="section-y bg-sand">
        <div className="wrap">
          <SectionHeading size="title" bar title={process.title} className="mb-4" />
          <StepColumns steps={process.steps} />
        </div>
      </section>

      <section id="resources" className="section-y">
        <div className="wrap">
          <SectionHeading size="title" bar title="Relevant resources" className="mb-4" />
          <RowLinks compact links={resources} />
        </div>
      </section>

      <section id="questions" className="section-y border-t border-[#e6ebec]">
        <div className="wrap">
          <SectionHeading size="title" bar title="Frequently asked questions" className="mb-4" />
          <Accordion
            size="list"
            defaultOpen={null}
            items={partner.faqs.map((faq) => ({
              title: faq.title,
              content: <p className="max-w-[808px] pr-7 leading-[1.61] text-[#555958]">{faq.text}</p>,
            }))}
          />
        </div>
      </section>

      <section id="application" className="section-y scroll-mt-24 bg-sand">
        <div className="wrap">
          <SectionHeading size="title" bar title={form.title} lead={form.text} className="mb-4" />
          <ApplicationForm
            subject={title}
            action={form.title}
            divisions={form.across ? ["Across divisions", ...divisions] : divisions}
            enquiryHref={enquiryHref}
          />
          <SideNote>{form.note}</SideNote>
        </div>
      </section>

      <section className="section-y">
        <div className="wrap">
          <SectionHeading size="title" bar title="Other partnership opportunities" className="mb-4" />
          <NumberedCards cards={partnerPages.filter((other) => other !== partner)} />
        </div>
      </section>
      <SalesCta />
    </ApplicationProvider>
  );
}
