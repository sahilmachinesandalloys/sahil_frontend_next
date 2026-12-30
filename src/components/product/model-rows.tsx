import { RevealGroup } from "@/components/motion/reveal";
import { RowLink } from "@/components/ui/row-link";
import { modelRows } from "@/lib/catalogue";
import type { Spec } from "@/types/catalogue";

const line = (spec?: Spec) => spec && `${spec.label} · ${spec.value}`;

/** Models of a family, one row each, with their two main values. */
export function ModelRows({ familyId }: { familyId: string }) {
  return (
    <RevealGroup>
      {modelRows(familyId).map(({ name, href, specs }) => (
        <RowLink key={href} href={href} title={name} middle={line(specs[0])} end={line(specs[1]) ?? "Model details"} />
      ))}
    </RevealGroup>
  );
}
