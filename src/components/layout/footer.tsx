import Link from "next/link";
import { company } from "@/data/company";
import { footerColumns, footerContactLinks, legalLinks, socialLinks } from "@/data/site";
import { routes } from "@/lib/routes";
import { AssistantButton } from "./assistant-button";
import { FooterColumn } from "./footer-column";
import { Logo } from "./logo";
import { SubscribeButton } from "./subscribe-button";

const contactLink = "block py-1 text-[#d2e1eb] hover:text-white hover:underline";
const smallLink = "py-1.5 text-[0.82rem] text-[#dbe6ee] hover:text-white hover:underline";

export function Footer() {
  return (
    <footer className="bg-navy-deep text-white">
      <div className="wrap">
        <div className="flex flex-col items-start gap-5 border-b border-white/20 py-5 md:flex-row md:items-center">
          <Logo className="w-[10.4rem] rounded-card bg-white px-3.5 py-2.5" />
          <div>
            <h2 className="text-[1.1rem] font-bold tracking-tight">Updates from Sahil</h2>
            <p className="mt-1 text-sm text-[#c9d6e1]">
              Choose machine news, demonstration films or CNC Academy lessons.
            </p>
          </div>
          <SubscribeButton className="md:ml-auto" />
        </div>

        <div className="grid pb-5 pt-2 md:grid-cols-2 md:gap-6 md:pt-6 lg:grid-cols-4">
          {footerColumns.map((column) => (
            <FooterColumn key={column.title} {...column} />
          ))}
          <div className="pt-5 md:pt-0">
            <h3 className="mb-3 text-[1.06rem] font-bold tracking-tight">{company.name}</h3>
            <address className="text-[0.95rem] not-italic leading-relaxed text-[#c9d6e1]">
              {[company.legalName, ...company.address].map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <div className="mt-4 border-b border-white/40 pb-1 text-sm">
              <p className="text-[0.7rem] font-bold text-brand-soft">Sales</p>
              <a href={`mailto:${company.salesEmail}`} className="flex min-h-6 items-center hover:underline">
                {company.salesEmail}
              </a>
              <a href={company.phone.href} className="flex min-h-6 items-center hover:underline">
                {company.phone.label}
              </a>
              <p className="mt-1 text-[0.7rem] font-bold text-brand-soft">General enquiries</p>
              <a href={`mailto:${company.infoEmail}`} className="flex min-h-6 items-center hover:underline">
                {company.infoEmail}
              </a>
            </div>
            <ul className="mt-1 text-sm">
              <li>
                <Link href={routes.contact} className="block py-1 font-bold underline underline-offset-4">
                  Contact sales
                </Link>
              </li>
              <li>
                <AssistantButton className={contactLink}>Product assistant</AssistantButton>
              </li>
              {footerContactLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className={contactLink}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ul className="flex flex-wrap gap-x-6 border-t border-white/20 py-4">
          {socialLinks.map((link) => (
            <li key={link.label} className="flex">
              <a href={link.href} target="_blank" rel="noopener noreferrer" className={smallLink}>
                {link.label}
              </a>
            </li>
          ))}
          <li className="flex">
            <Link href={routes.app} className={smallLink}>
              iOS & Android
            </Link>
          </li>
        </ul>

        <nav
          aria-label="Policies and site map"
          className="flex flex-wrap items-center gap-x-6 border-t border-white/20 py-3"
        >
          {legalLinks.map((link) => (
            <Link key={link.label} href={link.href} className={smallLink}>
              {link.label}
            </Link>
          ))}
          <a href="#top" className="ml-auto py-1.5 text-[0.82rem] font-bold hover:underline">
            Back to top ↑
          </a>
        </nav>

        <p className="border-t border-white/20 pb-6 pt-4 text-[0.85rem] text-[#cbd7e0]">
          © {new Date().getFullYear()} {company.legalName}
        </p>
      </div>
    </footer>
  );
}
