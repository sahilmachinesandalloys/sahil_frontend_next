import type { ComponentProps } from "react";
import type { NumberedCard } from "@/components/sections/numbered-cards";
import type { PhotoChecklist } from "@/components/sections/photo-checklist";
import { routes } from "@/lib/routes";
import type { NavLink } from "@/types/navigation";

interface Step {
  title: string;
  text: string;
}

export interface PartnerPage extends NumberedCard {
  eyebrow: string;
  /** Text of the orange button in the banner. */
  start: string;
  /** Banner photo with a checklist. The dealer page has a list of countries in its place. */
  hero?: Omit<ComponentProps<typeof PhotoChecklist>, "tone" | "className">;
  /** Shows the photo on the left. */
  flip?: boolean;
  tight?: boolean;
  tool: { kind: "notes" | "checks" | "questions"; title: string; fields: { name: string; hint: string }[] };
  /** Closed bar with one question. */
  short: { title: string; question: string };
  categories: { title: string; names: string[] };
  criteria: { title: string; points: string[] };
  /** Title above the machine divisions. */
  portfolio: string;
  process: { title: string; steps: Step[] };
  resources: NavLink[];
  faqs: { title: string; text: string }[];
  form: {
    title: string;
    text: string;
    note: string;
    /** The choice "Across divisions" comes first. */
    across?: boolean;
    enquiry: "dealer" | "vendor" | "collaboration";
  };
}

/** Steps that most applications go through. */
export const partnerSteps: Step[] = [
  { title: "Submit interest", text: "Identify the opportunity and your organisation." },
  { title: "Business review", text: "Check market fit and capability." },
  { title: "Evaluation", text: "Review technical and commercial feasibility." },
  { title: "Approval", text: "Complete qualification and management review." },
  { title: "Development", text: "Agree responsibilities and next steps." },
];

const noRights = "Applications do not confer authorisation, exclusivity or commercial rights.";

export const partnerPages: PartnerPage[] = [
  {
    number: "01",
    title: "Dealer & Channel Partnerships",
    text: "Represent and distribute SURAJ machine tools across approved domestic and international markets.",
    href: routes.dealers,
    image: "/images/menu/machine.jpg",
    eyebrow: "Expand Your Business With Sahil Machines.",
    start: "Apply for partnership",
    tool: {
      kind: "notes",
      title: "Outline your territory",
      fields: [
        { name: "Market", hint: "Country, regional base and coverage" },
        { name: "Experience", hint: "Machine families and industries" },
        { name: "Support", hint: "Field service and technical resources" },
      ],
    },
    short: { title: "Dealer introduction", question: "Which market and service area can you cover?" },
    categories: {
      title: "Domestic & international opportunities",
      names: [
        "Dealers",
        "Distributors",
        "Channel partners",
        "Regional sales representatives",
        "Industrial machinery trading companies",
        "Machine tool solution providers",
        "Qualified regional service partners",
      ],
    },
    criteria: {
      title: "Partner capability assessment",
      points: [
        "Industrial customer base and industry experience",
        "Geographic coverage and territory alignment",
        "Sales and technical sales infrastructure",
        "Service and support capability where applicable",
        "Commercial capabilities",
        "Approved product portfolio alignment",
      ],
    },
    portfolio: "Relevant product portfolio",
    process: { title: "Partnership process", steps: partnerSteps },
    resources: [
      { label: "Products", href: routes.products },
      { label: "Global Markets", href: routes.globalMarkets },
      { label: "CARE", href: routes.care },
      { label: "Company", href: routes.company },
    ],
    faqs: [
      {
        title: "Can international companies apply?",
        text: "Yes. Applications are evaluated according to the proposed market, technical capabilities and commercial feasibility.",
      },
      {
        title: "Will dealership approval grant an exclusive territory?",
        text: "No territory, margins or authorization are guaranteed. Terms are subject to an approved commercial agreement.",
      },
      {
        title: "Can I select machine families?",
        text: "Yes. Indicate relevant product families. Commercial eligibility and model availability are assessed separately.",
      },
    ],
    form: {
      title: "Dealer application",
      text: "Describe your territory, customers and technical sales experience in the enquiry.",
      note: noRights,
      enquiry: "dealer",
    },
  },
  {
    number: "02",
    title: "Vendor Registration",
    text: "Become a prospective supplier within the Sahil Machines manufacturing ecosystem.",
    href: routes.vendorRegistration,
    image: "/images/menu/ring.jpg",
    eyebrow: "Become Part of Our Manufacturing Supply Chain.",
    start: "Register your company",
    hero: {
      title: "Supplier profile",
      image: "/images/industries/automotive.jpg",
      items: ["Product range", "Quality documents", "Capacity"],
      split: true,
    },
    tight: true,
    tool: {
      kind: "checks",
      title: "Prepare a supplier profile",
      fields: [
        { name: "Capability", hint: "Equipment and process range" },
        { name: "Capacity", hint: "Typical lot sizes and lead times" },
        { name: "Quality", hint: "Sample inspection record" },
        { name: "Traceability", hint: "Material and revision records available" },
      ],
    },
    short: { title: "Supplier introduction", question: "What products and inspection facilities can you offer?" },
    categories: {
      title: "Supplier categories",
      names: [
        "Raw materials",
        "Ferrous and non-ferrous materials",
        "Castings",
        "Forgings",
        "Fabrication",
        "Machined components",
        "CNC controls and electrical components",
        "Motors and drives",
        "Hydraulic and pneumatic components",
        "Lubrication systems",
        "Bearings and transmission components",
        "Ball screws and guideways",
        "Measurement and metrology",
        "Tooling and workholding",
        "Automation components",
        "Industrial consumables",
        "Packaging and logistics",
        "Approved industrial services",
      ],
    },
    criteria: {
      title: "Vendor qualification",
      points: [
        "Applicable business registration",
        "Manufacturing and production capability",
        "Inspection capability and product quality",
        "Delivery reliability",
        "Commercial competitiveness",
        "Applicable certifications and statutory compliance",
      ],
    },
    portfolio: "Manufacturing supply chain",
    process: {
      title: "Vendor assessment",
      steps: [
        { title: "Registration", text: "Describe the goods or services offered." },
        { title: "Preliminary review", text: "Confirm business details." },
        { title: "Technical assessment", text: "Review manufacturing capability." },
        { title: "Quality assessment", text: "Check inspection records." },
        { title: "Commercial assessment", text: "Review terms and delivery." },
        { title: "Management approval", text: "Confirm qualification." },
        { title: "Vendor onboarding", text: "Complete onboarding if approved." },
      ],
    },
    resources: [
      { label: "Manufacturing Infrastructure", href: routes.manufacturing },
      { label: "Foundry", href: routes.foundry },
      { label: "Quality Assurance", href: routes.quality },
      { label: "Certifications", href: routes.certifications },
    ],
    faqs: [
      {
        title: "Who can register?",
        text: "Prospective manufacturers, authorized distributors, traders and relevant industrial service providers may apply.",
      },
      {
        title: "Does registration guarantee purchase orders?",
        text: "No. Vendor registration is an initial assessment step and does not guarantee approval or a purchase order.",
      },
      {
        title: "Which documents are required?",
        text: "Provide a non-confidential company profile and catalogue where applicable. Sensitive documentation is collected separately through approved secure processes.",
      },
    ],
    form: {
      title: "Vendor registration",
      text: "Include the products you supply, production capacity and inspection capabilities.",
      note: "Registration does not guarantee approval or a purchase order.",
      across: true,
      enquiry: "vendor",
    },
  },
  {
    number: "03",
    title: "Business & Technology Collaboration",
    text: "Explore industrial, engineering, technological and commercial collaboration opportunities.",
    href: routes.collaboration,
    image: "/images/menu/gear.jpg",
    eyebrow: "Collaborate. Innovate. Grow Together.",
    start: "Prepare a proposal",
    hero: {
      title: "Development proposal",
      image: "/images/company/vision.jpg",
      items: ["Joint objective", "Interface", "Trial plan"],
      low: true,
    },
    flip: true,
    tool: {
      kind: "questions",
      title: "Start a collaboration proposal",
      fields: [
        { name: "Objective", hint: "Which technical problem should both teams address?" },
        { name: "Inputs", hint: "What expertise, equipment or facilities could each side contribute?" },
        { name: "Result", hint: "Which practical demonstration would show progress?" },
      ],
    },
    short: {
      title: "Collaboration proposal",
      question: "What is the technical goal and expected deliverable?",
    },
    categories: {
      title: "Areas of collaboration",
      names: [
        "OEM business collaboration",
        "Manufacturing collaboration",
        "Technology integration",
        "Industrial automation",
        "CNC technology collaboration",
        "Engineering development",
        "Joint product development",
        "Research and development",
        "Academic and institutional collaboration",
        "Technology licensing proposals",
        "Strategic business alliances",
        "Joint venture proposals",
        "Other relevant industrial opportunities",
      ],
    },
    criteria: {
      title: "Collaboration assessment",
      points: [
        "Technical capability and product alignment",
        "Defined collaboration objectives",
        "Engineering and commercial feasibility",
        "Intellectual property and confidentiality",
        "Legal and compliance assessment",
        "Management approval",
      ],
    },
    portfolio: "Relevant product portfolio",
    process: { title: "Partnership process", steps: partnerSteps },
    resources: [
      { label: "Research, Design & Development", href: routes.research },
      { label: "Solutions", href: routes.solutions },
      { label: "Technology Partners", href: routes.technologyPartners },
      { label: "CNC Academy", href: routes.academy },
    ],
    faqs: [
      {
        title: "Can research institutions apply?",
        text: "Yes. Relevant academic and institutional proposals may be considered.",
      },
      {
        title: "Should I submit proprietary drawings?",
        text: "No. Confidential information should only be exchanged using approved secure procedures and an NDA where required.",
      },
      {
        title: "Does an application establish a partnership?",
        text: "No. All proposals require technical, commercial, legal and management assessment.",
      },
    ],
    form: {
      title: "Collaboration enquiry",
      text: "Outline your objective, technical capabilities and proposed schedule. Keep confidential details out of this first enquiry.",
      note: noRights,
      across: true,
      enquiry: "collaboration",
    },
  },
];
