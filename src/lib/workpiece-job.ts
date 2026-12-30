import { requirements, workpieces, type RequirementId } from "@/data/workpieces";

/** The workpiece a visitor has described in "Find by workpiece". */
export interface WorkpieceJob {
  part: string;
  operation: string;
  /** Entered sizes and loads only. */
  sizes: { id: RequirementId; value: string }[];
}

const KEY = "workpiece-job";

/** Keeps the job for this browser tab, so the brief and the enquiry forms can use it. */
export function saveJob(job: WorkpieceJob) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(job));
  } catch {
    // Storage is off: the next page simply opens without the job.
  }
}

export function readJob(): WorkpieceJob | null {
  try {
    const job = JSON.parse(sessionStorage.getItem(KEY) ?? "null") as WorkpieceJob | null;
    return job && workpieces.some(({ name }) => name === job.part) && job.sizes.every(({ id }) => id in requirements)
      ? job
      : null;
  } catch {
    return null;
  }
}

export function clearJob() {
  try {
    sessionStorage.removeItem(KEY);
  } catch {
    // Nothing was stored.
  }
}

const isLoad = ({ id }: { id: RequirementId }) => requirements[id].unit === "kg";

/** "18000 kg (18 t)" and "3500 mm". */
const withUnit = ({ id, value }: WorkpieceJob["sizes"][number]) => {
  const { unit } = requirements[id];
  return `${value} ${unit}${unit === "kg" && Number(value) >= 1000 ? ` (${Number(value) / 1000} t)` : ""}`;
};

/** One line for each detail, for the text of an enquiry. */
export const jobLines = (job: WorkpieceJob): string[] => [
  `Workpiece: ${job.part}`,
  `Operation: ${job.operation}`,
  ...job.sizes.map((size) => `${requirements[size.id].label}: ${withUnit(size)}`),
];

/** The same details for the fields of the machine brief. */
export const jobFields = (job: WorkpieceJob) => ({
  component: job.part,
  operations: job.operation,
  size: job.sizes
    .filter((size) => !isLoad(size))
    .map(({ id, value }) => `${requirements[id].label} ${value}`)
    .join(" × "),
  weight: job.sizes.find(isLoad)?.value ?? "",
});
