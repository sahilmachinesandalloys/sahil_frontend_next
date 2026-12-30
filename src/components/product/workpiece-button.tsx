import type { ReactNode } from "react";
import { EnquiryButton } from "@/components/enquiry/enquiry-button";
import { DialogButton } from "@/components/ui/dialog-button";
import { TextLink } from "@/components/ui/text-link";
import { routes } from "@/lib/routes";
import { WorkpieceDrawing, type WorkpieceName } from "./workpiece-drawing";

/** Typical parts of a vertical lathe and what the drawing should show. */
export const workpieceNotes: Record<WorkpieceName, string> = {
  Casing:
    "Check the internal bore, outer flange and mounting face. Include any ribs that could interfere with clamping.",
  Coupling:
    "Specify the bore fit, face runout and bolt circle. Include the length of the hub and the clamping allowance.",
  Flange:
    "Give the outside diameter, bore, face thickness and bolt pattern. Flag any drilling or tapping needed in the same setup.",
  "Gear blank":
    "Include the blank diameter, face width, bore and allowance for finishing. Describe any separate gear-cutting operation.",
};

interface WorkpieceButtonProps {
  name: WorkpieceName;
  code: string;
  context: string;
  className?: string;
  children: ReactNode;
}

/** Opens what Engineering needs to know about one typical part. */
export function WorkpieceButton({ name, code, context, className, children }: WorkpieceButtonProps) {
  return (
    <DialogButton title={`${name} machining`} label={children} className={className}>
      <div className="px-5 pb-6 pt-4 md:px-7 md:pb-8 md:pt-6">
        <WorkpieceDrawing name={name} className={`h-[146px] w-full rounded-card ${paper}`} />
        <h3 className="mt-5 text-panel font-bold">{code}</h3>
        <p className="mt-3 leading-[1.61] text-body md:text-[17px]">{workpieceNotes[name]}</p>
        <p className="mt-3 leading-[1.61] text-body md:text-[17px]">
          Check the mounted height and total load including the fixture.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <EnquiryButton
            kind="engineering"
            variant="primary"
            label="Ask Engineering"
            context={context}
            message={`${name} machining on ${code}. Please review the drawing, tooling and workholding.`}
          />
          <TextLink href={`${routes.findByWorkpiece}?part=0`}>Check dimensions</TextLink>
        </div>
      </div>
    </DialogButton>
  );
}

/** Dotted background of the drawings. */
export const paper = "bg-[#edf3f6] bg-[radial-gradient(#c9d6dd_1px,transparent_1px)] bg-size-[11px_11px]";
