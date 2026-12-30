import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ArticleLayout, articleText, articleTitle } from "@/components/resources/article-layout";
import { ContinueExploring } from "@/components/resources/continue-exploring";
import { FilmMoments } from "@/components/resources/film-moments";
import { JumpTo } from "@/components/sections/jump-to";
import { PageHero } from "@/components/sections/page-hero";
import { PhotoStory } from "@/components/sections/photo-story";
import { ResourcesSupport } from "@/components/sections/resources-support";
import { SalesCta } from "@/components/sections/sales-cta";
import { blockLink } from "@/components/sections/text-block";
import { TextLink } from "@/components/ui/text-link";
import { blogs, events, films, lessons } from "@/data/resources";
import { getModel } from "@/lib/catalogue";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";

const [film] = films;
const FILM = "film";
const drilling = { label: "Drilling and boring explained", href: routes.drillingLesson };
const videos = { label: "Videos", href: routes.videos };
const machine = getModel("m3-0-0-4-0");

const facts = [
  ["Ø40 mm", "U-drill diameter"],
  ["1,200 rpm", "Recorded speed"],
  ["11 s", "Silent film"],
];

const stages = [
  {
    title: "Before contact",
    text: "Locate the drill, workpiece face and normal to the surface. Check the drawing for the entry angle.",
  },
  {
    title: "During drilling",
    text: "Look for chip evacuation and how the tool approaches the hole. The video shows one setup.",
  },
  {
    title: "After the cut",
    text: "A finished hole still needs a dimensional check. Ask for the diameter, position and depth report.",
  },
];

const moments = [
  { at: 0, label: "Cutting feed" },
  { at: 4.6, label: "Tool withdrawal" },
  { at: 6.2, label: "Dwell" },
  { at: 7.2, label: "Tool return" },
  { at: 9.7, label: "Cutting feed resumes" },
];

export const metadata: Metadata = {
  title: film.title,
  description: film.text,
  alternates: { canonical: film.href },
};

export default function FilmPage() {
  return (
    <>
      <Breadcrumbs
        parents={[{ label: "Media Centre", href: routes.mediaCentre }, videos]}
        current={{ label: film.title, href: film.href }}
      />
      <PageHero
        eyebrow={film.tag}
        title={[film.title]}
        text={film.text}
        tone="black"
        actions={
          <dl className="-mt-3.5 grid w-full max-w-[463px] grid-cols-3 gap-2 md:gap-[18px]">
            {facts.map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse gap-[5px] pr-3">
                <dt className="text-[12.5px] leading-[1.3] text-[#e9f3f9] md:text-sm md:leading-[1.55]">{label}</dt>
                <dd className="whitespace-nowrap text-base font-bold leading-[1.12] tracking-[-0.025em] md:text-[clamp(16px,1.57vw,27.7px)]">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        }
      >
        <video
          id={FILM}
          controls
          playsInline
          preload="metadata"
          aria-label="Silent footage of a 40 mm U-drill machining on a Sahil vertical turn mill"
          src="/videos/u-drilling.mp4"
          className="h-[260px] w-full rounded-card bg-black md:h-[min(27vw,420px)]"
        />
      </PageHero>

      <PhotoStory eyebrow="Machining film" title="Three stages to watch" chapters={stages} />
      <JumpTo
        label="Related resources"
        links={[
          drilling,
          { label: `${machine.code} · Ram Type Vertical Turn Mill Machines`, href: machine.href },
          videos,
          { label: blogs[0].title, href: blogs[0].href },
          { label: events[0].title, href: events[0].href },
        ]}
      />

      <ArticleLayout machine={{ id: machine.id }} contact="Discuss this operation" topic={film.title}>
        <h2 className={articleTitle}>Reading the cut</h2>
        <p className={cn(articleText, "mt-[11px] md:mt-4")}>
          The control display appears above a close-up of the rotating U-drill. The drill feeds into the workpiece,
          withdraws, pauses and returns to the hole. After a brief second pause, cutting resumes.
        </p>
        <FilmMoments film={FILM} moments={moments} />
        <p
          className={cn(
            articleText,
            "mb-[1.25em] rounded-r-card border-l-[3px] border-[#de5026] bg-[#f1f4f6] px-[22px] py-4 text-[#3a5061]!",
          )}
        >
          The displayed speed belongs to this demonstration. Cutting data depends on material, inserts, toolholding and
          machine configuration.
        </p>
        <TextLink href={drilling.href} className={blockLink}>
          {drilling.label}
        </TextLink>
      </ArticleLayout>

      <ContinueExploring
        back={videos}
        links={[
          { label: lessons[1].title, href: lessons[1].href },
          { label: "Planning a turned flange", href: routes.setupGuide },
          { label: "Plan a demonstration", href: routes.demonstration },
        ]}
      />
      <ResourcesSupport />
      <SalesCta />
    </>
  );
}
