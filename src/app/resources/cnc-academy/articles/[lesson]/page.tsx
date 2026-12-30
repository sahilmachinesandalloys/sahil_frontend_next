import type { Metadata } from "next";
import { ArticlePage } from "@/components/resources/article-page";
import { NotBuilt, notBuiltMetadata } from "@/components/sections/not-built";
import { lessonArticles } from "@/data/articles";
import { slugOf } from "@/lib/catalogue";

type Props = { params: Promise<{ lesson: string }> };

export const generateStaticParams = () => lessonArticles.map(({ resource }) => ({ lesson: slugOf(resource.href) }));

const find = async (params: Props["params"]) => {
  const { lesson } = await params;
  return lessonArticles.find(({ resource }) => slugOf(resource.href) === lesson);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await find(params);
  if (!article) return notBuiltMetadata;
  const { title, text, href } = article.resource;
  return { title, description: text, alternates: { canonical: href } };
}

export default async function LessonPage({ params }: Props) {
  const article = await find(params);
  if (article) return <ArticlePage article={article} />;
  return <NotBuilt path={["resources", "cnc-academy", "articles", (await params).lesson]} />;
}
