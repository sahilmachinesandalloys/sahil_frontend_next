"use client";

import { TextLink } from "@/components/ui/text-link";
import { company } from "@/data/company";
import { routes } from "@/lib/routes";
import { useEnquiry } from "./enquiry-context";

/** Shows which team answers and how to reach them directly. */
export function EnquiryAside() {
  const { type } = useEnquiry();
  const external = { target: "_blank", rel: "noopener noreferrer" };
  const contacts = [
    { label: company.phone.label, href: company.phone.href },
    { label: company.salesEmail, href: `mailto:${company.salesEmail}` },
    { label: "WhatsApp", href: company.whatsapp, ...external },
    { label: "Open in Maps", href: company.maps, ...external },
  ];

  return (
    <aside className="self-start rounded-card border border-[#cedde2] bg-[#edf3f5] p-6">
      <div aria-live="polite">
        <p className="text-[11.5px] font-bold uppercase leading-normal tracking-[0.128em] text-[#00685e]">
          Enquiry destination
        </p>
        <h3 className="mb-4 mt-3 text-[1.31rem] font-bold leading-[1.22] tracking-[-0.031em]">{type.team}</h3>
        <div className="rounded-card bg-white px-4 py-[15px]">
          <p className="text-[11px] font-bold uppercase leading-[1.35] tracking-[0.115em] text-[#ae3c10]">
            Enquiry guide
          </p>
          <strong className="mt-2 block text-[17px] leading-[1.55] tracking-[-0.012em]">{type.guide}</strong>
          <p className="mt-2 text-[15px] leading-[1.44] text-body">{type.text}</p>
        </div>
        <dl className="mt-[22px] border-t border-[#c8d5da] pt-2.5">
          <dt className="mb-[3px] text-xs leading-normal text-[#4a6074]">Requested action</dt>
          <dd className="text-[15px] font-bold leading-normal">{type.id === "quotation" ? "Quote" : type.label}</dd>
        </dl>
      </div>
      <h3 className="mt-[22px] border-t border-[#c8d5da] pt-4 text-[1.31rem] font-bold leading-[1.22] tracking-[-0.031em]">
        {company.name}
      </h3>
      <address className="mb-1 mt-2.5 text-[15px] not-italic leading-[1.44] text-body">
        {company.addressLines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </address>
      <ul className="font-bold">
        {contacts.map(({ label, ...link }) => (
          <li key={label} className="flex min-h-[43px] items-center not-first:mt-3">
            <a {...link} className="border-b border-ink leading-tight hover:border-brand hover:text-brand-dark">
              {label}
            </a>
          </li>
        ))}
      </ul>
      <TextLink href={routes.app} className="mt-3 min-h-[43px] text-[15px]! underline">
        Digital platforms
      </TextLink>
    </aside>
  );
}
