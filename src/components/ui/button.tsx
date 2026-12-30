import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon, type IconName } from "./icon";

const base =
  "inline-flex items-center justify-center gap-2.5 whitespace-nowrap transition max-[23rem]:max-w-full max-[23rem]:whitespace-normal";

/** Shared by every button that is not orange. */
const plain =
  "min-h-11 rounded-sm border px-4 text-[0.9rem] font-bold tracking-[-0.02em] md:min-h-12 md:px-[1.35rem] md:text-[0.96rem]";

const variants = {
  /** Orange button. Its style lives in globals.css as `btn-primary`. */
  primary: "btn-primary",
  navy: "border-navy bg-navy text-white hover:bg-navy-deep",
  light: "border-white bg-white text-charcoal hover:bg-mist",
  outline: "border-line bg-white text-charcoal hover:border-ink",
  azure: "border-azure-deep bg-azure-deep text-white hover:bg-[#083674]",
  black: "border-charcoal bg-charcoal text-white hover:bg-black",
  ghost: "border-white/65 text-white hover:bg-white hover:text-ink",
} as const;

export type ButtonVariant = keyof typeof variants;

interface SharedProps {
  variant?: keyof typeof variants;
  /** Tighter orange button for the header on small screens. */
  compact?: boolean;
  icon?: IconName;
  iconAfter?: IconName;
  className?: string;
  children: ReactNode;
}

type ButtonProps = SharedProps &
  (
    | ({ href: string } & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">)
    | ({ href?: undefined } & Omit<ComponentProps<"button">, "className" | "children">)
  );

/** Renders a link when `href` is given, otherwise a real button. */
export function Button({ variant = "primary", compact, icon, iconAfter, className, children, ...props }: ButtonProps) {
  const classes = cn(
    base,
    variant !== "primary" && plain,
    variants[variant],
    compact && "btn-primary-compact",
    className,
  );
  const content = (
    <>
      {icon && <Icon name={icon} className="size-[1.1rem]" />}
      {children}
      {iconAfter && <Icon name={iconAfter} className="size-[1.1rem]" />}
    </>
  );

  return props.href !== undefined ? (
    <Link {...props} className={classes}>
      {content}
    </Link>
  ) : (
    <button type="button" {...props} className={classes}>
      {content}
    </button>
  );
}
