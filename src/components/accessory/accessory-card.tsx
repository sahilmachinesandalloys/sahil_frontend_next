import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import type { AccessoryListing } from "@/lib/accessories";

/** Accessory with its photo on top, or beside the text in a list. */
export function AccessoryCard({ accessory, list }: { accessory: AccessoryListing; list?: boolean }) {
  const { name, group, href, photo } = accessory;

  return (
    <Link
      href={href}
      className={cn(
        "group flex h-full overflow-hidden rounded-card border border-[#cedde2] bg-white text-[#1c2022] transition duration-300 hover:border-brand hover:shadow-card",
        list ? "min-h-[119px] md:min-h-[151px]" : "flex-col",
      )}
    >
      <span
        className={cn(
          "block shrink-0 border-[#e2e6e7] bg-[#f5f6f5] p-[7px]",
          list ? "w-[27%] border-r md:w-[18%]" : "h-[119px] border-b md:h-44",
        )}
      >
        {photo ? (
          <Image
            src={photo}
            alt={name}
            width={460}
            height={368}
            className={cn(
              "w-full object-contain transition-transform duration-500 group-hover:scale-105",
              list ? "h-[103px] md:h-[135px]" : "h-full",
            )}
          />
        ) : (
          <span className="flex h-full flex-col items-center justify-center gap-2 bg-[repeating-linear-gradient(135deg,#f1f4f6_0_1px,#fbfcfd_1px_9px)] text-center text-[13px] leading-tight text-[#5b7385]">
            <Icon name="gear" className={list ? "size-8 md:size-10" : "size-10"} />
            Image pending
          </span>
        )}
      </span>
      <span
        className={cn(
          "flex min-w-0 flex-1 flex-col",
          list ? "justify-center gap-[5px] p-3 md:gap-2.5 md:px-6" : "gap-2.5 p-[15px] md:gap-[11px] md:p-[1.4vw]",
        )}
      >
        <small className="text-[13px] font-semibold leading-[1.45] text-[#626c70]">{group}</small>
        <strong
          className={cn(
            "text-balance leading-[1.19] tracking-[-0.036em]",
            list ? "text-[17px] md:text-[26px]" : "text-xl md:text-[clamp(20px,1.53vw,27px)]",
          )}
        >
          {name}
        </strong>
        <span
          className={cn(
            "text-sm font-bold leading-[1.32] tracking-[-0.015em] text-[#ad370f] group-hover:underline",
            list ? "md:pt-1" : "mt-auto pb-1.5 pt-2",
          )}
        >
          View accessory
        </span>
      </span>
    </Link>
  );
}
