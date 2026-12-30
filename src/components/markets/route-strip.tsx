import { cn } from "@/lib/cn";

/** Dashed flight from Batala to the country. */
export function RouteStrip({ country, className }: { country: string; className?: string }) {
  return (
    <p
      className={cn(
        "flex items-center justify-center gap-3 text-base font-bold leading-[1.15] tracking-[-0.028em] text-white md:text-[clamp(16px,1.45vw,25.6px)]",
        className,
      )}
    >
      Batala
      <span className="sr-only">to</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 170 44"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-[23px] min-w-0 max-w-[230px] flex-1 text-[#8ae0c4] md:h-[60px]"
      >
        <path d="M8 36Q85 -20 162 36" strokeDasharray="4 5" />
        <circle cx="8" cy="36" r="4" fill="currentColor" />
        <circle cx="162" cy="36" r="4" fill="#ff7438" />
        <path d="m72 5 17 5-17 6 5-6z" fill="currentColor" />
      </svg>
      {country}
    </p>
  );
}
