import type { HeroTheme } from "@/components/sections/photo-hero";
import { themes } from "@/components/accessory/themes";

/** Colours of the product pages, and the side of the photo in their banner. Each division has its own. */
const divisionThemes = {
  d0: {
    photoRight: false,
    ...themes.rust,
    text: "text-brand-dark",
    count: "text-brand-soft",
    finder: "bg-[#ffede2]",
    hero: { wall: "#10344a", tone: "light" },
  },
  d1: {
    photoRight: false,
    ...themes.blue,
    text: "text-azure",
    count: "text-sky",
    finder: "bg-[#e6f2fc]",
    hero: {
      wall: "#0a428f",
      tone: "sky",
      fade: "md:bg-[linear-gradient(105deg,#082855_38%,#082855cf_51%,transparent_73%)]",
    },
  },
  d2: {
    photoRight: true,
    ...themes.green,
    text: "text-[#006763]",
    count: "text-[#8df4d2]",
    finder: "bg-[#e1f4f0]",
    hero: { wall: "#004c50", tone: "aquaGreen" },
  },
  d3: {
    photoRight: false,
    ...themes.indigo,
    text: "text-[#3f48ae]",
    count: "text-[#a9cfff]",
    finder: "bg-[#eeefff]",
    hero: { wall: "#1e316b", tone: "ice" },
  },
  d4: {
    photoRight: true,
    ...themes.amber,
    text: "text-[#9d3c00]",
    count: "text-[#ffb737]",
    finder: "bg-[#fff1d9]",
    hero: {
      wall: "#193347",
      tone: "amber",
      fade: "md:bg-[linear-gradient(95deg,#0e283d_37%,#06172bce_46%,transparent_73%)]",
      edge: "#ffa127",
    },
  },
  d5: {
    photoRight: true,
    ...themes.teal,
    text: "text-[#036582]",
    count: "text-sky",
    finder: "bg-[#e1f4fb]",
    hero: { wall: "#073b5a", tone: "sky" },
  },
} as const satisfies Record<string, { hero: HeroTheme } & Record<string, unknown>>;

export const themeOfDivision = (divisionId: string) =>
  divisionThemes[divisionId as keyof typeof divisionThemes] ?? divisionThemes.d0;
