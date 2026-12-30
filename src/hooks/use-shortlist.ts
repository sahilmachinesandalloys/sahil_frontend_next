"use client";

import { createStoredList } from "@/lib/stored-list";

const list = createStoredList("sahil-shortlist");
const toggle = (id: string) =>
  list.update((ids) => (ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id]));

/** Saved model ids. */
export const useShortlist = () => ({ ids: list.useList(), toggle });
