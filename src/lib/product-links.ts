import { industries, partHref } from "@/lib/industries";
import { accessoryHref, routes } from "@/lib/routes";
import type { Family } from "@/types/catalogue";
import type { NavLink } from "@/types/navigation";

const accessorySets = {
  milling: ["Automatic Tool Changer", "Angular Head", "Contact Probe System", "Chip Conveyor System"],
  vertical: ["Automatic Tool Changer", "Linear Scales", "Chip Conveyor System", "Probe System"],
  conventional: [
    "Digital Read Out",
    "Hydraulic Work Holding Fixtures",
    "Laser Measurement System",
    "Foundation Mounting Kit",
  ],
  shaft: ["Hydraulic Chuck System", "Hydraulic Tailstock", "Programmable Steady Rest", "Chip Conveyor System"],
  boring: ["Facing Head", "Angular Head", "Rotary Table", "Linear Scales"],
  wheel: [
    "Wheel Data Management Software",
    "Wheel Profile Database",
    "Chip Conveyor System",
    "Brake Disc Machining Arrangement",
  ],
  railway: ["Linear Scales", "Probe System", "Chip Conveyor System", "Foundation Mounting Kit"],
  castings: [
    "Special T Slot Layout",
    "Foundation Mounting Kit",
    "Hydraulic Work Holding Fixtures",
    "Laser Measurement System",
  ],
};

function accessorySet({ id, name, divisionId, categoryId }: Family): keyof typeof accessorySets {
  if (divisionId === "d1") return "milling";
  if (divisionId === "d2") return "boring";
  if (divisionId === "d4") return name.includes("Wheel") ? "wheel" : "railway";
  if (divisionId === "d5") return "castings";
  if (id === "f0-0-1") return "conventional";
  return isVertical(categoryId) ? "vertical" : "shaft";
}

/** Lathes with a vertical spindle. Their page shows drawings of typical parts. */
export const isVertical = (categoryId: string) => ["c0-0", "c3-0"].includes(categoryId);

/** Accessories that are often used with a machine family. */
export const accessoriesFor = (family: Family): NavLink[] =>
  accessorySets[accessorySet(family)].map((label) => ({ label, href: accessoryHref(label) }));

export const servicesFor = ({ divisionId }: Family): NavLink[] =>
  divisionId === "d5"
    ? [
        { label: "Installation", href: routes.installation },
        { label: "Technical support", href: routes.technicalSupport },
        { label: "Machine alignment", href: routes.calibration },
        { label: "Warranty support", href: routes.warranty },
      ]
    : [
        { label: "Annual maintenance contracts", href: routes.maintenance },
        { label: "Genuine spare parts", href: routes.spareParts },
        { label: "Laser calibration & alignment", href: routes.calibration },
        { label: "Operator & maintenance training", href: routes.training },
      ];

/** Parts of the industry pages that suit a machine family. `group` is the industry. */
export const industryPartsFor = (familyId: string): NavLink[] =>
  industries
    .flatMap((industry) =>
      industry.parts
        .filter((part) => part.familyId === familyId)
        .map((part) => ({ group: industry.name, label: part.name, href: partHref(industry, part) })),
    )
    .slice(0, 4);

/** Number of the workpiece that the workpiece finder opens with. */
export function finderPart({ id, divisionId, categoryId }: Family): number {
  if (divisionId === "d2") return 2;
  if (divisionId === "d4") return 3;
  if (id === "f0-3-0") return 4;
  if (divisionId === "d1") return 5;
  return isVertical(categoryId) ? 0 : 1;
}
