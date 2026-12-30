import Image from "next/image";
import Link from "next/link";
import { EnquiryButton } from "@/components/enquiry/enquiry-button";
import { TextLink, textLinkClass } from "@/components/ui/text-link";
import { requirements, unconfirmed, type Operation } from "@/data/workpieces";
import type { Candidate } from "@/lib/workpiece-fit";

/** Families whose complete setup always needs a check, and the model with provisional heights. */
const RAM_LATHES = "f0-0-0";
const PROVISIONAL = "m0-0-0-3-0";

interface CandidateCardProps {
  candidate: Candidate;
  operation: Operation;
  familyHref: string;
  /** Text for the enquiry form. */
  brief: string;
}

/** Machine that reaches the entered dimensions, with its limits. */
export function CandidateCard({ candidate: { model, limits }, operation, familyHref, brief }: CandidateCardProps) {
  const note = "block text-[13px] leading-normal text-[#6b4a2a]";

  return (
    <article className="grid items-center gap-[17px] rounded-card border border-[#dce0df] bg-white p-3.5 shadow-[0_3px_16px_rgba(31,44,51,0.035)] transition hover:border-brand hover:shadow-card md:grid-cols-[minmax(0,26.5%)_1fr] md:gap-x-[17px]">
      <Link href={model.href} className="group block overflow-hidden">
        <Image
          src={model.image}
          alt={model.code}
          width={464}
          height={264}
          className="h-[132px] w-full object-contain transition-transform duration-500 group-hover:scale-105"
        />
      </Link>
      <div>
        <h3 className="text-[19.5px] font-bold leading-tight tracking-[-0.028em] md:text-[clamp(19.5px,1.54vw,27.2px)] md:leading-tight">
          <Link href={model.href} className="hover:text-brand-dark">
            {model.code}
          </Link>
        </h3>
        <Link
          href={familyHref}
          className="mb-2.5 mt-[3px] inline-flex min-h-7 items-center text-[13.6px] leading-[1.55] text-[#555958] underline underline-offset-4 hover:text-brand-dark"
        >
          {model.family}
        </Link>
        <dl className="my-2 flex flex-wrap gap-x-[18px] gap-y-2.5 md:gap-x-8">
          {limits.map((limit, i) => {
            const { label } = requirements[operation.requirements[i]];
            return (
              <div key={label}>
                <dt className="text-[12.6px] leading-[1.55] text-[#555958]">{label}</dt>
                <dd className="text-[14.4px] font-bold leading-[1.55] md:text-[15.2px]">
                  {limit?.text ?? "Check with us"}
                </dd>
              </div>
            );
          })}
        </dl>
        {model.familyId === RAM_LATHES && (
          <small className={note}>
            {model.id === PROVISIONAL
              ? "Provisional heights. Confirm the height and combined load with Engineering."
              : "Engineering must confirm the complete setup."}
          </small>
        )}
        <div className="flex min-h-10 flex-wrap items-center gap-x-5 [&>*]:text-[14.5px]!">
          <TextLink href={model.href}>View model</TextLink>
          <EnquiryButton
            kind="engineering"
            label="Enquire"
            ariaLabel={`Enquire about ${model.code}`}
            className={textLinkClass}
            context={`${model.family} · ${model.code}`}
            message={brief}
          />
        </div>
        {(unconfirmed.has(model.id) || limits.includes(null)) && (
          <small className={note}>Check specifications with Engineering</small>
        )}
      </div>
    </article>
  );
}
