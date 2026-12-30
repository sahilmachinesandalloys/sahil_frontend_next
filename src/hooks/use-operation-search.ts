"use client";

import { useState } from "react";
import { workpieces } from "@/data/workpieces";

export interface OperationChoice {
  /** Place of the workpiece and the operation in the list. */
  part: number;
  operation: number;
  label: string;
}

const plain = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

/** Every workpiece with each operation, e.g. "Bearing housings · Boring". */
const choices: OperationChoice[] = workpieces.flatMap(({ name, operations }, part) =>
  operations.map((item, operation) => ({ part, operation, label: `${name} · ${item.name}` })),
);

/** Text search in all workpieces and operations. */
export function useOperationSearch() {
  const [text, setText] = useState("");
  const found = choices.filter(({ label }) => plain(label).includes(plain(text)));
  const count = `${found.length} operation ${found.length === 1 ? "choice" : "choices"}`;
  return { text, setText, found, count };
}
