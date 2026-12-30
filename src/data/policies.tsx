import Link from "next/link";
import type { ReactNode } from "react";
import { routes } from "@/lib/routes";

export interface Policy {
  title: string;
  /** Name in the short lists, e.g. "Privacy". */
  short: string;
  href: string;
  text: string;
  sections: { title: string; body: ReactNode }[];
  /** Heading above the enquiry button. */
  action: string;
}

/** Sample text for the preview. TODO: replace it with the approved policies before launch. */
export const policies: Policy[] = [
  {
    title: "Privacy Policy",
    short: "Privacy",
    href: routes.privacy,
    text: "How personal information is handled across the Sahil Machines website, app and digital services.",
    action: "Privacy requests and assistance",
    sections: [
      {
        title: "Introduction and scope",
        body: (
          <p>
            This preview demonstrates how customers can explore Sahil Machines products, services and business
            enquiries.
          </p>
        ),
      },
      {
        title: "Information collected",
        body: (
          <p>
            The enquiry form lets you prepare contact details, your company name and a description of the work. Use
            example details when testing it. Leave out drawings, personal documents and confidential specifications.
          </p>
        ),
      },
      {
        title: "How information is used",
        body: (
          <p>
            Your draft shows the information you could share with an engineering, service or commercial team. You can
            review the draft before choosing what to share.
          </p>
        ),
      },
      {
        title: "Sharing and international transfers",
        body: (
          <p>This preview does not submit your draft. External websites and apps have their own privacy practices.</p>
        ),
      },
      {
        title: "Retention and security",
        body: (
          <p>
            A downloaded draft remains on your device until you delete it. Keep copies private, especially on shared
            computers.
          </p>
        ),
      },
      {
        title: "Cookies and marketing choices",
        body: (
          <p>
            Read the <Link href={routes.cookies}>Cookie Policy</Link> for details about the choices available in this
            preview.
          </p>
        ),
      },
      {
        title: "Individual rights and grievance handling",
        body: (
          <p>
            For a question about your personal information or an existing request, contact Sahil Machines directly.
            Avoid sending identity documents with an initial enquiry.
          </p>
        ),
      },
      {
        title: "Policy changes and contact",
        body: (
          <p>
            For general information, email info@sahilcnc.com. This preview is separate from the privacy terms of any
            live services you use.
          </p>
        ),
      },
    ],
  },
  {
    title: "Terms of Use & Legal Disclaimer",
    short: "Terms",
    href: routes.terms,
    text: "Website use, technical information, intellectual property and commercial boundaries.",
    action: "Legal contact",
    sections: [
      {
        title: "Ownership, scope and acceptance",
        body: <p>This website presents Sahil Machines, its SURAJ products and related industrial capabilities.</p>,
      },
      {
        title: "Permitted use and prohibited activities",
        body: (
          <p>
            Use this preview to explore the range and plan a discussion with our team. Check permissions before
            redistributing technical documents or images.
          </p>
        ),
      },
      {
        title: "Product specifications and technical information",
        body: (
          <p>
            Published machine dimensions, capacities, accuracy, tooling, controls, options and drawings must be
            distinguished from customized or contractually agreed configurations. Engineering calculators and technical
            guidance require appropriate verification.
          </p>
        ),
      },
      {
        title: "Quotations and contractual precedence",
        body: (
          <p>
            Website information does not automatically constitute a binding commercial offer. Final obligations are
            determined by accepted or executed contracts and their agreed order of precedence, subject to applicable
            law.
          </p>
        ),
      },
      {
        title: "Pricing, installation and service",
        body: (
          <p>
            Pricing, availability, supply scope, delivery, installation, warranty and service terms are to be confirmed
            through applicable quotations and agreed commercial documents. Website information does not override agreed
            obligations.
          </p>
        ),
      },
      {
        title: "Intellectual property and trademarks",
        body: (
          <p>
            Machine designs, engineering drawings, catalogues, articles, photographs and brand assets require verified
            ownership or usage permissions. Third-party technology names must not imply authorization or endorsement
            without supporting evidence.
          </p>
        ),
      },
      {
        title: "Publications, AI and external links",
        body: (
          <p>
            Technical publications, videos and AI-assisted guidance require appropriate engineering review. Third-party
            links and content remain subject to applicable rights and terms. Confidential customer and institutional
            information must not be disclosed without approval.
          </p>
        ),
      },
      {
        title: "Availability, security and liability",
        body: <p>This demonstration does not promise continuous availability or replace contractual commitments.</p>,
      },
      {
        title: "Governing law, updates and contact",
        body: <p>For questions about applicable terms, refer to your agreement or contact info@sahilcnc.com.</p>,
      },
    ],
  },
  {
    title: "Cookie Policy",
    short: "Cookies",
    href: routes.cookies,
    text: "Information about cookies, similar technologies and choices available to visitors.",
    action: "Manage cookie preferences",
    sections: [
      {
        title: "About this policy",
        body: (
          <p>
            Cookie preferences show how visitors could manage optional features. Your choices are kept in this browser.
          </p>
        ),
      },
      {
        title: "Types of cookies and technologies",
        body: (
          <>
            <ul>
              <li>
                <strong>Strictly necessary</strong> covers functions needed for the requested website service.
              </li>
              <li>
                <strong>Functional</strong> covers optional features and visitor preferences.
              </li>
              <li>
                <strong>Analytics</strong> covers measurement of website usage.
              </li>
              <li>
                <strong>Advertising</strong> covers relevant marketing or advertising measurement.
              </li>
            </ul>
            <p>These are proposed categories, not confirmation of active technologies.</p>
          </>
        ),
      },
      {
        title: "Cookie inventory",
        body: (
          <p>
            Changing a preference in this walkthrough does not start advertising or analytics services. No tracking
            cookies are required to test the controls.
          </p>
        ),
      },
      {
        title: "Third-party and embedded content",
        body: (
          <p>
            Following a link to an external site or app takes you to a service with its own privacy and cookie settings.
          </p>
        ),
      },
      {
        title: "Consent and withdrawal",
        body: (
          <p>
            Open Cookie preferences to accept or reject optional categories. You can repeat the process at any time.
            Clearing the site data of your browser restores the default settings.
          </p>
        ),
      },
      {
        title: "Browser controls and regional rules",
        body: (
          <p>
            Your browser may also offer controls for cookies and site data. Consult its privacy settings for options on
            your device.
          </p>
        ),
      },
      { title: "Updates and contact", body: <p>For questions about this walkthrough, email info@sahilcnc.com.</p> },
    ],
  },
  {
    title: "Accessibility Statement",
    short: "Accessibility",
    href: routes.accessibility,
    text: "Our proposed approach to accessible digital information, services and support.",
    action: "Accessibility feedback",
    sections: [
      {
        title: "Commitment and scope",
        body: (
          <p>
            The proposed accessibility objective is to make the Sahil Machines website and app usable by people with
            diverse abilities, devices and assistive technologies.
          </p>
        ),
      },
      {
        title: "Standards and conformance",
        body: <p>WCAG 2.2 Level AA is a design target. This preview makes no claim of verified conformance.</p>,
      },
      {
        title: "Design and supported features",
        body: (
          <p>
            The intended design includes clear heading structure, keyboard navigation, visible focus, readable contrast,
            meaningful alternative text, accessible forms and responsive layouts.
          </p>
        ),
      },
      {
        title: "Known limitations and third-party content",
        body: (
          <p>
            Technical drawings, videos and third-party pages may require an alternative format. Tell our team which
            resource you need.
          </p>
        ),
      },
      {
        title: "Alternative arrangements and feedback",
        body: (
          <p>Include the page, the task you were trying to complete and the device or assistive technology in use.</p>
        ),
      },
      {
        title: "Assessment and review",
        body: (
          <p>
            We welcome feedback on keyboard navigation, readability, forms, media and access to machine documentation.
          </p>
        ),
      },
      {
        title: "Contact information",
        body: <p>For accessibility feedback or an alternative format, email info@sahilcnc.com.</p>,
      },
    ],
  },
];
