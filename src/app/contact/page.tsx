import type { Metadata } from "next";
import Link from "next/link";
import { EnquiryAside } from "@/components/enquiry/enquiry-aside";
import { EnquiryProvider } from "@/components/enquiry/enquiry-context";
import { EnquiryForm } from "@/components/enquiry/enquiry-form";
import { EnquiryShortcuts, EnquirySteps } from "@/components/enquiry/enquiry-steps";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { SalesCta } from "@/components/sections/sales-cta";
import { PhotoHero } from "@/components/sections/photo-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { company } from "@/data/company";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Request a quotation, ask Engineering or contact CARE at Sahil Machines, Batala, India.",
  alternates: { canonical: routes.contact },
};

const contactLink = "flex min-h-[42px] items-center text-[15px] font-bold text-[#b3390a] hover:underline";

const services = [
  { label: "Machine range", href: routes.machines },
  { label: "Engineering solutions", href: routes.solutions },
  { label: "CARE and spare parts", href: routes.care },
  { label: "Machine financing", href: routes.financing },
  { label: "Partner with us", href: routes.partners },
];

export default function ContactPage() {
  return (
    <>
      <Breadcrumbs current={{ label: "Contact Us", href: routes.contact }} />
      <EnquiryProvider>
        <PhotoHero
          eyebrow="Sahil Machines / Batala, India"
          title="What do you need to machine?"
          text="For a quote, include material, dimensions, total weight and operations. For an installed machine, choose service or spare parts."
          image="/images/home/plant.jpg"
        >
          <EnquiryShortcuts />
        </PhotoHero>
        <EnquirySteps />
        <section id="enquiry" className="section-y">
          <div className="wrap grid gap-x-[52px] gap-y-[18px] lg:grid-cols-[2.3fr_1fr]">
            <div>
              <SectionHeading title="Your enquiry" bar align="center" className="mb-4 max-w-[880px]">
                <div className="flex gap-4">
                  <a href={company.phone.href} className={contactLink}>
                    Call sales ↗
                  </a>
                  <a href={company.whatsapp} target="_blank" rel="noopener noreferrer" className={contactLink}>
                    WhatsApp ↗
                  </a>
                </div>
              </SectionHeading>
              <EnquiryForm />
            </div>
            <div className="lg:pt-[75px]">
              <EnquiryAside />
            </div>
          </div>
        </section>
      </EnquiryProvider>
      <section className="section-y bg-mist">
        <div className="wrap">
          <SectionHeading title="Explore related services" bar className="mb-4" />
          <RevealGroup className="border-t border-[#cedde2]">
            {services.map((service) => (
              <RevealItem key={service.label} className="border-b border-[#cedde2]">
                <Link
                  href={service.href}
                  className="flex min-h-11 items-center font-bold tracking-[-0.016em] md:min-h-[50px] md:text-xl transition-[padding] duration-300 hover:pl-2 hover:text-brand-dark"
                >
                  {service.label}
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>
      <SalesCta />
    </>
  );
}
