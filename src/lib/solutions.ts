import data from "@/data/solutions.json";
import { industries, partHref } from "@/lib/industries";

export type Formula =
  "sum" | "difference" | "tolerance" | "product" | "ratio" | "share" | "count" | "energy" | "microns" | "cycles";

/** Three notes to write down. `questions` shows each hint as a question on a card. */
export interface NotesTool {
  kind: "notes" | "questions";
  title: string;
  fields: { name: string; hint: string }[];
  /** Slim bar that starts closed. */
  slim?: boolean;
}

/** A small calculation with two inputs. */
export interface CalculatorTool {
  kind: "calculator";
  title: string;
  labels: string[];
  resultLabel: string;
  formula: Formula;
  example: number[];
  note: string;
}

export interface Solution {
  name: string;
  /** Heading of the page, when it differs from the name. */
  title?: string;
  href: string;
  group: string;
  image: string;
  summary: string;
  /** Light banner instead of the dark one. */
  light: boolean;
  hero: {
    label?: string;
    caption?: string;
    steps?: string[];
    /** Without a photo the banner shows a drawing. */
    photo?: string;
    drawing?: "tilt" | "station";
    /** Photo on the left. */
    left?: boolean;
    /** Ruler marks along the bottom of the photo. */
    ruler?: boolean;
    /** "large" is a tall photo that runs into the page margin. */
    size?: "large" | "low";
  };
  tool: NotesTool | CalculatorTool;
  constraint: string;
  approach: string;
  check: string;
  ask: { title: string; question: string };
  /** Part that shows the solution in use. */
  example: { industry: string; part: string };
}

export const solutions = data as Solution[];

export const solutionGroups = [...new Set(solutions.map((solution) => solution.group))];

/** The part that shows a solution in use, with its industry and page. */
export function solutionExample({ example }: Solution) {
  const industry = industries.find((item) => item.name === example.industry)!;
  const part = industry.parts.find((item) => item.name === example.part)!;
  return { industry, part, href: partHref(industry, part) };
}
