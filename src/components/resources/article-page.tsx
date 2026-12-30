import { Reveal } from "@/components/motion/reveal";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { HeroPicture } from "@/components/sections/hero-picture";
import { PageHero } from "@/components/sections/page-hero";
import { PairCalculator } from "@/components/sections/pair-calculator";
import { ProjectNotes } from "@/components/sections/project-notes";
import { QuickQuestion } from "@/components/sections/quick-question";
import { ResourcesSupport } from "@/components/sections/resources-support";
import { SalesCta } from "@/components/sections/sales-cta";
import { Accordion } from "@/components/ui/accordion";
import { FactTable } from "@/components/ui/fact-table";
import { SectionLink } from "@/components/ui/section-link";
import { anchor } from "@/lib/anchor";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";
import type { Article } from "@/types/article";
import { ArticleContents } from "./article-contents";
import { ArticleLayout, articleLabel, articleText, articleTitle } from "./article-layout";
import { ArticleQuiz } from "./article-quiz";
import { ContinueExploring } from "./continue-exploring";
import { ScrollButton } from "./scroll-button";
import { TextDownload } from "./text-download";
import { VerticalTurningDrawing } from "./vertical-turning-drawing";

const KNOWLEDGE_CHECK = "Knowledge check";

/** Layout of every blog, press release, case study, whitepaper and lesson. The content comes from `data/articles.ts`. */
export function ArticlePage({ article }: { article: Article }) {
  const { resource, parents, hero, tool, sections, table, faq, quiz, worksheet } = article;
  const { title, href } = resource;
  const question = <QuickQuestion {...article.ask} subject={title} enquiryHref={routes.contact} />;

  return (
    <>
      <Breadcrumbs parents={parents} current={{ label: title, href }} />
      <PageHero
        eyebrow={resource.tag}
        title={[title]}
        text={resource.text}
        tone={hero.tone}
        flip={hero.flip}
        photo={hero.photo ?? "half"}
        stretch
        actions={
          <>
            <ScrollButton section="article" down>
              {article.action}
            </ScrollButton>
            {article.points && (
              <ol className="mt-0.5 w-full space-y-2">
                {article.points.map((point, i) => (
                  <li key={point} className="flex items-baseline gap-[11px] text-[15px] font-bold leading-[1.35]">
                    <span className="text-xs text-[#9d3c00]">{String(i + 1).padStart(2, "0")}</span>
                    {point}
                  </li>
                ))}
              </ol>
            )}
          </>
        }
      >
        <HeroPicture hero={hero} />
      </PageHero>

      {tool.kind === "calculator" ? (
        <>
          <PairCalculator tool={tool} />
          {question}
        </>
      ) : (
        <ProjectNotes
          eyebrow={tool.kind === "questions" ? "Review questions" : "Project notes"}
          title={tool.title}
          fields={tool.fields}
          questions={tool.kind === "questions"}
          subject={title}
          enquiryHref={routes.contact}
        />
      )}

      <ArticleLayout machine={article.machine} contact={article.contact} topic={title}>
        <ArticleContents titles={[...sections.map(({ title }) => title), ...(quiz ? [KNOWLEDGE_CHECK] : [])]} />
        {sections.map((section) => (
          <Reveal key={section.title}>
            <h2 id={anchor(section.title)} className={cn(articleTitle, "mb-[0.5em] mt-[1.45em]")}>
              {section.title}
            </h2>
            <p className={cn(articleText, "mb-[1.25em]")}>{section.text}</p>
            {section.drawing === "vertical-turning" && <VerticalTurningDrawing />}
          </Reveal>
        ))}
        {table && (
          <div className="[&_tr>:first-child]:w-[35%]!">
            <FactTable {...table} compact />
          </div>
        )}
        {faq && (
          <Accordion
            size="list"
            defaultOpen={null}
            items={[{ title: faq.question, content: <p className={articleText}>{faq.answer}</p> }]}
          />
        )}
        {quiz && (
          <Reveal className="my-7">
            <div id={anchor(KNOWLEDGE_CHECK)} className="rounded-card bg-sand p-[18px] md:p-8">
              <p className={articleLabel}>Check your understanding</p>
              <ArticleQuiz {...quiz} />
            </div>
          </Reveal>
        )}
        <div className="flex flex-wrap items-center gap-x-5">
          {worksheet && (
            <TextDownload
              label={worksheet.label}
              title={title}
              lines={worksheet.fields.map((field) => `${field} __________________`)}
            />
          )}
          <SectionLink
            section="contents"
            className="inline-flex min-h-11 items-center gap-2 text-[15.2px] font-bold text-brand-dark hover:underline"
          >
            Back to contents ↑
          </SectionLink>
        </div>
      </ArticleLayout>

      <ContinueExploring back={parents[parents.length - 1]} links={article.more} />
      {tool.kind !== "calculator" && question}
      <ResourcesSupport />
      <SalesCta />
    </>
  );
}
