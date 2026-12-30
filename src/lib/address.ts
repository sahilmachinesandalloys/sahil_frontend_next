/**
 * Keeps small choices, such as filters, in the address without loading the page again.
 * The Back button then brings them back, and the link can be shared.
 */
export function writeAddress(values: Record<string, string>) {
  const params = new URLSearchParams(window.location.search);
  for (const [name, value] of Object.entries(values)) {
    if (value) params.set(name, value);
    else params.delete(name);
  }
  const text = params.toString();
  const { pathname, search, hash } = window.location;
  if (search === (text && `?${text}`)) return;
  window.history.replaceState(window.history.state, "", `${pathname}${text && `?${text}`}${hash}`);
}

export const readAddress = () => new URLSearchParams(window.location.search);
