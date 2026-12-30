import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { company } from "@/data/company";
import { routes } from "@/lib/routes";

/** Shown when a page cannot be displayed. Offers another try and other ways to continue. */
export function ErrorMessage({ onRetry }: { onRetry: () => void }) {
  return (
    <section role="alert" className="wrap py-20 md:py-28">
      <Eyebrow line>Something went wrong</Eyebrow>
      <h1 className="mt-4 text-title font-bold">This page could not be shown</h1>
      <p className="mb-6 mt-3 max-w-[44rem] text-body">
        Please try again. If it happens again, call{" "}
        <a href={company.phone.href} className="whitespace-nowrap font-bold text-brand-dark hover:underline">
          {company.phone.label}
        </a>{" "}
        and we will help you directly.
      </p>
      <div className="flex flex-wrap gap-3">
        <Button onClick={onRetry}>Try again</Button>
        <Button href={routes.home} variant="outline">
          Back to home
        </Button>
        <Button href={routes.machines} variant="outline">
          All machines
        </Button>
      </div>
    </section>
  );
}
