import Link from "next/link";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { routes } from "@/lib/routes";
import type { NavLink } from "@/types/navigation";
import { WorkpieceDrawing, type WorkpieceName } from "./workpiece-drawing";
import { WorkpieceButton, paper, workpieceNotes } from "./workpiece-button";

interface ApplicationPartsProps {
  code: string;
  context: string;
  /** Industry pages to link to. Without them the drawings of typical turned parts are shown. */
  links?: NavLink[];
  /** Workpiece that the finder opens with. */
  part: number;
}

const card =
  "group block h-full w-full overflow-hidden rounded-card border border-line bg-white text-left transition duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-card";
const name =
  "flex min-h-11 items-center justify-between gap-2 px-3 font-bold tracking-[-0.02em] group-hover:text-brand-dark md:px-[15px]";
const arrow = <Icon name="chevronRight" className="size-[17px] shrink-0 text-[#a52e13]" />;

/** "Application components": parts this machine is often used for. */
export function ApplicationParts({ code, context, links, part }: ApplicationPartsProps) {
  return (
    <div className="mb-[25px]">
      <SectionHeading title="Application components" size="title" className="mb-4">
        <TextLink href={`${routes.findByWorkpiece}?part=${part}`}>Choose by workpiece</TextLink>
      </SectionHeading>
      <RevealGroup className="grid grid-cols-2 gap-2.5 md:gap-3.5 lg:grid-cols-4">
        {links
          ? links.map(({ label, href, group }) => (
              <RevealItem key={href} from="tilt">
                <Link href={href} className={card}>
                  <small className="block px-3 pt-3 text-[13px] text-body md:px-[15px]">{group}</small>
                  <strong className={name}>
                    {label} {arrow}
                  </strong>
                </Link>
              </RevealItem>
            ))
          : (Object.keys(workpieceNotes) as WorkpieceName[]).map((item) => (
              <RevealItem key={item} from="tilt">
                <WorkpieceButton name={item} code={code} context={context} className={card}>
                  <WorkpieceDrawing name={item} className={`h-[110px] w-full md:h-[146px] ${paper}`} />
                  <strong className={name}>
                    {item} {arrow}
                  </strong>
                </WorkpieceButton>
              </RevealItem>
            ))}
      </RevealGroup>
    </div>
  );
}
