import type { ReactNode } from "react";

/** Slim row above the breadcrumbs: the topic on the left, a link on the right. */
export function TopicBar({ topic, children }: { topic: string; children: ReactNode }) {
  return (
    <div className="wrap">
      <div className="flex min-h-14 items-center justify-between gap-2.5 border-b border-[#cedde2] py-3 md:min-h-[57px]">
        <strong className="text-[13px] leading-[1.55] tracking-[-0.012em]">{topic}</strong>
        {children}
      </div>
    </div>
  );
}
