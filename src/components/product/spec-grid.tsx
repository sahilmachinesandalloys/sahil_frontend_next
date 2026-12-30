import { ReviewTag } from "@/components/ui/review-tag";
import type { Spec } from "@/types/catalogue";

/** Two-column grid of headline specifications. */
export function SpecGrid({ specs }: { specs: Spec[] }) {
  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-card border border-line bg-line">
      {specs.map((spec) => (
        <div key={spec.label} className="bg-sand px-[15px] py-[13px] last:odd:col-span-2">
          <dt className="text-[0.8rem] leading-[1.35] text-body">{spec.label}</dt>
          <dd className="mt-1 text-[clamp(1.05rem,1.36vw,1.38rem)] font-bold leading-[1.25] tracking-[-0.03em] text-charcoal">
            {spec.value} {spec.review && <ReviewTag />}
          </dd>
        </div>
      ))}
    </dl>
  );
}
