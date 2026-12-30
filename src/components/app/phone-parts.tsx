"use client";

import Image from "next/image";
import Link from "next/link";
import { createContext, useContext, type ReactNode } from "react";
import { Icon, type IconName } from "@/components/ui/icon";

interface PhoneValue {
  /** Opens a screen inside the phone. */
  open: (screen: string) => void;
  /** Ids of the saved models. */
  saved: string[];
  toggleSaved: (id: string) => void;
  query: string;
  setQuery: (text: string) => void;
}

/** Shared by every screen of the phone. */
export const PhoneContext = createContext<PhoneValue | null>(null);

export function usePhone() {
  const value = useContext(PhoneContext);
  if (!value) throw new Error("usePhone must be used inside PhoneContext");
  return value;
}

const line =
  "flex min-h-[52px] w-full items-center gap-3 border-b border-[#d6dfe5] px-px py-3.5 text-left text-[15.5px] leading-[1.35] transition-colors hover:bg-[#edf3f7]";

export const Block = ({ children }: { children: ReactNode }) => (
  <div className="px-3 py-3.5 min-[383px]:px-[18px] min-[383px]:py-5">{children}</div>
);

export const ScreenTitle = ({ children }: { children: ReactNode }) => (
  <h2 className="mb-3.5 text-balance text-[24.3px] font-bold leading-[1.18] tracking-[-0.038em]">{children}</h2>
);

export const ScreenText = ({ children }: { children: ReactNode }) => (
  <p className="mb-[17px] mt-2 leading-[1.46] text-[#555958]">{children}</p>
);

/** Row with a photo that opens another screen of the phone. */
export function ScreenRow({ to, title, text, image }: { to: string; title: string; text?: string; image?: string }) {
  const { open } = usePhone();
  return (
    <button type="button" onClick={() => open(to)} className={line}>
      {image && (
        <Image src={image} alt="" width={168} height={114} className="h-[57px] w-[24%] shrink-0 object-contain" />
      )}
      <span className="min-w-0">
        <b className="block">{title}</b>
        {text && <span className="mt-[3px] block text-sm leading-[1.4] text-[#555958]">{text}</span>}
      </span>
    </button>
  );
}

/** Row that opens another screen, with an icon in place of a photo. */
export function ScreenLink({ to, icon, children }: { to: string; icon: IconName; children: string }) {
  const { open } = usePhone();
  return (
    <button type="button" onClick={() => open(to)} className={line}>
      <Icon name={icon} className="text-[#b63911]" />
      {children}
    </button>
  );
}

/** Row that leaves the phone and opens a page of the website. */
export const WebLink = ({ href, icon = "globe", children }: { href: string; icon?: IconName; children: string }) => (
  <Link href={href} className={line}>
    <Icon name={icon} className="text-[#b63911]" />
    {children}
  </Link>
);

interface FeatureProps {
  image: string;
  label: string;
  title: string;
  children?: ReactNode;
}

/** Photo with a title at the top of a screen. */
export function Feature({ image, label, title, children }: FeatureProps) {
  return (
    <div className="relative isolate flex min-h-[167px] items-end overflow-hidden bg-[#142b40] px-5 py-6 text-white">
      <Image src={image} alt="" fill sizes="400px" className="-z-20 object-cover object-[60%_48%]" />
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(85deg,#081c2ceb,#081c2c40),linear-gradient(transparent,#081c2c60)]"
      />
      <div>
        <p className="text-[12.3px] font-bold leading-[1.4] tracking-[0.07em]">{label}</p>
        <h2 className="mt-2 text-[27.5px] font-bold leading-[1.18] tracking-[-0.038em]">{title}</h2>
        {children}
      </div>
    </div>
  );
}
