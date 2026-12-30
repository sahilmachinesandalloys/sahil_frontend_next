export interface CookiePurpose {
  id: string;
  name: string;
  text: string;
  /** Always on. */
  required?: boolean;
}

export const cookiePurposes: CookiePurpose[] = [
  {
    id: "necessary",
    name: "Necessary",
    text: "Keep core website navigation and consent controls available.",
    required: true,
  },
  { id: "preferences", name: "Preferences", text: "Remember a selected region or display setting." },
  { id: "analytics", name: "Analytics", text: "Measure how visitors browse the machine range." },
  { id: "advertising", name: "Advertising", text: "Measure campaign results and tailor marketing." },
];

const KEY = "cookie-choices";

/**
 * Optional purposes the visitor allows. Empty until a choice is saved.
 * Check this before an analytics or advertising service is started.
 */
export function readCookieChoices(): string[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    if (!Array.isArray(saved)) return [];
    return cookiePurposes.filter(({ id, required }) => !required && saved.includes(id)).map(({ id }) => id);
  } catch {
    return [];
  }
}

/** Returns false when the browser does not allow saving. */
export function saveCookieChoices(ids: string[]): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify(ids));
    return true;
  } catch {
    return false;
  }
}
