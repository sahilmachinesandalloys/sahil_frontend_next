import { routes } from "@/lib/routes";

/** The Batala works, shown on the Manufacturing and Make in India pages. */
export const worksTiles = [
  { title: "Foundry", href: routes.foundry, image: "/images/company/foundry.jpg" },
  { title: "Development", href: routes.research, image: "/images/machines/bg-70.jpg" },
  { title: "Inspection", href: routes.quality, image: "/images/menu/boring.jpg" },
];

export const worksChapters = [
  {
    title: "Casting",
    text: "Start at the machine base. Review casting grade, reference surfaces and support points.",
    image: "/images/home/plant.jpg",
    link: { label: "Foundry", href: routes.foundry },
  },
  {
    title: "Machining",
    text: "See how the component is located and where the tool needs clearance.",
    image: "/images/menu/boring.jpg",
    link: { label: "Application Engineering", href: routes.applicationEngineering },
  },
  {
    title: "Assembly",
    text: "Check how the structure, spindle and control come together.",
    image: "/images/menu/machine.jpg",
    link: { label: "CNC Control & Technology Integration", href: routes.controlIntegration },
  },
  {
    title: "Inspection",
    text: "Agree how geometry and the test component will be measured.",
    image: "/images/menu/gear.jpg",
    link: { label: "Quality", href: routes.quality },
  },
];
