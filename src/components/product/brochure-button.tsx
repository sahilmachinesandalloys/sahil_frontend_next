import Image from "next/image";
import { DialogButton, type DialogButtonProps } from "@/components/ui/dialog-button";
import type { Brochure } from "@/data/product-media";

/** Shows the brochure cover with download and open links. */
export function BrochureButton({
  brochure,
  ...button
}: { brochure: Brochure } & Pick<DialogButtonProps, "label" | "variant" | "icon" | "className">) {
  return (
    <DialogButton title={`${brochure.label} / SURAJ`} tone="navy" size="md" {...button}>
      <div className="grid items-center gap-7 bg-mist p-6 sm:grid-cols-[13rem_1fr] md:p-7">
        <Image
          src={brochure.cover}
          alt={`Cover: ${brochure.title}`}
          width={208}
          height={294}
          className="h-auto w-44 rounded-lg shadow-card sm:w-52"
        />
        <div>
          <p className="text-[0.69rem] font-bold uppercase tracking-[0.13em] text-brand-dark">
            {brochure.pages} pages / {brochure.size}
          </p>
          <h3 className="mt-2 text-2xl font-bold uppercase leading-tight tracking-[-0.03em] md:text-[1.75rem]">
            {brochure.title}
          </h3>
          <p className="my-4 text-body">Confirm the specifications and revision with Engineering before use.</p>
          <div className="flex flex-wrap items-center gap-5">
            <a href={brochure.href} download className="btn-primary inline-flex">
              Download PDF ↓
            </a>
            <a
              href={brochure.href}
              target="_blank"
              rel="noopener"
              className="text-[0.95rem] font-bold text-brand-dark hover:underline"
            >
              Open PDF ↗
            </a>
          </div>
        </div>
      </div>
    </DialogButton>
  );
}
