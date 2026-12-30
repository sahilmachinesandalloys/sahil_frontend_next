"use client";

import * as m from "motion/react-m";
import Image from "next/image";
import { useRef, type ReactNode } from "react";
import { Icon } from "@/components/ui/icon";
import { appTabs } from "@/data/app-preview";
import { cn } from "@/lib/cn";

interface PhoneProps {
  android: boolean;
  /** Name of the current screen. */
  screen: string;
  title: string;
  /** Tab that is marked at the bottom. */
  tab: string;
  /** Opens the first screen of a tab. */
  onTab: (id: string) => void;
  onSearch: () => void;
  /** Left out on the home screen. */
  onBack?: () => void;
  /** Slides the new screen in from the left. */
  backwards: boolean;
  /** Where the screen was scrolled to before. */
  scrollTop: number;
  onScroll: (top: number) => void;
  children: ReactNode;
}

const EDGE = 34;
const icon = "grid h-11 place-items-center rounded-md hover:bg-[#edf3f7]";

/** Drawing of a phone with a title bar, one screen and five tabs. */
export function Phone({
  android,
  screen,
  title,
  tab,
  onTab,
  onSearch,
  onBack,
  backwards,
  scrollTop,
  onScroll,
  children,
}: PhoneProps) {
  const swipe = useRef<{ x: number; y: number; direction: number } | null>(null);

  return (
    <div
      role="region"
      aria-label={`${android ? "Android" : "iOS"} browser simulation`}
      onKeyDown={(event) => {
        const typing = event.target instanceof HTMLInputElement && event.target.value;
        if (event.key === "Escape" && !typing) onBack?.();
      }}
      className={cn(
        "grid h-[clamp(480px,87dvh,765px)] w-full grid-rows-[auto_auto_minmax(0,1fr)_auto_auto] overflow-hidden border-[#14202b] bg-white leading-[1.4] text-[#142b40] shadow-[0_0_0_2px_#65747e,0_28px_50px_-20px_#1328374a] transition-[border-radius,border-width] duration-300 md:h-[clamp(500px,calc(100dvh-192px),790px)]",
        android ? "rounded-[29px] border-6" : "rounded-[30px] border-5 min-[383px]:rounded-[46px] min-[383px]:border-8",
      )}
    >
      <div
        aria-hidden="true"
        className="relative flex items-center justify-between px-[23px] pb-2 pt-3 text-[13px] text-[#16232b]"
      >
        <b>9:41</b>
        <span
          className={cn(
            "absolute left-1/2 -translate-x-1/2 rounded-full bg-[#10191f]",
            android ? "size-3" : "h-[22px] w-[26%]",
          )}
        />
        <svg viewBox="0 0 48 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-12">
          <path d="M1 12v-1m3 1V9m3 3V7m3 5V4M15 7q5-5 11 0m-9 2q3-3 7 0m-5 2q1-1 3 0M32 4h13v8H32ZM47 7v2M34 7h9m-9 2h9" />
        </svg>
      </div>

      <div
        className={cn(
          "grid grid-cols-[44px_minmax(0,1fr)_44px] items-center border-b border-[#d6dfe5] px-2.5 pb-[9px] pt-[5px]",
          android ? "" : "text-center [&_button]:text-[#b63911]",
        )}
      >
        {onBack ? (
          <button type="button" aria-label="Back in app" onClick={onBack} className={icon}>
            <Icon name={android ? "arrowLeft" : "chevronLeft"} />
          </button>
        ) : (
          <span />
        )}
        {screen === "home" ? (
          <Image
            src="/images/brand/logo.png"
            alt="SURAJ Sahil Machines"
            width={112}
            height={41}
            unoptimized
            className={cn("h-[41px] w-28 object-contain", android ? "-ml-8" : "mx-auto")}
          />
        ) : (
          <strong className={cn("text-[17px]", android && "pl-[5px]")}>{title}</strong>
        )}
        {screen !== "search" && (
          <button type="button" aria-label="Find a machine in the app" onClick={onSearch} className={icon}>
            <Icon name="search" />
          </button>
        )}
      </div>

      <div
        // A new key for each screen restarts the animation and the scroll position.
        key={screen}
        ref={(node) => {
          if (node) node.scrollTop = scrollTop;
        }}
        tabIndex={0}
        aria-label={`${title} screen`}
        onScroll={(event) => onScroll(event.currentTarget.scrollTop)}
        onTouchStart={(event) => {
          swipe.current = null;
          if (event.touches.length !== 1) return;
          const { clientX: x, clientY: y } = event.touches[0];
          const { left, right } = event.currentTarget.getBoundingClientRect();
          const direction = x - left < EDGE ? 1 : android && right - x < EDGE ? -1 : 0;
          if (direction) swipe.current = { x, y, direction };
        }}
        onTouchEnd={(event) => {
          const start = swipe.current;
          swipe.current = null;
          if (!start) return;
          const { clientX, clientY } = event.changedTouches[0];
          if ((clientX - start.x) * start.direction > 64 && Math.abs(clientY - start.y) < 45) onBack?.();
        }}
        className="overflow-y-auto overflow-x-hidden overscroll-contain [scrollbar-color:#a1aeba_transparent] [scrollbar-width:thin] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#2c76a1]"
      >
        <m.div
          initial={{ opacity: 0, x: backwards ? -40 : 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </m.div>
      </div>

      <nav aria-label="App navigation" className="grid grid-cols-5 border-t border-[#d6dfe5] px-[5px] pb-1 pt-1.5">
        {appTabs.map(({ id, label, icon: name }) => (
          <button
            key={id}
            type="button"
            aria-pressed={tab === id}
            onClick={() => onTab(id)}
            className={cn(
              "flex min-h-[53px] flex-col items-center gap-0.5 py-[3px] text-[11.4px] leading-[1.35] hover:text-[#b63911] min-[383px]:text-[12.3px]",
              tab === id ? "font-bold text-[#b63911]" : "text-[#52626e]",
            )}
          >
            <span
              className={cn(
                "grid h-7 w-11 place-items-center rounded-full transition-colors",
                android && tab === id && "bg-[#fbe2d9]",
              )}
            >
              <Icon name={name} />
            </span>
            {label}
          </button>
        ))}
      </nav>
      <div aria-hidden="true" className="pb-2 pt-1.5">
        <span className={cn("mx-auto block rounded-md bg-[#142331]", android ? "h-[3px] w-1/4" : "h-1 w-[34%]")} />
      </div>
    </div>
  );
}
