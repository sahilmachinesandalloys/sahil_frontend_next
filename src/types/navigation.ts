export interface NavLink {
  label: string;
  href: string;
  /** Small line above the label in link rows, e.g. a region. */
  group?: string;
}

export interface NavMenuLink extends NavLink {
  image: string;
}

export interface NavSection {
  title: string;
  href: string;
  overview: string;
  image: string;
  groups: { title: string; links: NavMenuLink[] }[];
}
