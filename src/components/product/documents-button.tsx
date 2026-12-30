import Image from "next/image";
import { DialogButton } from "@/components/ui/dialog-button";
import { TextLink } from "@/components/ui/text-link";
import type { Brochure } from "@/data/product-media";
import { routes } from "@/lib/routes";

interface DocumentsButtonProps {
  code: string;
  family: { name: string; href: string };
  division: string;
  brochure?: Brochure;
  className?: string;
}

/** Lists the documents of one model. */
export function DocumentsButton({ code, family, division, brochure, className }: DocumentsButtonProps) {
  return (
    <DialogButton title={`${code} / Documents`} tone="navy" size="md" label="Documents" className={className}>
      <div className="p-5 md:p-6">
        <p className="text-[0.69rem] font-bold uppercase tracking-[0.1em] text-brand-dark">{family.name}</p>
        <h3 className="border-b border-line pb-3 text-2xl font-bold tracking-[-0.03em]">{code}</h3>
        {brochure && (
          <a
            href={brochure.href}
            target="_blank"
            rel="noopener"
            className="group flex items-center gap-4 border-b border-line py-4 hover:text-brand-dark"
          >
            <Image src={brochure.cover} alt="" width={58} height={82} className="rounded-sm shadow-card" />
            <span className="flex-1">
              <span className="block text-[0.69rem] font-bold uppercase tracking-[0.1em] text-brand-dark">
                {brochure.label} / PDF
              </span>
              <strong className="block leading-snug">{brochure.title}</strong>
              <span className="text-sm text-body">{brochure.pages} pages</span>
            </span>
            ↗
          </a>
        )}
        <p className="my-4 text-body">
          {brochure
            ? "The supplied brochure covers the series. Ask for the configuration for your model."
            : "Ask Engineering for the documents of this model."}
        </p>
        <div className="grid justify-items-start">
          <TextLink href={family.href}>See the family range →</TextLink>
          <TextLink href={routes.catalogues}>All {division.toLowerCase()} documents →</TextLink>
        </div>
      </div>
    </DialogButton>
  );
}
