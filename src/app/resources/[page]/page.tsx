import type { Metadata } from "next";
import { ResourcePage } from "@/components/resources/resource-page";
import { NotBuilt, notBuiltMetadata } from "@/components/sections/not-built";
import { resourcePages } from "@/data/resource-pages";
import { slugOf } from "@/lib/catalogue";

type Props = { params: Promise<{ page: string }> };

export const generateStaticParams = () => resourcePages.map(({ href }) => ({ page: slugOf(href) }));

const find = async (params: Props["params"]) => {
  const { page } = await params;
  return resourcePages.find(({ href }) => slugOf(href) === page);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await find(params);
  if (!page) return notBuiltMetadata;
  return { title: page.name, description: page.summary, alternates: { canonical: page.href } };
}

export default async function ResourcesPage({ params }: Props) {
  const page = await find(params);
  return page ? <ResourcePage page={page} /> : <NotBuilt path={["resources", (await params).page]} />;
}
