export interface Simulation {
  title: string;
  src: string;
  poster: string;
  /** Length in seconds. */
  seconds: number;
  chapters: { time: number; title: string }[];
  transcript: string[];
}

export interface Brochure {
  label: string;
  title: string;
  href: string;
  cover: string;
  pages: number;
  size: string;
}

/** Close-up of the product photo. */
export interface PhotoView {
  label: string;
  /** Caption while the view is shown. */
  note: string;
  /** Size and shift of the photo; the shift is in percent of the frame. */
  zoom?: { scale: number; x: number; y: number };
}

export interface ProductMedia {
  /** Replaces the family introduction on the product page. */
  intro?: string;
  brochure?: Brochure;
  model3d?: { src: string; poster: string };
  simulation?: Simulation;
  /** Caption under the photo. */
  photoNote?: string;
  views?: PhotoView[];
  /** What the standard build of this size covers. */
  standardRange?: string;
  /** Line under the specification table. */
  specNote?: string;
  /** Line above the photo at the top of the page. */
  heroNote?: string;
  /** Wording of the points Engineering must confirm. Falls back to the specification names. */
  confirm?: string[];
  /** Shown beside the 3D model and simulation. */
  mediaNote?: string;
}

/** Documents, 3D models and films by model id. Every field is optional. */
export const productMedia: Record<string, ProductMedia> = {
  "m0-0-0-0-0": {
    intro:
      "Turn flanges, couplings and housings. For a fit check, share the bore depth, mounted height and total weight with the fixture.",
    photoNote: "CNC VTL 1000 · Catalogue image",
    views: [
      { label: "Full view", note: "CNC VTL 1000 · Catalogue image" },
      { label: "Controls", note: "CNC VTL 1000 · Control panel detail", zoom: { scale: 3.55, x: -66, y: -14.4 } },
      { label: "Conveyor", note: "CNC VTL 1000 · Conveyor detail", zoom: { scale: 2.24, x: -58.4, y: -37.8 } },
    ],
  },
  "m0-0-0-3-0": {
    standardRange: "Ø3,000 mm turning and 10 t. Working heights are provisional.",
    specNote:
      "Standard turning diameter and load. Confirm working height, horizontal travel and combined capacity with Engineering.",
  },
  "m0-0-0-4-0": {
    standardRange: "Ø4,000 mm turning and 15 t. Choose a working height of 2,000, 2,500 or 3,000 mm.",
    specNote:
      "Standard turning diameter, load and height options. Confirm the combined capacity and horizontal travel with Engineering.",
  },
  "m1-1-2-0-0": {
    intro:
      "Share the part diameter, loaded weight and fixture height. Engineering will check rotary clearance and travel. The 3D preview illustrates the layout only.",
    brochure: {
      label: "Series brochure",
      title: "CNC Gantry Machining Centers with Rotary Table",
      href: "/brochures/gtr-series.pdf",
      cover: "/images/products/gtr-series-brochure.jpg",
      pages: 12,
      size: "481 KB",
    },
    heroNote: "Illustrative 3D · Confirm the rotary setup before ordering.",
    confirm: [
      "X-axis travel",
      "Rotary Table Diameter",
      "Rotary table capacity",
      "Spindle motor power",
      "CNC controller options",
    ],
    model3d: { src: "/models/gtr-100.glb", poster: "/images/products/gtr-100-3d.jpg" },
    mediaNote: "Illustration only. The rotary table diameter, load and travel need engineering confirmation.",
    simulation: {
      title: "C-axis face milling",
      src: "/videos/gtr-100-simulation.mp4",
      poster: "/images/products/gtr-100-3d.jpg",
      seconds: 36,
      chapters: [
        { time: 0, title: "Overview" },
        { time: 5.3, title: "Twin-column gantry" },
        { time: 10.3, title: "Vertical ram infeed" },
        { time: 14.7, title: "C-axis face milling" },
        { time: 19.3, title: "Rotary table" },
        { time: 24.2, title: "Tool retraction" },
      ],
      transcript: [
        "Meet the SURAJ GTR 100 from Sahil Machines.",
        "The twin-column gantry travels along a ten-metre fixed table.",
        "The vertical ram lowers the face mill into position.",
        "The C axis rotates the clamped ring beneath the cutter.",
        "The rotary table measures two and a half metres across.",
        "After one full revolution, the tool retracts.",
        "Explore the GTR 100 at sahilcnc.com.",
      ],
    },
  },
};

/** Texts for every model of a family. A model can replace them in `productMedia`. */
export const familyMedia: Record<string, ProductMedia> = {
  "f0-0-0": {
    intro:
      "Turn, face and bore large circular parts on a vertical table. Check the mounted height and total weight of the part and fixture together.",
    specNote: "Preview specifications. Drive and height options vary. Engineering must confirm horizontal travel.",
  },
};

/** Banner text of a family page, when it differs from the catalogue. */
export const familyIntros: Record<string, { text: string }> = {
  "f0-0-0": {
    text: "The table supports the job. Turning diameter sets the machining limit. Check bore depth and tool reach for deep housings.",
  },
};
