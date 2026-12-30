import { divisionLook } from "@/data/products";
import { catalogue, slugOf } from "@/lib/catalogue";
import { routes } from "@/lib/routes";

export interface Resource {
  /** Small line above the title. */
  tag: string;
  title: string;
  text: string;
  href: string;
  image: string;
  /** Shows a machine cut-out whole. */
  whole?: boolean;
  /** Shows a play button on the photo. */
  film?: boolean;
  /** Value used by the filter of a page. */
  group?: string;
}

const ranges: Resource[] = catalogue.divisions.map((division) => ({
  tag: "Model index",
  title: division.name,
  text: catalogue.categories
    .filter((category) => category.divisionId === division.id)
    .map((category) => category.name)
    .join(" · "),
  href: `${routes.catalogues}${slugOf(division.href)}/`,
  image: divisionLook[division.id].photo,
  whole: true,
}));

export const films: Resource[] = [
  {
    tag: "Machining film",
    title: "Ø40 mm U-drilling on a vertical turn mill",
    text: "Watch the cutting feed, tool withdrawal and return on a Sahil vertical turn mill.",
    href: routes.machiningFilm,
    image: "/images/menu/shaft.jpg",
    film: true,
  },
];

export const events: Resource[] = [
  {
    tag: "Visit guide",
    title: "Plan a machine demonstration",
    text: "Tell us which component and operation you would like to discuss before arranging a visit.",
    href: routes.demonstration,
    image: "/images/menu/plant.jpg",
  },
];

/** `group` is the machine division a blog belongs to. */
export const blogs: Resource[] = [
  {
    tag: "Process planning",
    title: "One setup or two? Planning a turned flange",
    text: "A flange with a machined face and a bolt circle puts a specific question to the planner. How will the hole pattern stay aligned with the bore?",
    href: routes.setupGuide,
    image: "/images/menu/ring.jpg",
    group: "Turn Mill Machines",
  },
  {
    tag: "Buyer’s guide",
    title: "How to brief a machine builder",
    text: "Build a useful enquiry around a representative part and the work you expect the machine to perform.",
    href: routes.briefGuide,
    image: "/images/menu/machine.jpg",
    group: "Turning Machines",
  },
];

export const pressItems: Resource[] = [
  {
    tag: "Media profile",
    title: "Sahil Machines media desk",
    text: "A short company profile and a route for image permissions, interview requests and technical fact checks.",
    href: routes.mediaDesk,
    image: "/images/menu/plant.jpg",
  },
];

export const caseStudies: Resource[] = [
  {
    tag: "Worked example",
    title: "Locating a gearbox housing for boring",
    text: "An illustrative engineering case. A cast housing needs two bearing seats that share an axis.",
    href: routes.gearboxCaseStudy,
    image: "/images/menu/gear.jpg",
  },
];

export const whitepapers: Resource[] = [
  {
    tag: "Technical brief",
    title: "Comparing setup repeatability",
    text: "A trial protocol for distinguishing relocation error from variation in the measuring process.",
    href: routes.repeatabilityPaper,
    image: "/images/menu/turn.jpg",
  },
];

/** The small line above a lesson is also its topic. */
export const lessons: Resource[] = [
  {
    tag: "Machine families",
    title: "How does a vertical turning lathe work?",
    text: "A vertical turning lathe, or VTL, rotates the workpiece on a horizontal table around a vertical axis. A cutting tool moves relative to the rotating part.",
    href: routes.verticalTurningLesson,
    image: "/images/menu/turn.jpg",
  },
  {
    tag: "Processes",
    title: "Drilling and boring explained",
    text: "Drilling can start a hole in solid material. Boring uses a cutting tool to enlarge or refine an existing opening.",
    href: routes.drillingLesson,
    image: "/images/menu/shaft.jpg",
  },
  {
    tag: "Terminology",
    title: "What is an angle plate?",
    text: "An angle plate provides a reference face at a right angle to its base. It helps locate or support a component upright on a machine table or inspection surface.",
    href: routes.anglePlateLesson,
    image: "/images/resources/angle-plates.jpg",
  },
  {
    tag: "Applications",
    title: "What is a railway wheel profile?",
    text: "The profile is the cross-sectional shape of the wheel tread and flange. It describes the surfaces that interact with the rail.",
    href: routes.wheelProfileLesson,
    image: "/images/menu/rail.jpg",
  },
].map((lesson) => ({ ...lesson, group: lesson.tag }));

const inGroup = (group: string, items: Resource[]) => items.map((item) => ({ ...item, group }));

export const mediaItems: Resource[] = [
  ...inGroup("Videos", films),
  ...inGroup("Catalogues & Brochures", ranges),
  ...inGroup("Events", events),
];

export const newsItems: Resource[] = [
  ...inGroup("Blogs", blogs),
  ...inGroup("Press", pressItems),
  ...inGroup("Case Studies", caseStudies),
  ...inGroup("Whitepapers", whitepapers),
];
