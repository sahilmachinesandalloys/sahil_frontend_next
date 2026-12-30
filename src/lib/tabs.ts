const EVENT = "open-tab";

interface TabRequest {
  id: string;
  /** Id of a field to focus once the tab is open. */
  focus?: string;
}

/** Opens a tab from anywhere on the page and scrolls to it. */
export const openTab = (id: string, focus?: string) =>
  window.dispatchEvent(new CustomEvent<TabRequest>(EVENT, { detail: { id, focus } }));

export function onOpenTab(handler: (request: TabRequest) => void) {
  const listener = (event: Event) => handler((event as CustomEvent<TabRequest>).detail);
  window.addEventListener(EVENT, listener);
  return () => window.removeEventListener(EVENT, listener);
}
