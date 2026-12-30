import Image from "next/image";
import { EnquiryButton } from "@/components/enquiry/enquiry-button";
import { textLinkClass } from "@/components/ui/text-link";
import { FactorList } from "./factor-list";
import { panelText, panelTitle } from "./text-panel";

interface TechnologyPanelProps {
  title: string;
  text: string;
  factors: string[];
  image: string;
  /** Machine or range named in the enquiry. */
  context: string;
}

/** Picture with text and the points Engineering will ask about. */
export function TechnologyPanel({ title, text, factors, image, context }: TechnologyPanelProps) {
  return (
    <div className="grid items-center gap-6 md:grid-cols-2 md:gap-[5vw]">
      <div className="relative aspect-[1.65] overflow-hidden rounded-card">
        <Image src={image} alt="" fill sizes="(min-width: 768px) 45vw, 90vw" className="object-cover" />
      </div>
      <div>
        <h3 className={panelTitle}>{title}</h3>
        <p className={panelText}>{text}</p>
        <h4 className={panelTitle}>Details for engineering review</h4>
        <FactorList factors={factors} />
        <EnquiryButton kind="engineering" label="Ask an engineer" className={textLinkClass} context={context} />
      </div>
    </div>
  );
}
