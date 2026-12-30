import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/ui/icon";

interface ProductRowProps {
  title: string;
  text: string;
  href: string;
  /** Without a photo the row shows a symbol. */
  image?: string;
  onSelect?: () => void;
  /** Button on the right. */
  children?: ReactNode;
}

/** Photo, name and one line of text, as listed in the assistant and the machine selector. */
export function ProductRow({ title, text, href, image, onSelect, children }: ProductRowProps) {
  return (
    <li className="flex items-center gap-2.5 border-b border-line px-[3px] py-[9px] md:p-3">
      <Link
        href={href}
        onClick={onSelect}
        className="flex min-w-0 flex-1 items-center gap-[9px] hover:text-brand-dark md:gap-4"
      >
        {image ? (
          <Image
            src={image}
            alt=""
            width={74}
            height={58}
            className="h-[58px] w-12 shrink-0 rounded-sm object-contain md:w-[74px]"
          />
        ) : (
          <span className="grid h-[58px] w-12 shrink-0 place-items-center rounded-sm bg-mist text-body md:w-[74px]">
            <Icon name="gear" />
          </span>
        )}
        <span className="min-w-0">
          <strong className="block text-[0.92rem] leading-[1.55] md:text-base md:leading-[1.55]">{title}</strong>
          <span className="block text-[0.8rem] leading-normal text-body md:text-sm">{text}</span>
        </span>
      </Link>
      {children}
    </li>
  );
}
