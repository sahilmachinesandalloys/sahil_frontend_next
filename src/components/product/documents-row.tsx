import Link from "next/link";
import { EnquiryButton, type EnquiryKind } from "@/components/enquiry/enquiry-button";
import { Icon } from "@/components/ui/icon";
import { company } from "@/data/company";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";

interface DocumentRequest {
  label: string;
  kind: EnquiryKind;
  message: (code: string) => string;
}

const requests: DocumentRequest[] = [
  {
    label: "GA drawing",
    kind: "drawing",
    message: (code) => `Please provide the general arrangement drawing for ${code}.`,
  },
  {
    label: "Technical clarification",
    kind: "engineering",
    message: (code) => `Please clarify the technical requirements for ${code}.`,
  },
];

const foundation: DocumentRequest = {
  label: "Foundation layout",
  kind: "engineering",
  message: (code) => `Please provide the foundation layout for ${code} and confirm the site requirements.`,
};

/** Castings stand on or beside a machine, so they need no foundation. */
const mounting: DocumentRequest = {
  label: "Mounting layout",
  kind: "engineering",
  message: (code) => `Please provide the mounting layout for ${code}.`,
};

// Buttons keep the width of their text and share the free space, so the row is always full.
const button =
  "flex min-h-12 flex-auto items-center justify-center gap-2 rounded-sm border px-3 text-[0.86rem] font-bold tracking-[-0.015em] transition-colors";
const light = "border-[#dedfdd] bg-white hover:border-ink";

/** Full-width row under the product banner: drawing requests on the left, films on the right. */
export function DocumentsRow({ code, context, casting }: { code: string; context: string; casting?: boolean }) {
  return (
    <div className="mt-3.5 flex flex-wrap items-center gap-3.5 rounded-card border-y border-[#dedfdd] bg-white px-4 py-3">
      <div className="flex flex-auto items-center gap-2 max-lg:flex-wrap max-sm:w-full max-sm:flex-col max-sm:items-stretch">
        <span className="flex items-center gap-3 max-lg:w-full lg:mr-2.5">
          <Icon name="book" className="size-6 text-[#a52e13]" />
          <span className="whitespace-nowrap">
            <strong className="block leading-snug">Product documents</strong>
            <span className="block text-[0.79rem] leading-snug text-body">Drawings & clarification</span>
          </span>
        </span>
        {[...requests, casting ? mounting : foundation].map(({ label, kind, message }) => (
          <EnquiryButton
            key={label}
            kind={kind}
            label={label}
            className={cn(button, light, "max-sm:justify-start max-sm:min-h-11")}
            context={context}
            message={message(code)}
          />
        ))}
      </div>
      <div className="flex flex-auto gap-2 max-sm:w-full">
        <Link href={routes.videos} className={cn(button, light, "max-sm:flex-1")}>
          <Icon name="play" className="size-[17px] text-[#a52e13]" /> Machine videos
        </Link>
        <a
          href={company.youtube}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(button, "border-charcoal bg-charcoal text-center text-white hover:bg-black max-sm:flex-1")}
        >
          Sahil Machines on YouTube
        </a>
      </div>
    </div>
  );
}
