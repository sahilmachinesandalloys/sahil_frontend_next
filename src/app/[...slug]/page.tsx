import { notFound } from "next/navigation";
import { NotBuilt, notBuiltMetadata } from "@/components/sections/not-built";

/** Temporary: parts of the site that still have pages to come. Delete this folder before launch. */
const sections = [
  "products",
  "industries",
  "solutions",
  "company",
  "resources",
  "care",
  "global-markets",
  "partner-with-us",
  "tools",
  "account",
  "legal",
];

export const metadata = notBuiltMetadata;

export default async function ComingSoonPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  if (!sections.includes(slug[0])) notFound();
  return <NotBuilt path={slug} />;
}
