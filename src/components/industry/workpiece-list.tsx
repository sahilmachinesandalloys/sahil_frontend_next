import { RevealGroup } from "@/components/motion/reveal";
import { RowLink } from "@/components/ui/row-link";
import { getFamily } from "@/lib/catalogue";
import { partHref, type Industry, type Workpiece } from "@/lib/industries";

/** Parts of an industry with their operation and machine family. */
export function WorkpieceList({ industry, parts = industry.parts }: { industry: Industry; parts?: Workpiece[] }) {
  return (
    <RevealGroup>
      {parts.map((part) => (
        <RowLink
          key={part.name}
          href={partHref(industry, part)}
          title={part.name}
          note={part.material}
          middle={part.operation}
          end={getFamily(part.familyId).name}
        />
      ))}
    </RevealGroup>
  );
}
