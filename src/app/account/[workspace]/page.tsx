import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PreparationChecklist } from "@/components/account/preparation-checklist";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Reveal } from "@/components/motion/reveal";
import { HeroLinks } from "@/components/sections/hero-links";
import { PhotoHero } from "@/components/sections/photo-hero";
import { SalesCta } from "@/components/sections/sales-cta";
import { TileStrip } from "@/components/sections/tile-strip";
import { TopicBar } from "@/components/sections/topic-bar";
import { ArrowLinks } from "@/components/ui/arrow-links";
import { Button } from "@/components/ui/button";
import { TextLink } from "@/components/ui/text-link";
import { workspaceHref, workspaces } from "@/data/workspaces";
import { routes } from "@/lib/routes";

interface Props {
  params: Promise<{ workspace: string }>;
}

const findWorkspace = async (params: Props["params"]) => {
  const { workspace } = await params;
  return workspaces.find(({ id }) => id === workspace);
};

export const generateStaticParams = () => workspaces.map(({ id }) => ({ workspace: id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const workspace = await findWorkspace(params);
  if (!workspace) return {};
  return {
    title: `${workspace.name} dashboard`,
    description: workspace.text,
    alternates: { canonical: workspaceHref(workspace.id) },
  };
}

export default async function WorkspacePage({ params }: Props) {
  const workspace = await findWorkspace(params);
  if (!workspace) notFound();
  const { id, name, text, image, topic, shortcuts, tools, enquiry, checklist, quick } = workspace;
  const title = `${name} dashboard`;

  return (
    <>
      {topic && (
        <TopicBar topic={topic.label}>
          <TextLink href={topic.link.href}>{topic.link.label}</TextLink>
        </TopicBar>
      )}
      <Breadcrumbs
        parents={[{ label: "Account access", href: routes.account }]}
        current={{ label: title, href: workspaceHref(id) }}
      />
      <PhotoHero
        eyebrow="Workspace preview"
        title={title}
        text={text}
        image={image}
        actions={
          <Button href="#tools" iconAfter="arrowDown">
            {name} tools
          </Button>
        }
      >
        <HeroLinks links={shortcuts} />
      </PhotoHero>

      <section id="tools" className="section-y">
        <div className="wrap">
          <div className="mb-4 flex justify-end">
            <TextLink href={routes.account} className="min-h-[43px]">
              Change workspace
            </TextLink>
          </div>
          <div className="grid items-start gap-6 md:grid-cols-2">
            <Reveal from="left">
              <h2 className="mb-3.5 mt-[7px] text-[23px] font-bold leading-[1.22] tracking-[-0.035em]">
                {tools.title}
              </h2>
              <ArrowLinks links={tools.links} />
              <Button href={enquiry.href} className="mt-3.5">
                {enquiry.label}
              </Button>
            </Reveal>
            <Reveal from="right">
              <PreparationChecklist dashboard={title} enquiry={enquiry} {...checklist} />
            </Reveal>
          </div>
        </div>
      </section>

      <TileStrip eyebrow="Quick access" title={quick.title} items={quick.items} />
      <SalesCta />
    </>
  );
}
