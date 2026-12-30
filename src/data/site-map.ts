import { navSections } from "@/data/navigation";
import { catalogue } from "@/lib/catalogue";
import { industries } from "@/lib/industries";
import { routes } from "@/lib/routes";
import type { NavLink } from "@/types/navigation";

/** All links of one menu, each address once. */
const menuLinks = (title: string) => {
  const section = navSections.find((item) => item.title === title)!;
  const links = section.groups.flatMap((group) => group.links);
  return links.filter(
    ({ href }, i) =>
      href.startsWith(section.href) && href !== section.href && links.findIndex((l) => l.href === href) === i,
  );
};

const toLink = ({ label, name, href }: { label?: string; name?: string; href: string }): NavLink => ({
  label: label ?? name!,
  href,
});

const productLinks: NavLink[] = [
  { label: "Products & Technologies", href: routes.products },
  { label: "Machines", href: routes.machines },
  { label: "Automation & Accessories", href: routes.accessories },
  { label: "Machine Selector", href: routes.machineSelector },
  { label: "Compare machines", href: routes.compare },
  { label: "Build a machine brief", href: routes.machineBrief },
];

/** Groups of the site map, in the order they are shown. */
export const siteSections: { title: string; links: NavLink[] }[] = [
  { title: "Products", links: productLinks },
  { title: "Industries", links: [{ label: "Industries", href: routes.industries }, ...industries.map(toLink)] },
  {
    title: "Solutions",
    links: [{ label: "Solutions", href: routes.solutions }, ...menuLinks("Solutions").map(toLink)],
  },
  {
    title: "Company",
    links: [
      { label: "Company", href: routes.company },
      { label: "Sahil CNC app preview", href: routes.app },
      { label: "Make in India", href: routes.makeInIndia },
      ...menuLinks("Company").map(toLink),
    ],
  },
  { title: "CARE", links: [{ label: "CARE", href: routes.care }, ...menuLinks("CARE").map(toLink)] },
  {
    title: "Media Centre",
    links: [
      { label: "Media Centre", href: routes.mediaCentre },
      { label: "Catalogues & Brochures", href: routes.catalogues },
      { label: "Videos", href: routes.videos },
      { label: "Events", href: routes.events },
    ],
  },
  {
    title: "News & Insights",
    links: [
      { label: "News & Insights", href: routes.news },
      { label: "Blogs", href: routes.blogs },
      { label: "Press", href: routes.press },
      { label: "Case Studies", href: routes.caseStudies },
      { label: "Whitepapers", href: routes.whitepapers },
    ],
  },
  {
    title: "CNC Academy",
    links: [
      { label: "CNC Academy", href: routes.academy },
      { label: "CNC Knowledge", href: routes.technicalArticles },
    ],
  },
  {
    title: "Global Markets",
    links: [
      { label: "Global Markets", href: routes.globalMarkets },
      { label: "Countries", href: routes.marketCountries },
      { label: "Machine Markets", href: routes.machineMarkets },
      { label: "Industries & Applications", href: routes.industryMarkets },
      { label: "Global Presence", href: routes.globalPresence },
    ],
  },
  { title: "Financing", links: [{ label: "CNC Machine Financing", href: routes.financing }] },
  {
    title: "Partner With Us",
    links: [
      { label: "Partner With Us", href: routes.partners },
      { label: "Dealer & Channel Partnerships", href: routes.dealers },
      { label: "Vendor Registration", href: routes.vendorRegistration },
      { label: "Business & Technology Collaboration", href: routes.collaboration },
    ],
  },
  {
    title: "Contact & Enquiry",
    links: [
      { label: "Contact & Enquiry", href: routes.contact },
      { label: "Enquiry assistant", href: routes.assistant },
    ],
  },
  {
    title: "Digital tools",
    links: [
      { label: "Search", href: routes.search },
      { label: "Compare machines", href: routes.compare },
      { label: "Machine Selector", href: routes.machineSelector },
      { label: "Build a machine brief", href: routes.machineBrief },
      { label: "Engineering Calculators", href: routes.calculators },
      { label: "Account access", href: routes.account },
      { label: "Customer Dashboard", href: `${routes.account}customer/` },
      { label: "Dealer Dashboard", href: `${routes.account}dealer/` },
      { label: "Vendor Dashboard", href: `${routes.account}vendor/` },
    ],
  },
  {
    title: "Legal & privacy",
    links: [
      { label: "Privacy Policy", href: routes.privacy },
      { label: "Terms of use", href: routes.terms },
      { label: "Cookie Policy", href: routes.cookies },
      { label: "Accessibility", href: routes.accessibility },
    ],
  },
];

const familyName = (id: string) => catalogue.families.find((family) => family.id === id)!.name;

/** Every page for the search box, each address once. */
export const allPages: NavLink[] = [
  { label: "Homepage", href: routes.home },
  ...siteSections.flatMap(({ links }) => links),
  ...[...catalogue.divisions, ...catalogue.categories, ...catalogue.families].map(toLink),
  ...catalogue.models.map(({ code, familyId, href }) => ({ label: `${code} · ${familyName(familyId)}`, href })),
].filter(({ href }, i, all) => all.findIndex((link) => link.href === href) === i);
