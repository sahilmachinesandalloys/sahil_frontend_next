import type { Metadata } from "next";
import Link from "next/link";
import { ServiceDesk } from "@/components/care/service-desk";
import { ProjectNotes } from "@/components/sections/project-notes";
import { SalesCta } from "@/components/sections/sales-cta";
import { careService } from "@/data/care";
import { careEnquiry, routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Service & spare parts · CARE",
  description:
    "Explore a sample fleet and follow service and spare parts requests from the first note to the last step.",
  alternates: { canonical: routes.serviceRequest },
};

const guides = [
  { label: "All CARE services", href: routes.care },
  { label: "Technical support", href: routes.technicalSupport },
  { label: "Spare parts guide", href: routes.spareParts },
  { label: "Preventive maintenance", href: routes.preventiveMaintenance },
];

const { tool } = careService(routes.technicalSupport);

export default function ServiceRequestPage() {
  return (
    <>
      <ServiceDesk>
        {tool.kind !== "calculator" && (
          <ProjectNotes
            eyebrow="Project notes"
            title={tool.title}
            fields={tool.fields}
            closed
            subject="Service & spare parts"
            enquiryHref={careEnquiry()}
          />
        )}
      </ServiceDesk>
      <nav aria-label="CARE guides" className="wrap pb-10 pt-1 md:pb-[52px] md:pt-2">
        <ul className="flex flex-wrap gap-x-7 border-t border-[#dedfdd] pt-5 md:pt-6">
          {guides.map(({ label, href }) => (
            <li key={href}>
              <Link href={href} className="flex min-h-11 items-center font-bold hover:text-brand-dark hover:underline">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <SalesCta />
    </>
  );
}
