import type { Resource } from "@/data/resources";
import type { CalculatorTool, NotesTool } from "@/lib/solutions";
import type { PictureHero } from "./hero";
import type { NavLink } from "./navigation";

export interface ArticleSection {
  title: string;
  text: string;
  /** Drawing under the text. */
  drawing?: "vertical-turning";
}

export interface Quiz {
  question: string;
  options: string[];
  answer: string;
  /** Shown after every choice. */
  reason: string;
}

/** Machine shown beside an article. `name` replaces the name from the catalogue. */
export interface RelatedMachine {
  id: string;
  name?: string;
}

/** Text file with blank lines to fill in. */
export interface Worksheet {
  label: string;
  fields: string[];
}

export interface Article {
  /** Title, summary and address, shared with the cards in the lists. */
  resource: Resource;
  /** Pages above this one in the breadcrumbs. The last one is also the way back. */
  parents: NavLink[];
  hero: PictureHero;
  action: string;
  /** Numbered points under the banner button. */
  points?: string[];
  tool: NotesTool | CalculatorTool;
  sections: ArticleSection[];
  table?: { columns: [string, string]; rows: [string, string][] };
  faq?: { question: string; answer: string };
  quiz?: Quiz;
  worksheet?: Worksheet;
  machine?: RelatedMachine;
  /** Button beside the article. */
  contact: string;
  /** "Continue exploring" links. */
  more: NavLink[];
  /** One question that goes along to the enquiry form. */
  ask: { title: string; question: string };
}
