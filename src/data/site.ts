import { hrefOf } from "@/lib/catalogue";
import { routes } from "@/lib/routes";
import type { NavLink } from "@/types/navigation";

export const topBarLinks: (NavLink & { globe?: boolean })[] = [
  { label: "Financing", href: routes.financing },
  { label: "Partner With Us", href: routes.partners },
  { label: "Contact", href: routes.contact },
  { label: "Global Markets", href: routes.globalMarkets, globe: true },
  { label: "Sahil CNC app", href: routes.app },
  { label: "Site map", href: routes.siteMap },
];

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: "Products",
    links: [
      { label: "Products", href: routes.products },
      { label: "Machines", href: routes.machines },
      { label: "Automation & Accessories", href: routes.accessories },
      { label: "Turning Machines", href: hrefOf("d0") },
      { label: "Milling Machines", href: hrefOf("d1") },
      { label: "Boring Machines", href: hrefOf("d2") },
      { label: "Turn Mill Machines", href: hrefOf("d3") },
      { label: "Railway Machines", href: hrefOf("d4") },
      { label: "Industrial Castings", href: hrefOf("d5") },
    ],
  },
  {
    title: "Engineering",
    links: [
      { label: "Industries", href: routes.industries },
      { label: "Solutions", href: routes.solutions },
      { label: "Machine selector", href: routes.machineSelector },
      { label: "Compare machines", href: routes.compare },
      { label: "Build a machine brief", href: routes.machineBrief },
      { label: "Engineering calculators", href: routes.calculators },
      { label: "CARE & Service", href: routes.care },
      { label: "Financing", href: routes.financing },
      { label: "Account access", href: routes.account },
    ],
  },
  {
    title: "Discover",
    links: [
      { label: "Company", href: routes.company },
      { label: "Media Centre", href: routes.mediaCentre },
      { label: "Catalogues & Brochures", href: routes.catalogues },
      { label: "Machine videos", href: routes.videos },
      { label: "News & Insights", href: routes.news },
      { label: "CNC Academy", href: routes.academy },
      { label: "Global Markets", href: routes.globalMarkets },
      { label: "Partner With Us", href: routes.partners },
      { label: "Make in India", href: routes.makeInIndia },
    ],
  },
];

export const footerContactLinks: NavLink[] = [
  { label: "Find by workpiece", href: routes.findByWorkpiece },
  { label: "Service & spares", href: routes.serviceRequest },
];

export const socialLinks: NavLink[] = [
  { label: "LinkedIn", href: "https://linkedin.com/company/sahilcncmachines" },
  { label: "YouTube", href: "https://www.youtube.com/@sahilcncmachines" },
  { label: "Instagram", href: "https://instagram.com/sahilcncmachines" },
  { label: "Facebook", href: "https://facebook.com/people/Sahil-CNC-Machines/61556416797746" },
  { label: "X", href: "https://x.com/SahilCNC" },
  { label: "Threads", href: "https://threads.com/@sahilcncmachines" },
];

export const legalLinks: NavLink[] = [
  { label: "Privacy Policy", href: routes.privacy },
  { label: "Terms of use", href: routes.terms },
  { label: "Accessibility", href: routes.accessibility },
  { label: "Cookie preferences", href: routes.cookiePreferences },
  { label: "Site map", href: routes.siteMap },
];
