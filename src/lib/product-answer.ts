import { compact } from "@/lib/match";
import { findByName, modelRows, type NamedRow } from "@/lib/site-search";
import type { Accessory } from "@/lib/search";
import type { Catalogue, MachineModel } from "@/types/catalogue";

export interface AnswerResult extends NamedRow {
  title: string;
  text: string;
  /** Set for a machine, empty for an accessory. */
  model?: MachineModel;
}

export type ProductAnswer =
  | { kind: "results"; results: AnswerResult[] }
  /** Number of the workpiece in `data/workpieces`. */
  | { kind: "workpiece"; workpiece: number }
  | { kind: "person" };

/** Words of a question that say nothing about the product. */
const filler =
  /\b(can|i|see|a|please|for|your|the|catalogue|catalog|download|get|show|me|specs|specifications|of|pdf|need|model|details|want|what|are|is|on|about)\b/gi;

/** Workpieces people ask about, in the order of `data/workpieces`. */
const workpieceWords = [
  /flange|\brings?\b|pulley|wheel blank/i,
  /shafts?\b/i,
  /housing|\bbores?\b|gearbox/i,
  /wheelset|railway/i,
  /\brolls?\b/i,
  /\bplates?\b|bed casting/i,
];

/** Questions that only the team can answer. */
const commercial = /quot|pric|deliver|safe|lead time|contact|warranty/i;

/** Answers a question about the public range with products, a workpiece or a person to ask. */
export function answerQuestion(question: string, catalogue: Catalogue, accessories: Accessory[]): ProductAnswer {
  const rows: AnswerResult[] = [
    ...modelRows(catalogue).map(({ hit, ...row }) => ({ ...row, title: hit.title, text: hit.text })),
    ...accessories.map(({ name, group, aliases }) => ({
      title: name,
      text: group,
      names: [name, ...aliases].map(compact),
      words: [name, ...aliases].join(" "),
    })),
  ];
  const term = question.replace(filler, " ").replace(/[?.,]/g, " ").trim();
  const results = term ? findByName(rows, term) : [];
  const forTeam = commercial.test(question);

  if (results.length && !forTeam && !/travel/i.test(question)) return { kind: "results", results };
  const workpiece = workpieceWords.findIndex((words) => words.test(question));
  if (!results.length && !forTeam && workpiece >= 0) return { kind: "workpiece", workpiece };
  return { kind: "person" };
}
