import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";

/** Front page of a technical paper, as a link. */
export function PaperCover({ title, image, href }: { title: string; image: string; href: string }) {
  return (
    <div className="flex items-center justify-center py-3.5 md:py-5">
      <Link
        href={href}
        className="group flex h-[166px] w-[125px] flex-col gap-2 rounded-r-card bg-[linear-gradient(90deg,#bbced5,#fff_6%)] px-2 py-3 text-ink shadow-[0_12px_22px_rgb(0_21_36/0.19)] transition duration-300 hover:-translate-y-1 hover:-rotate-1 md:h-[clamp(230px,19.5vw,344px)] md:w-[clamp(180px,15vw,265px)] md:p-[18px]"
      >
        <span className="text-[9px] font-bold uppercase leading-[1.45] tracking-[0.12em] text-[#cf390a] md:text-[10px]">
          Technical paper
        </span>
        <strong className="text-[13px] leading-[1.08] tracking-[-0.04em] md:text-[clamp(19px,1.65vw,29px)]">
          {title}
        </strong>
        <span className="relative min-h-0 flex-1">
          <Image src={image} alt="" fill preload sizes="230px" className="object-contain" />
        </span>
        <Icon name="arrowRight" className="self-end text-[#cf390a] transition-transform group-hover:translate-x-1" />
      </Link>
    </div>
  );
}
