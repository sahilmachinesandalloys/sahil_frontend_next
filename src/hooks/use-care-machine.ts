import { useSyncExternalStore } from "react";

const KEY = "care-machine";
const listeners = new Set<() => void>();
/** Used when the browser blocks storage. */
let memory = "";

function read() {
  try {
    return sessionStorage.getItem(KEY) ?? "";
  } catch {
    return memory;
  }
}

/** Remembers the machine for this visit. An empty text clears it. */
export function chooseCareMachine(code: string) {
  memory = code;
  try {
    sessionStorage.setItem(KEY, code);
  } catch {
    // The choice still works until the page is reloaded.
  }
  listeners.forEach((notify) => notify());
}

const subscribe = (notify: () => void) => {
  listeners.add(notify);
  return () => {
    listeners.delete(notify);
  };
};

/** Model chosen on the CARE page, or an empty text. */
export const useCareMachine = () => useSyncExternalStore(subscribe, read, () => "");
