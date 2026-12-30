import {
  blogs,
  caseStudies,
  events,
  films,
  lessons,
  mediaItems,
  newsItems,
  pressItems,
  whitepapers,
} from "@/data/resources";
import { catalogue } from "@/lib/catalogue";
import { routes } from "@/lib/routes";
import type { ResourcePageData } from "@/types/resource";

const mediaCentre = { label: "Media Centre", href: routes.mediaCentre };
const news = { label: "News & Insights", href: routes.news };
const academy = { label: "CNC Academy", href: routes.academy };
const knowledge = { label: "CNC Knowledge", href: routes.technicalArticles };

const photo = {
  boring: "/images/menu/boring.jpg",
  gear: "/images/menu/gear.jpg",
  machine: "/images/menu/machine.jpg",
  plant: "/images/menu/plant.jpg",
  ring: "/images/menu/ring.jpg",
  flange: "/images/industries/flange.jpg",
  foundry: "/images/company/foundry.jpg",
  anglePlates: "/images/resources/angle-plates.jpg",
  brochure: "/images/products/turning.jpg",
};

const lessonGroups = ["Machine families", "Processes", "Terminology", "Applications"];
const lessonsBy = (group: string) => ({
  label: group,
  href: `${routes.technicalArticles}?group=${group.toLowerCase().replace(" ", "-")}`,
});

/** Pages of the Resources menu that show a list of cards. They share one layout. */
export const resourcePages: ResourcePageData[] = [
  {
    name: "Media Centre",
    href: routes.mediaCentre,
    eyebrow: "Sahil Machines",
    summary: "See what happens on the machine floor. Find a product range, watch a cut or plan a visit.",
    action: { label: "Watch machining film", href: routes.machiningFilm },
    hero: {
      kind: "tiles",
      tone: "navy",
      photo: "wide",
      tiles: [
        { label: "▶\uFE0E Film", title: "Watch machining", href: routes.machiningFilm, image: photo.ring },
        { title: "Catalogues", href: routes.catalogues, image: "/images/machines/bg-70.jpg" },
        { title: "Plan a demonstration", href: routes.demonstration, image: "/images/home/hero-manufacturing.jpg" },
      ],
    },
    strip: {
      eyebrow: "Explore",
      title: "Inside the machine shop",
      items: [
        { label: "Watch a cut", href: routes.videos, image: photo.boring, cover: true },
        { label: "Find a brochure", href: routes.catalogues, image: photo.brochure },
        { label: "Learn a process", href: routes.academy, image: photo.gear, cover: true },
        { label: "Visit the works", href: routes.demonstration, image: photo.plant, cover: true },
      ],
    },
    areas: [
      { label: "Catalogues & Brochures", href: routes.catalogues },
      { label: "Videos", href: routes.videos },
      { label: "Events", href: routes.events },
    ],
    library: {
      title: "Browse media",
      items: mediaItems,
      all: "All formats",
      groups: ["Catalogues & Brochures", "Videos", "Events"],
    },
    jump: { label: "Media type", links: [{ label: "Catalogues & Brochures", href: routes.catalogues }] },
    band: "machine",
    follow: true,
  },
  {
    name: "Videos",
    href: routes.videos,
    eyebrow: "Media Centre",
    summary: "Watch machining operations on Sahil equipment.",
    parents: [mediaCentre],
    hero: {
      kind: "tiles",
      tone: "black",
      photo: "wide",
      layout: "film",
      tiles: [
        {
          label: "▶\uFE0E Play film / 11 sec",
          title: "Ø40 mm U-drilling",
          href: routes.machiningFilm,
          image: photo.ring,
        },
      ],
    },
    strip: {
      eyebrow: "Technical media",
      title: "What do you want to see?",
      size: "film",
      items: [
        { label: "Watch the machining film", href: routes.machiningFilm, image: photo.gear, cover: true },
        {
          label: "Explore the VTM 3000",
          href: catalogue.models.find((model) => model.code === "CNC VTM 3000")!.href,
          image: "/images/catalogue/cnc-vtm-3000.webp",
        },
        { label: "Request a live cut", href: routes.demonstration, image: photo.plant, cover: true },
      ],
    },
    library: { items: films },
    jump: {
      label: "Watch and learn",
      links: [academy, { label: "Plan a machine demonstration", href: routes.demonstration }],
    },
    band: "machine",
  },
  {
    name: "Events",
    href: routes.events,
    eyebrow: "Media Centre",
    summary: "Prepare for a conversation with our application engineers.",
    parents: [mediaCentre],
    action: { label: "Browse events" },
    hero: {
      kind: "visit",
      tone: "warm",
      flip: true,
      photo: "wide",
      image: photo.plant,
      items: ["Component drawing", "Machining objective", "Preferred dates"],
    },
    strip: {
      eyebrow: "Quick access",
      title: "Choose a visit format",
      items: [
        { label: "Machine demonstration", href: routes.demonstration, image: photo.plant, cover: true },
        { label: "Online film", href: routes.videos, image: photo.boring, cover: true },
        { label: "Discuss a project", href: routes.contact, image: photo.gear, cover: true },
      ],
    },
    ask: { title: "Plan a visit", question: "Which machine would you like to see?" },
    library: { items: events },
    note: "Dates and venues are confirmed directly by the Sahil team. No public exhibition dates are listed here.",
    band: "machine",
  },
  {
    name: "News & Insights",
    href: routes.news,
    eyebrow: "Sahil Machines",
    summary: "Manufacturing decisions, from component drawings to the investment brief.",
    action: { label: "Read featured insight", href: routes.setupGuide },
    hero: {
      kind: "tiles",
      tone: "steel",
      photo: "wide",
      tiles: [
        { label: "Engineering notes", title: "One setup or two?", href: routes.setupGuide, image: photo.flange },
        { title: "Housing location", href: routes.gearboxCaseStudy, image: photo.foundry },
        { title: "Repeatability", href: routes.repeatabilityPaper, image: photo.boring },
      ],
    },
    strip: {
      eyebrow: "Explore",
      title: "From the workshop",
      size: "tall",
      items: [
        { label: "Engineering articles", href: routes.blogs, image: photo.gear, cover: true },
        { label: "Company news", href: routes.press, image: photo.plant, cover: true },
        { label: "Application studies", href: routes.caseStudies, image: photo.boring, cover: true },
      ],
    },
    areas: [
      { label: "Blogs", href: routes.blogs },
      { label: "Press", href: routes.press },
      { label: "Case Studies", href: routes.caseStudies },
      { label: "Whitepapers", href: routes.whitepapers },
    ],
    library: {
      title: "Reading room",
      items: newsItems,
      all: "All formats",
      groups: ["Blogs", "Press", "Case Studies", "Whitepapers"],
    },
    jump: { label: "News topic", links: [] },
    band: "component",
    follow: true,
  },
  {
    name: "Blogs",
    href: routes.blogs,
    eyebrow: "News & Insights",
    summary: "Perspectives on machine selection and production planning.",
    parents: [news],
    action: { label: "Explore articles" },
    hero: {
      kind: "caption",
      tone: "cream",
      flip: true,
      wide: true,
      image: photo.flange,
      label: "Engineering notebook",
      caption: "Workholding and setups",
      captionTone: "amber",
      bar: true,
    },
    strip: {
      eyebrow: "Quick access",
      title: "Choose your reading list",
      items: [
        { label: "Setup planning", href: routes.setupGuide, image: photo.gear, cover: true },
        { label: "Technical papers", href: routes.whitepapers, image: photo.boring, cover: true },
        { label: "CNC fundamentals", href: routes.technicalArticles, image: photo.machine, cover: true },
      ],
    },
    library: { items: blogs, all: "All divisions", groups: ["Turn Mill Machines", "Turning Machines"] },
    jump: { label: "Resource", links: [knowledge, { label: "Case Studies", href: routes.caseStudies }] },
    band: "component",
  },
  {
    name: "Press",
    href: routes.press,
    eyebrow: "News & Insights",
    summary: "Company information and contacts for journalists and editors.",
    parents: [news],
    action: { label: "View press items" },
    hero: {
      kind: "caption",
      tone: "cream",
      wide: true,
      image: "/images/home/hero-manufacturing.jpg",
      label: "Press desk",
      caption: "Company information",
      captionTone: "amber",
      underline: true,
    },
    strip: {
      eyebrow: "Explore",
      title: "Press resources",
      size: "tall",
      items: [
        { label: "Media desk", href: routes.mediaDesk, image: photo.plant, cover: true },
        { label: "Company background", href: routes.about, image: photo.machine, cover: true },
        { label: "Product literature", href: routes.catalogues, image: photo.brochure },
      ],
    },
    library: { items: pressItems },
    jump: { label: "Press and events", links: [news, { label: "Events", href: routes.events }] },
    band: "component",
  },
  {
    name: "Case Studies",
    href: routes.caseStudies,
    eyebrow: "News & Insights",
    summary: "Explore how application engineers break down a machining problem.",
    parents: [news],
    action: { label: "Find a case study" },
    hero: {
      kind: "caption",
      tone: "cream",
      flip: true,
      image: photo.foundry,
      label: "Application studies",
      caption: "See the approach",
      captionTone: "amber",
    },
    strip: {
      eyebrow: "Quick access",
      title: "From part to process",
      items: [
        { label: "Housing location", href: routes.gearboxCaseStudy, image: photo.boring, cover: true },
        { label: "Flange setups", href: routes.setupGuide, image: photo.gear, cover: true },
        { label: "Choose another part", href: routes.findByWorkpiece, image: photo.machine, cover: true },
      ],
    },
    library: { items: caseStudies },
    jump: {
      label: "Technical resources",
      links: [
        { label: "Whitepapers", href: routes.whitepapers },
        { label: "Find a machine for your part", href: routes.findByWorkpiece },
      ],
    },
    band: "component",
  },
  {
    name: "Whitepapers",
    href: routes.whitepapers,
    eyebrow: "News & Insights",
    summary: "Methods for evaluating production choices and recording trials.",
    parents: [news],
    action: { label: "Read the paper" },
    hero: {
      kind: "paper",
      tone: "cream",
      title: "Comparing setup repeatability",
      image: photo.boring,
      href: routes.repeatabilityPaper,
    },
    strip: {
      eyebrow: "Technical media",
      title: "Engineering references",
      size: "film",
      items: [
        { label: "Review a measurement method", href: routes.repeatabilityPaper, image: photo.boring, cover: true },
        { label: "Read an application study", href: routes.gearboxCaseStudy, image: photo.gear, cover: true },
        { label: "Ask for test evidence", href: routes.quality, image: photo.plant, cover: true },
      ],
    },
    library: { items: whitepapers },
    jump: { label: "Resource", links: [{ label: "Case Studies", href: routes.caseStudies }, knowledge] },
    band: "component",
  },
  {
    name: "CNC Academy",
    href: routes.academy,
    eyebrow: "Sahil Machines",
    summary: "Learn how the part, the tool and the machine move together.",
    action: { label: "Start with vertical turning", href: routes.verticalTurningLesson },
    hero: {
      kind: "tiles",
      tone: "royal",
      photo: "half",
      layout: "towers",
      tiles: [
        { label: "Lesson / 01", title: "Vertical turning", href: routes.verticalTurningLesson, image: photo.ring },
        { title: "Drilling or boring?", href: routes.drillingLesson, image: photo.boring },
        { title: "Wheel profiles", href: routes.wheelProfileLesson, image: "/images/industries/railways.jpg" },
      ],
    },
    strip: {
      eyebrow: "Explore",
      title: "Choose a learning path",
      items: [
        { label: "How a VTL works", href: routes.verticalTurningLesson, image: photo.brochure },
        { label: "Workholding", href: routes.tooling, image: photo.gear, cover: true },
        { label: "Machining films", href: routes.videos, image: photo.boring, cover: true },
        { label: "Operator training", href: routes.training, image: photo.plant, cover: true },
      ],
    },
    areas: lessonGroups.map(lessonsBy),
    library: {
      title: "Learning library",
      link: { label: "All CNC knowledge", href: routes.technicalArticles },
      items: lessons,
      all: "All topics",
      groups: lessonGroups,
    },
    jump: { label: "Academy topic", links: [knowledge] },
    band: "training",
    follow: true,
  },
];

/** The list of lessons sits one level deeper, so it has a route of its own. */
export const knowledgePage: ResourcePageData = {
  name: "CNC Knowledge",
  href: routes.technicalArticles,
  eyebrow: "CNC Academy",
  summary: "Explore machine families, processes, applications and technical terms.",
  parents: [academy],
  action: { label: "Find a guide" },
  hero: {
    kind: "tiles",
    tone: "sky",
    photo: "half",
    plain: true,
    tiles: [
      { label: "Workholding", title: "Angle plates", href: routes.anglePlateLesson, image: photo.anglePlates },
      { title: "Hole making", href: routes.drillingLesson, image: photo.boring },
      { title: "Turning", href: routes.verticalTurningLesson, image: photo.ring },
    ],
  },
  quiz: true,
  library: { items: lessons, all: "All topics", groups: lessonGroups },
  jump: { label: "Learning topic", links: [], first: true, start: routes.anglePlateLesson },
  band: "training",
};
