import { careEnquiry, routes } from "@/lib/routes";
import type { NavLink } from "@/types/navigation";

export interface Workspace {
  /** Last part of the address. */
  id: string;
  name: string;
  /** Small line on the card of the account page. */
  area: string;
  text: string;
  /** Photo of the banner, and of the card when that is different. */
  image: string;
  cardImage?: string;
  /** Row above the breadcrumbs. */
  topic?: { label: string; link: NavLink };
  /** Two links in the banner. */
  shortcuts: NavLink[];
  tools: { title: string; links: NavLink[] };
  enquiry: NavLink;
  checklist: { title: string; items: string[] };
  quick: { title: string; items: { label: string; href: string; image: string; cover?: boolean }[] };
}

const photos = {
  plant: "/images/home/plant.jpg",
  machine: "/images/menu/machine.jpg",
  shaft: "/images/home/hero-application-engineering.jpg",
  boring: "/images/home/thumb-application-engineering.jpg",
  gear: "/images/home/gear-turning.jpg",
};

/** Customer, dealer and vendor dashboards. They link to public pages only; no account data is connected. */
export const workspaces: Workspace[] = [
  {
    id: "customer",
    name: "Customer",
    area: "Service & spares",
    text: "Plan service for an installed machine.",
    image: photos.machine,
    topic: { label: "Service & spare parts", link: { label: "Track a sample request", href: routes.serviceRequest } },
    shortcuts: [
      { label: "Service", href: routes.technicalSupport },
      { label: "Spares", href: routes.spareParts },
    ],
    tools: {
      title: "Service & parts",
      links: [
        { label: "Service and technical support", href: routes.technicalSupport },
        { label: "Identify spare parts", href: routes.spareParts },
        { label: "Annual maintenance", href: routes.maintenance },
        { label: "Warranty support", href: routes.warranty },
      ],
    },
    enquiry: { label: "Request service", href: careEnquiry() },
    checklist: {
      title: "Before requesting service",
      items: [
        "Machine model and serial number",
        "Location and commissioning date",
        "Alarm reference or symptom",
        "Site contact and machine availability",
      ],
    },
    quick: {
      title: "Support for an installed machine",
      items: [
        { label: "Report a problem", href: routes.serviceRequest, image: photos.machine, cover: true },
        { label: "Ask for a spare", href: routes.spareParts, image: photos.gear, cover: true },
        { label: "Plan a visit", href: routes.preventiveMaintenance, image: photos.plant, cover: true },
      ],
    },
  },
  {
    id: "dealer",
    name: "Dealer",
    area: "Sales & projects",
    text: "Prepare a machine enquiry for your market.",
    image: "/images/home/heavy-duty.jpg",
    cardImage: photos.plant,
    shortcuts: [
      { label: "Machines", href: routes.machines },
      { label: "Catalogues", href: routes.catalogues },
    ],
    tools: {
      title: "Plan a sale",
      links: [
        { label: "Product range", href: routes.machines },
        { label: "Catalogue centre", href: routes.catalogues },
        { label: "Explore markets", href: routes.globalMarkets },
        { label: "Channel partnerships", href: routes.dealers },
      ],
    },
    enquiry: { label: "Dealer enquiry", href: `${routes.contact}?type=dealer` },
    checklist: {
      title: "Before a project discussion",
      items: [
        "Customer market and application",
        "Proposed machine family",
        "Expected installation window",
        "Local support requirements",
      ],
    },
    quick: {
      title: "Prepare a customer meeting",
      items: [
        { label: "Match a part", href: routes.findByWorkpiece, image: photos.boring, cover: true },
        { label: "Compare sizes", href: routes.compare, image: "/images/machines/cnc-vtl-1500.jpg" },
        { label: "Collect brochures", href: routes.catalogues, image: photos.plant, cover: true },
      ],
    },
  },
  {
    id: "vendor",
    name: "Vendor",
    area: "Supply & quality",
    text: "Prepare a supplier introduction for purchasing.",
    image: photos.shaft,
    shortcuts: [
      { label: "Register", href: routes.vendorRegistration },
      { label: "Contact", href: routes.contact },
    ],
    tools: {
      title: "Supplier resources",
      links: [
        { label: "Vendor registration", href: routes.vendorRegistration },
        { label: "Quality at Sahil", href: routes.quality },
        { label: "Manufacturing facilities", href: routes.manufacturing },
        { label: "Technical collaboration", href: routes.collaboration },
      ],
    },
    enquiry: { label: "Vendor registration", href: `${routes.contact}?type=vendor` },
    checklist: {
      title: "Before registration",
      items: [
        "Component category and production process",
        "Available capacity",
        "Inspection methods",
        "Business contact details",
      ],
    },
    quick: {
      title: "Prepare a supply proposal",
      items: [
        { label: "Vendor profile", href: routes.vendorRegistration, image: photos.gear, cover: true },
        { label: "Quality requirements", href: routes.quality, image: photos.boring, cover: true },
        { label: "Technical contact", href: routes.contact, image: photos.plant, cover: true },
      ],
    },
  },
];

export const workspaceHref = (id: string) => `${routes.account}${id}/`;

/** Quick links of the account page. */
export const publicResources = [
  { label: "Request service", href: routes.serviceRequest, image: photos.machine, cover: true },
  { label: "Dealer enquiry", href: routes.dealers, image: photos.plant, cover: true },
  { label: "Vendor registration", href: routes.vendorRegistration, image: photos.boring, cover: true },
];
