/** Size or load that can be checked against the catalogue. */
export interface Requirement {
  label: string;
  unit: "mm" | "kg";
  /** Specification that holds the limit. */
  spec: RegExp;
  /** The specification is a range, so the value also has to reach its lower end. */
  range?: true;
}

export const requirements = {
  diameter: { label: "Turning diameter", unit: "mm", spec: /^max(?:imum)?\.? turning diameter$/i },
  table: { label: "Table diameter", unit: "mm", spec: /^(?:table|chuck) diameter$/i },
  height: { label: "Working height", unit: "mm", spec: /^(?:max )?(?:turning|working) height$/i },
  load: {
    label: "Load incl. fixture",
    unit: "kg",
    spec: /^(?:max(?:imum)?\.? (?:job load|job weight|load capacity|load on table))$/i,
  },
  swing: { label: "Swing over slide", unit: "mm", spec: /^swing over cross slide$/i },
  centres: { label: "Between centres", unit: "mm", spec: /^distance between centers$/i },
  length: { label: "Turning length", unit: "mm", spec: /^(?:max )?turning length$/i },
  x: { label: "X travel", unit: "mm", spec: /^x axis travel$/i },
  y: { label: "Y travel", unit: "mm", spec: /^y axis travel$/i },
  z: { label: "Z travel", unit: "mm", spec: /^z axis travel$/i },
  bore: { label: "Bore diameter", unit: "mm", spec: /^max boring capacity$/i },
  wheel: {
    label: "Tread diameter",
    unit: "mm",
    spec: /^(?:max(?:imum)? tread diameter|tread diameter range)$/i,
    range: true,
  },
  axleLength: { label: "Axle length", unit: "mm", spec: /^axle length range$/i, range: true },
  wheelWidth: { label: "Wheel width", unit: "mm", spec: /^wheel width$/i, range: true },
  tableLoad: { label: "Loaded table mass", unit: "kg", spec: /^table load capacity$/i },
  bedSwing: { label: "Swing over bed", unit: "mm", spec: /^swing over bed$/i },
  ramTravel: { label: "Ram travel", unit: "mm", spec: /^Z axis ram travel$/i },
  spindleTravel: { label: "Spindle travel", unit: "mm", spec: /^W axis spindle travel$/i },
  axleMass: { label: "Axle workpiece mass", unit: "kg", spec: /^max workpiece weight$/i },
  journal: { label: "Axle journal diameter", unit: "mm", spec: /^axle journal diameter range$/i, range: true },
  journalLength: { label: "Journal length", unit: "mm", spec: /^axle journal length range$/i, range: true },
  columnGap: { label: "Between columns", unit: "mm", spec: /^distance between columns$/i },
} satisfies Record<string, Requirement>;

export type RequirementId = keyof typeof requirements;

export interface Operation {
  name: string;
  /** Machine families that can do it. */
  families: string[];
  requirements: RequirementId[];
  /** Values of "Try example", in the same order. */
  example: number[];
  /** Start of the model codes, when only a part of the families fits. */
  code?: string;
}

export interface Workpiece {
  name: string;
  image: string;
  /** What to check before choosing. */
  advice: string;
  operations: Operation[];
}

export const workpieces: Workpiece[] = [
  {
    name: "Rings & flanges",
    image: "/images/menu/ring.jpg",
    advice: "Check the clamping diameter, tool clearance and load with the fixture fitted.",
    operations: [
      {
        name: "CNC vertical turning",
        families: ["f0-0-0", "f0-0-2", "f0-0-3"],
        requirements: ["diameter", "height", "load"],
        example: [2400, 1250, 4800],
        code: "CNC ",
      },
      {
        name: "Turn, mill & drill",
        families: ["f3-0-0"],
        requirements: ["diameter", "height", "load"],
        example: [2200, 900, 6200],
      },
      {
        name: "Conventional turning",
        families: ["f0-0-1", "f0-0-3"],
        requirements: ["diameter", "height", "load"],
        example: [3500, 2100, 12500],
        code: "VTL ",
      },
    ],
  },
  {
    name: "Shafts",
    image: "/images/menu/shaft.jpg",
    advice:
      "Use the required swing over the cross slide and distance between centres. Verify cutting diameter, support and tooling separately.",
    operations: [
      {
        name: "Straight turning",
        families: ["f0-1-0", "f0-1-1"],
        requirements: ["swing", "centres"],
        example: [950, 6000],
      },
      {
        name: "Turning & milling",
        families: ["f3-1-0"],
        requirements: ["diameter", "length", "swing"],
        example: [900, 5000, 950],
      },
    ],
  },
  {
    name: "Gearbox housings",
    image: "/images/menu/boring.jpg",
    advice: "Check bore depth, spindle reach and the loaded fixture on the rotary table.",
    operations: [
      {
        name: "Horizontal boring",
        families: ["f2-0-0"],
        requirements: ["bore", "x", "load"],
        example: [550, 3200, 7000],
      },
      { name: "Horizontal milling", families: ["f1-2-2"], requirements: ["x", "y", "z"], example: [950, 700, 650] },
    ],
  },
  {
    name: "Railway wheelsets",
    image: "/images/menu/rail.jpg",
    advice: "Check wheel gauge, axle loading and wheelset access before choosing a lathe.",
    operations: [
      { name: "Surface reprofiling", families: ["f4-0-0"], requirements: ["wheel"], example: [1100] },
      { name: "Underfloor reprofiling", families: ["f4-0-2"], requirements: ["wheel"], example: [1300] },
      {
        name: "Portal reprofiling",
        families: ["f4-0-1"],
        requirements: ["wheel", "wheelWidth", "axleLength"],
        example: [900, 100, 2400],
      },
    ],
  },
  {
    name: "Mill rolls",
    image: "/images/menu/shaft.jpg",
    advice: "Check the journal diameters, steady rests, weight distribution and torque at cutting speed.",
    operations: [
      {
        name: "Roll turning",
        families: ["f0-3-0"],
        requirements: ["diameter", "length", "load"],
        example: [2200, 7000, 15000],
      },
    ],
  },
  {
    name: "Machine beds & plates",
    image: "/images/menu/heavy.jpg",
    advice:
      "Enter the required axis travels with machining allowances. Check table size, column clearance and load distribution separately.",
    operations: [
      {
        name: "3-axis milling",
        families: ["f1-0-0", "f1-1-0"],
        requirements: ["x", "y", "z"],
        example: [6000, 2600, 900],
      },
      {
        name: "5-axis milling",
        families: ["f1-0-1", "f1-1-1"],
        requirements: ["x", "y", "z"],
        example: [5000, 2000, 950],
      },
    ],
  },
  {
    name: "Valve bodies & pump casings",
    image: "/images/menu/boring.jpg",
    advice: "Check flange positions, tool access, bore depth and the fixture overhang.",
    operations: [
      {
        name: "Horizontal boring",
        families: ["f2-0-0"],
        requirements: ["bore", "x", "load"],
        example: [300, 1400, 1500],
      },
      {
        name: "Face milling & drilling",
        families: ["f1-2-2", "f1-2-3"],
        requirements: ["x", "y", "z"],
        example: [800, 500, 400],
      },
      {
        name: "Vertical turning of circular casings",
        families: ["f0-0-0"],
        requirements: ["diameter", "height", "load"],
        example: [1200, 700, 1400],
      },
    ],
  },
  {
    name: "Turbine rings & bearing races",
    image: "/images/menu/ring.jpg",
    advice: "Check support points, distortion and the finished runout before selecting a clamping method.",
    operations: [
      {
        name: "Vertical turning",
        families: ["f0-0-0", "f0-0-3"],
        requirements: ["diameter", "height", "load"],
        example: [2500, 950, 4500],
        code: "CNC ",
      },
      {
        name: "Turning with indexed drilling",
        families: ["f3-0-0"],
        requirements: ["diameter", "height", "load"],
        example: [1700, 600, 2500],
      },
    ],
  },
  {
    name: "Pipes, couplings & tubulars",
    image: "/images/menu/shaft.jpg",
    advice: "Confirm through-bore, wall thickness, threading specification and outboard support.",
    operations: [
      {
        name: "End turning & threading",
        families: ["f0-4-0"],
        requirements: ["bedSwing", "centres", "load"],
        example: [900, 3000, 1500],
      },
      {
        name: "Coupling turning",
        families: ["f0-1-0", "f0-1-1"],
        requirements: ["swing", "centres"],
        example: [420, 900],
      },
    ],
  },
  {
    name: "Dies & moulds",
    image: "/images/menu/heavy.jpg",
    advice: "Enter required travel including tool clearance. Confirm tool length, detail angles and finish.",
    operations: [
      { name: "Vertical machining", families: ["f1-2-3"], requirements: ["x", "y", "z"], example: [1100, 650, 480] },
      {
        name: "Five-axis contouring",
        families: ["f1-0-1", "f1-1-1"],
        requirements: ["x", "y", "z"],
        example: [2500, 1700, 700],
      },
    ],
  },
  {
    name: "Large welded frames",
    image: "/images/menu/heavy.jpg",
    advice: "Include clamps and machining allowance. Check access to the highest and lowest faces.",
    operations: [
      {
        name: "Gantry machining",
        families: ["f1-1-0", "f1-1-1"],
        requirements: ["x", "y", "z"],
        example: [4000, 2400, 850],
      },
      { name: "Floor boring", families: ["f2-1-0"], requirements: ["spindleTravel", "ramTravel"], example: [500, 600] },
      {
        name: "Travelling-column milling",
        families: ["f1-2-1"],
        requirements: ["x", "tableLoad"],
        example: [3500, 3500],
      },
    ],
  },
  {
    name: "Discs, drums & flywheels",
    image: "/images/menu/ring.jpg",
    advice: "Check imbalance, workholding and clearance over the cross slide.",
    operations: [
      { name: "Facing", families: ["f0-2-0"], requirements: ["bedSwing", "swing"], example: [1600, 950] },
      {
        name: "Vertical turning",
        families: ["f0-0-0", "f0-0-2"],
        requirements: ["diameter", "height", "load"],
        example: [1200, 450, 1400],
      },
    ],
  },
  {
    name: "Gear blanks & hubs",
    image: "/images/menu/ring.jpg",
    advice:
      "Confirm bore tolerance, shoulder position, bolt circle and any indexed features. Gear cutting is a separate operation.",
    operations: [
      {
        name: "Turning & boring",
        families: ["f0-0-0", "f0-0-2"],
        requirements: ["diameter", "height", "load"],
        example: [950, 500, 1200],
      },
      {
        name: "Mill and drill on a turned blank",
        families: ["f3-0-0", "f3-0-1"],
        requirements: ["diameter", "height", "load"],
        example: [850, 450, 980],
      },
    ],
  },
  {
    name: "Railway axles",
    image: "/images/menu/rail.jpg",
    advice: "Share the axle profile, wheel-seat limits, journal diameters and required surface finish.",
    operations: [
      { name: "Axle turning", families: ["f4-1-0"], requirements: ["swing", "axleMass"], example: [300, 850] },
      {
        name: "Axle burnishing",
        families: ["f4-1-1"],
        requirements: ["journal", "journalLength"],
        example: [160, 200],
      },
    ],
  },
  {
    name: "Bogie frames & rail sections",
    image: "/images/menu/rail.jpg",
    advice: "Confirm rail section or frame drawing and fixture reference points before choosing the process.",
    operations: [
      {
        name: "Bogie frame machining",
        families: ["f4-3-0"],
        requirements: ["x", "y", "columnGap"],
        example: [3000, 2000, 2200],
      },
      { name: "Rail planing", families: ["f4-2-0"], requirements: ["x"], example: [8000] },
    ],
  },
  {
    name: "Heavy gearbox & engine blocks",
    image: "/images/menu/boring.jpg",
    advice: "Confirm line-bore depth, datum scheme, coaxiality and fixture position.",
    operations: [
      { name: "Floor boring", families: ["f2-1-0"], requirements: ["spindleTravel", "ramTravel"], example: [420, 600] },
      { name: "Opposed boring", families: ["f2-2-0"], requirements: ["x", "tableLoad"], example: [1800, 4500] },
      { name: "Table boring", families: ["f2-0-0"], requirements: ["bore", "x", "load"], example: [400, 1600, 3500] },
    ],
  },
  {
    name: "Tool plates & fixture bases",
    image: "/images/menu/heavy.jpg",
    advice: "Allow for edge access, bolt pitch, clamp positions and flatness across the working area.",
    operations: [
      {
        name: "Double-column machining",
        families: ["f1-0-0", "f1-0-1"],
        requirements: ["x", "y", "z"],
        example: [3000, 1800, 650],
      },
      { name: "Horizontal bed milling", families: ["f1-2-0"], requirements: ["x", "tableLoad"], example: [1800, 3000] },
    ],
  },
  {
    name: "Rotors & drive spindles",
    image: "/images/menu/shaft.jpg",
    advice: "Check steady positions, chuck access, centre support and the required milling envelope.",
    operations: [
      {
        name: "Turning between centres",
        families: ["f0-1-0", "f0-1-1"],
        requirements: ["swing", "centres"],
        example: [400, 1600],
      },
      {
        name: "Turn-mill with live tooling",
        families: ["f3-1-0", "f3-1-1"],
        requirements: ["diameter", "length", "swing"],
        example: [320, 1200, 400],
      },
    ],
  },
];

/** Models with catalogue values that Engineering is still checking. */
export const unconfirmed = new Set([
  "m0-0-0-0-0",
  "m0-0-0-1-0",
  "m0-0-0-2-0",
  "m0-0-0-3-0",
  "m0-0-0-4-0",
  "m0-0-0-5-0",
  "m0-0-0-6-0",
  "m0-0-0-7-0",
  "m1-1-2-0-0",
  "m1-1-2-0-1",
  "m1-1-2-0-2",
  "m1-1-2-0-3",
  "m1-2-0-0-0",
  "m2-2-0-0-0",
  "m2-2-0-0-1",
  "m2-2-0-0-2",
  "m3-1-1-0-3",
  "m1-2-0-0-1",
  "m1-2-0-0-2",
  "m1-2-1-0-0",
  "m1-2-1-0-1",
  "m1-2-1-0-2",
  "m1-2-1-0-3",
  "m0-0-3-0-0",
  "m0-0-3-0-1",
  "m0-0-3-0-2",
  "m0-0-3-0-3",
  "m0-0-3-1-0",
  "m0-0-3-1-1",
  "m0-1-0-2-0",
  "m1-0-1-1-0",
  "m1-0-1-2-0",
  "m1-0-1-3-0",
  "m1-0-1-4-0",
  "m1-1-1-0-0",
  "m2-1-0-0-0",
  "m2-1-0-1-0",
  "m2-1-0-2-0",
  "m2-1-0-3-0",
  "m3-1-1-0-0",
  "m3-1-1-0-1",
  "m3-1-1-0-2",
  "m4-0-0-0-0",
  "m4-0-0-0-1",
  "m4-0-0-0-2",
  "m4-0-0-0-3",
  "m4-0-2-0-0",
  "m4-0-3-0-0",
  "m5-0-0-0-0",
  "m5-0-1-0-0",
  "m5-0-2-0-0",
]);
