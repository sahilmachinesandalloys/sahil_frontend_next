import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export const textLinkClass =
  "inline-flex items-center gap-2 py-1.5 text-[0.9rem] font-bold leading-[1.32] tracking-[-0.015em] text-brand-dark underline-offset-4 hover:underline md:text-[0.96rem]";

export function TextLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <Link href={href} className={cn(textLinkClass, className)}>
      {children}
    </Link>
  );
}
