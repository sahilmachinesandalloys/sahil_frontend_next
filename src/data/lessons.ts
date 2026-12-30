/** Short lesson with a sum the visitor can change. */
export interface Lesson {
  title: string;
  text: string;
  first: { label: string; example: number };
  second: { label: string; example: number };
  result: string;
  /** How often the second value counts, e.g. 2 for both ends. */
  times: 1 | 2;
}

const lessons = {
  height: {
    title: "Part and fixture height",
    text: "Stack height is the distance from the table face to the highest point of the mounted part. Check jaw clearance and tool access separately.",
    first: { label: "Part height", example: 660 },
    second: { label: "Fixture height", example: 120 },
    result: "Mounted height",
    times: 1,
  },
  shaft: {
    title: "Length between supports",
    text: "Include the axial space for the centre and the holding arrangement. The diameter and support points need their own check.",
    first: { label: "Blank length", example: 1100 },
    second: { label: "Axial allowance", example: 100 },
    result: "Length to discuss",
    times: 1,
  },
  travel: {
    title: "Travel beyond the part",
    text: "A tool may have to enter before the first edge and leave beyond the opposite edge. Add the approach distance at both ends.",
    first: { label: "Cut length", example: 2100 },
    second: { label: "Allowance per end", example: 75 },
    result: "Tool path length",
    times: 2,
  },
  reach: {
    title: "Reaching the far bore",
    text: "Measure the bore from its entry face and add the distance from the approach plane. Confirm tool stiffness and interference with Engineering.",
    first: { label: "Bore depth", example: 410 },
    second: { label: "Approach distance", example: 65 },
    result: "Distance to far end",
    times: 1,
  },
  surface: {
    title: "Laying out a supported area",
    text: "Add room for fixing and inspection along both edges. Check the support plan and concentrated loads separately.",
    first: { label: "Part width", example: 1750 },
    second: { label: "Clear margin per side", example: 125 },
    result: "Overall width",
    times: 2,
  },
  rail: {
    title: "Part and fixture envelope",
    text: "Allow room for both the component and locating equipment. Confirm the actual railway drawing and datum arrangement.",
    first: { label: "Part length", example: 1950 },
    second: { label: "Fixture allowance", example: 120 },
    result: "Combined length",
    times: 1,
  },
} satisfies Record<string, Lesson>;

/** Families that turn shafts between supports. */
const shaftFamilies = ["f0-1-0", "f0-1-1", "f0-3-0", "f0-4-0", "f3-1-0", "f3-1-1", "f4-1-0", "f4-1-1"];
const divisionLessons: Record<string, keyof typeof lessons> = { d1: "travel", d2: "reach", d4: "rail", d5: "surface" };

export const lessonFor = ({ id, divisionId }: { id: string; divisionId: string }): Lesson =>
  lessons[shaftFamilies.includes(id) ? "shaft" : (divisionLessons[divisionId] ?? "height")];
