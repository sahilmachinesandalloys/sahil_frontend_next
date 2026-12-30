import { routes } from "@/lib/routes";
import type { NavLink } from "@/types/navigation";

export interface Topic {
  question: string;
  /** Small line above the answer. */
  label: string;
  title: string;
  links: NavLink[];
  /** Words that lead to this topic, and what the search calls it. */
  words: RegExp;
  found: string;
}

/** Questions of the enquiry assistant, with the pages that answer them. */
export const topics: Topic[] = [
  {
    question: "I need a machine",
    label: "New project",
    title: "Choose how to begin",
    links: [
      { label: "Browse by operation", href: routes.machineSelector },
      { label: "Compare two models", href: routes.compare },
      { label: "Describe a component", href: routes.machineBrief },
      { label: "Discuss a machine purchase", href: routes.quote },
    ],
    words:
      /machine|purchase|quote|pricing|quotation|technical|application|job|project|part size|vtl|mill|cnc|lathe|budget/i,
    found: "Machine purchase or process review",
  },
  {
    question: "I own a Sahil machine",
    label: "After-sales",
    title: "What does the machine need?",
    links: [
      { label: "Technical service", href: routes.technicalSupport },
      { label: "Genuine spare parts", href: routes.spareParts },
      { label: "Preventive maintenance", href: routes.preventiveMaintenance },
      { label: "Operator training", href: routes.training },
      { label: "Contact CARE", href: `${routes.contact}?type=service` },
    ],
    words: /support|spares?|alarm|manual|error|service|maintenance|repair|spindle|breakdown|fault|warranty|installed/i,
    found: "Installed machines and parts",
  },
  {
    question: "I want to work with Sahil",
    label: "Partnerships",
    title: "Select a business opportunity",
    links: [
      { label: "Dealer partnership", href: routes.dealers },
      { label: "Supply components", href: routes.vendorRegistration },
      { label: "Technology collaboration", href: routes.collaboration },
    ],
    words: /partner|distributor|dealer|collaborate|supplier|vendor|supply/i,
    found: "Channel or supplier enquiry",
  },
  {
    question: "I have a commercial question",
    label: "Commercial",
    title: "Where can we help?",
    links: [
      { label: "Financing assistance", href: routes.financing },
      { label: "International markets", href: routes.globalMarkets },
      { label: "Reach headquarters", href: `${routes.contact}?type=general` },
    ],
    words: /commercial|finance|terms|loan|payment|delivery/i,
    found: "Commercial question",
  },
];

/** The topic a text is about. A machine that is already installed goes before everything else. */
export function findTopic(text: string): number {
  const service = 1;
  return topics[service].words.test(text) ? service : topics.findIndex(({ words }) => words.test(text));
}
