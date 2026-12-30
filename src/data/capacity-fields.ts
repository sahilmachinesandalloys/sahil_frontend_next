import type { MachineCardData } from "@/types/catalogue";

export interface CapacityField {
  label: string;
  /** Name of the specification. Other spellings in specs.json go in `also`. */
  spec: string;
  also?: string[];
  /** Values in another unit are marked for review. Left out for words, such as a material grade. */
  unit?: "mm" | "t" | "rpm";
  /** Sample value in the "Find a model" form. */
  example?: string;
  /** Uses the family name when a model has no value. */
  familyName?: true;
}

const fields = {
  turning: {
    label: "Turning diameter",
    spec: "Max. turning diameter",
    also: ["Max Turning Diameter", "Maximum Turning Diameter"],
    unit: "mm",
    example: "3200",
  },
  height: {
    label: "Mounted height",
    spec: "Working height",
    also: ["Max Turning Height", "Max Working Height"],
    unit: "mm",
    example: "700",
  },
  load: {
    label: "Total load",
    spec: "Max. job load",
    also: ["Maximum Job Weight", "Max Job Load", "Max Load Capacity"],
    unit: "t",
    example: "7",
  },
  table: { label: "Table or chuck Ø", spec: "Table diameter", also: ["Table Diameter", "Chuck Diameter"], unit: "mm" },
  chuck: { label: "Chuck Ø", spec: "Chuck Diameter", unit: "mm" },
  swing: { label: "Swing over bed", spec: "Swing Over Bed", unit: "mm", example: "1000" },
  centres: { label: "Between centres", spec: "Distance Between Centers", unit: "mm", example: "2000" },
  centreHeight: { label: "Centre height", spec: "Center Height", unit: "mm" },
  crossSlide: { label: "Over cross slide", spec: "Swing Over Cross Slide", unit: "mm", example: "500" },
  bore: { label: "Spindle bore", spec: "Spindle bore", unit: "mm", example: "80" },
  length: { label: "Turning length", spec: "Turning Length", unit: "mm", example: "3000" },
  x: {
    label: "X travel",
    spec: "X Axis Travel",
    also: ["X Axis Stroke", "X Axis Travel (Column Longitudinal)"],
    unit: "mm",
    example: "2500",
  },
  y: { label: "Y travel", spec: "Y Axis Travel", unit: "mm", example: "1500" },
  z: { label: "Z travel", spec: "Z Axis Travel", unit: "mm", example: "600" },
  columnGap: { label: "Column gap", spec: "Distance Between Columns", unit: "mm", example: "2000" },
  tableLoad: { label: "Table load", spec: "Table Load Capacity", unit: "t", example: "4" },
  speed: { label: "Spindle speed", spec: "Spindle Speed", unit: "rpm", example: "3000" },
  tableSize: { label: "Table size", spec: "Table Size" },
  spindle: { label: "Spindle Ø", spec: "Spindle Diameter", unit: "mm", example: "110" },
  boring: { label: "Boring Ø", spec: "Max Boring Capacity", unit: "mm", example: "300" },
  facing: { label: "Facing Ø", spec: "Max Facing Diameter", unit: "mm" },
  ram: { label: "Z ram travel", spec: "Z Axis Ram Travel", unit: "mm", example: "600" },
  spindleStroke: { label: "W stroke", spec: "W Axis Spindle Stroke", unit: "mm" },
  spindleGap: { label: "Spindle spacing", spec: "Distance Between Spindles", unit: "mm" },
  application: { label: "Application", spec: "Machine Type", familyName: true },
  tread: { label: "Max. tread Ø", spec: "Max Tread Diameter", also: ["Maximum Tread Diameter"], unit: "mm" },
  cycle: { label: "Cycle per set", spec: "Cycle Time / Wheel Set", also: ["Cycle Time per Wheel Set"] },
  partLength: { label: "Part length", spec: "Length of Workpiece Range", unit: "mm" },
  drive: { label: "Drive rating", spec: "Main Motor Power", also: ["Main Drive Motor Capacity"] },
  product: { label: "Product type", spec: "Product Type" },
  material: { label: "Material grades", spec: "Material Grades" },
  flatness: { label: "Flatness", spec: "Flatness Grades" },
  standard: { label: "Standard", spec: "Flatness Standards" },
} satisfies Record<string, CapacityField>;

/** Table columns of a category: one that is only shown, then the three people can filter by. */
export type Columns = [shown: keyof typeof fields, ...filters: (keyof typeof fields)[]];

export const fieldsOf = (columns: Columns): CapacityField[] => columns.map((name) => fields[name]);

/** Gives a specification the same name and unit in every family, so the table and the filters can compare it. */
export function alignSpecs(model: MachineCardData, columns: CapacityField[], familyName: string): MachineCardData {
  const specs = model.specs.map((spec) => {
    const field = columns.find(({ spec: name, also }) => name === spec.label || also?.includes(spec.label));
    if (!field) return spec;
    const value =
      field.unit === "t" ? spec.value.replace(/([\d.]+) kg$/, (_, kilos) => `${Number(kilos) / 1000} t`) : spec.value;
    const comparable = !field.unit || value.endsWith(` ${field.unit}`);
    return { ...spec, label: field.spec, value, ...(comparable ? {} : { review: true }) };
  });
  const missing = columns.filter((field) => field.familyName && !specs.some((spec) => spec.label === field.spec));
  return { ...model, specs: [...missing.map((field) => ({ label: field.spec, value: familyName })), ...specs] };
}
