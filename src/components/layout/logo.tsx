import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href={routes.home} aria-label="Sahil Machines home" className={cn("block shrink-0", className)}>
      <Image
        src="/images/brand/logo.png"
        alt="SURAJ · Sahil Machines"
        width={267}
        height={98}
        loading="eager"
        unoptimized
        className="h-auto w-full"
      />
    </Link>
  );
}
