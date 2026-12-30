import { cn } from "@/lib/cn";

const paths = {
  academy: "M2 9l10-5 10 5-10 5zM6 11v6l6 3 6-3v-6M22 9v7",
  arrowDown: "M12 4v16m-6-6 6 6 6-6",
  arrowDownRight: "M5 5l14 14M19 6v13H6",
  arrowLeft: "M21 12H4m6-6-6 6 6 6",
  arrowRight: "M3 12h17m-6-6 6 6-6 6",
  arrowUpRight: "M5 19 19 5M6 5h13v13",
  bookmark: "M5 3h14v18l-7-5-7 5z",
  book: "M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15",
  chat: "M3 5Q3 3 6 3h12q3 0 3 3v9q0 3-3 3H9l-6 4Z M8 9h8M8 13h4",
  chevronDown: "M6 9l6 6 6-6",
  chevronLeft: "M15 5l-7 7 7 7",
  chevronRight: "M9 5l7 7-7 7",
  check: "M4 12l5 5L20 6",
  close: "M5 5l14 14M5 19L19 5",
  bars: "M3 21V8h6v13zM15 21V3h6v18z",
  compare: "M4 4h6v16H4zM14 4h6v16h-6z",
  cube: "M12 2 3 7v10l9 5 9-5V7ZM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5",
  download: "M4 16v4h16v-4M12 3v12m-5-5 5 5 5-5",
  file: "M5 2h10l4 4v16H5zM15 2v5h4M8 11h8M8 15h8M8 19h5",
  film: "M4 3h16v18H4zM4 8h16M9 3 6 8m8-5-3 5m8-5-3 5M10 11l5 3.5-5 3.5Z",
  expand: "M4 9V4h5M15 4h5v5M4 15v5h5M15 20h5v-5",
  gear: "M12 2v4m0 12v4M2 12h4m12 0h4M5 5l3 3m8 8 3 3M5 19l3-3m8-8 3-3M18 12a6 6 0 1 1-12 0 6 6 0 1 1 12 0",
  home: "M3 10 12 3l9 7v11h-6v-7H9v7H3Z",
  machine: "M3 3h18v18H3ZM7 3v12h10V3M3 17h18M12 3v5M10 8h4M11 11h2",
  headset:
    "M4 13v-2a8 8 0 1 1 16 0v5a5 5 0 0 1-5 5h-3M4 12h3v6H4a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1ZM20 12h-3v6h3a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1Z",
  factory: "M3 21V11l6-3v4l6-4v4h2V4h3l1 17ZM7 16h2M13 16h2",
  video: "M4 4h16v16H4ZM10 9l5 3-5 3Z",
  globe: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20",
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  list: "M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12",
  mail: "M3 5h18v14H3z M3 6l9 7 9-7",
  minus: "M4 12h16",
  menu: "M3 6h18M3 12h18M3 18h18",
  news: "M6 4h15v15q0 2-2 2H5q-2 0-2-2V8h3M6 4v14M10 8h7M10 12h3M10 16h7M17 12h.2",
  pause: "M8 5v14M16 5v14",
  play: "M7 4l13 8-13 8z",
  print: "M7 8V3h10v5M7 17H4V8h16v9h-3M7 14h10v7H7z",
  plus: "M4 12h16M12 4v16",
  reset: "M4 10a8 8 0 1 1 1 7M4 4v6h6",
  search: "M19 19l-4-4m2-6a7 7 0 1 1-14 0 7 7 0 1 1 14 0",
  height: "M5 3h14M5 21h14M12 5v14M9 8l3-3 3 3M9 16l3 3 3-3",
  weight: "M5 9h14l2 12H3zM9 9V6a3 3 0 0 1 6 0v3M12 13v4",
  diameter: "M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M3 21 21 3M3 16v5h5M16 3h5v5",
  tune: "M4 6h4m4 0h8M4 17h10m4 0h2M12 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0M18 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0",
  zoom: "M15 15l6 6M6 10h8M10 6v8M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0",
} as const;

export type IconName = keyof typeof paths;

/** 20px by default; pass a `size-*` class to change it. */
export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("shrink-0", !className?.includes("size-") && "size-5", className)}
    >
      <path d={paths[name]} />
    </svg>
  );
}
