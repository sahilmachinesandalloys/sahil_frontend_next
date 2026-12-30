import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";

interface CatalogueCoverProps {
  title: string;
  image: string;
  href: string;
  /** Small line above the title. */
  label?: string;
  className?: string;
}

/** A printed catalogue lying at an angle. */
export function CatalogueCover({ title, image, href, label = "Suraj", className }: CatalogueCoverProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative flex flex-col gap-2 overflow-hidden rounded-card bg-[linear-gradient(90deg,#bbced5,#fff_6%,#fff)] px-2 py-3 text-ink shadow-[0_12px_22px_rgb(0_21_36/0.19)] transition-transform duration-500 ease-out hover:z-10 hover:rotate-0! hover:scale-[1.03] md:p-[18px]",
        className,
      )}
    >
      <small className="text-[9px] font-bold uppercase leading-[1.45] tracking-[0.12em] text-[#cf390a] md:text-[10px]">
        {label}
      </small>
      <strong className="text-[13px] leading-[1.08] tracking-[-0.04em] md:text-[clamp(13px,1.65vw,29.1px)]">
        {title}
      </strong>
      <span className="relative min-h-0 flex-1">
        <Image src={image} alt="" fill preload sizes="(min-width: 768px) 25vw, 33vw" className="object-contain" />
      </span>
      <Icon
        name="arrowRight"
        className="size-5 self-end text-[#cf390a] transition-transform group-hover:translate-x-1"
      />
    </Link>
  );
}
