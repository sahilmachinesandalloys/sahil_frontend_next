"use client";

import { createStoredList } from "@/lib/stored-list";

const list = createStoredList("sahil-recent");

/** Puts a model first in the recently viewed list, which keeps ten. */
export const addRecent = (id: string) => list.update((ids) => [id, ...ids.filter((item) => item !== id)].slice(0, 10));

export const useRecent = () => list.useList();
