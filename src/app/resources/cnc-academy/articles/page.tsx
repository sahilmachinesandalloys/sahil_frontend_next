import type { Metadata } from "next";
import { ResourcePage } from "@/components/resources/resource-page";
import { knowledgePage } from "@/data/resource-pages";

export const metadata: Metadata = {
  title: knowledgePage.name,
  description: knowledgePage.summary,
  alternates: { canonical: knowledgePage.href },
};

export default function KnowledgePage() {
  return <ResourcePage page={knowledgePage} />;
}
