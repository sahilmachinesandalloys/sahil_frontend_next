import type { Metadata } from "next";
import { ArticlePage } from "@/components/resources/article-page";
import { NotBuilt, notBuiltMetadata } from "@/components/sections/not-built";
import { articles } from "@/data/articles";

type Props = { params: Promise<{ page: string; item: string }> };

export const generateStaticParams = () =>
  articles.map(({ resource }) => {
    const [, , page, item] = resource.href.split("/");
    return { page, item };
  });

const find = async (params: Props["params"]) => {
  const { page, item } = await params;
  return articles.find(({ resource }) => resource.href === `/resources/${page}/${item}/`);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await find(params);
  if (!article) return notBuiltMetadata;
  const { title, text, href } = article.resource;
  return { title, description: text, alternates: { canonical: href } };
}

export default async function ResourceArticlePage({ params }: Props) {
  const article = await find(params);
  if (article) return <ArticlePage article={article} />;
  const { page, item } = await params;
  return <NotBuilt path={["resources", page, item]} />;
}
