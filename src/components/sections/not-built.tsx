import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { routes } from "@/lib/routes";

export const notBuiltMetadata: Metadata = { title: "Coming in a later step", robots: { index: false } };

/**
 * Temporary message for pages that are not built yet, so every link can be tested.
 * Before launch: delete this file and `app/[...slug]`, and call `notFound()` in the product pages instead.
 */
export function NotBuilt({ path }: { path: string[] }) {
  return (
    <section className="wrap py-20 md:py-28">
      <Eyebrow line>Coming in a later step</Eyebrow>
      <h1 className="mt-4 text-title font-bold">This page is not built yet</h1>
      <p className="mb-6 mt-3 break-words text-body">
        The link works. Page: {path.map(decodeURIComponent).join(" / ")}
      </p>
      <Button href={routes.home}>Back to Home</Button>
    </section>
  );
}
