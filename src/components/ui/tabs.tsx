"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { onOpenTab } from "@/lib/tabs";
import { Icon, type IconName } from "./icon";

interface TabsProps {
  label: string;
  items: { id: string; label: string; icon?: IconName; content: ReactNode }[];
}

/** Accessible tabs. Other parts of the page can open one with `openTab(id)`. */
export function Tabs({ label, items }: TabsProps) {
  const [current, setCurrent] = useState(items[0].id);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(
    () =>
      onOpenTab(({ id, focus }) => {
        if (!items.some((item) => item.id === id)) return;
        setCurrent(id);
        listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        if (focus) requestAnimationFrame(() => document.getElementById(focus)?.focus({ preventScroll: true }));
      }),
    [items],
  );

  // Keep the chosen tab visible when the row scrolls sideways.
  useEffect(() => {
    const list = listRef.current;
    const tab = list?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (list && tab)
      list.scrollTo({ left: tab.offsetLeft - list.clientWidth / 2 + tab.clientWidth / 2, behavior: "smooth" });
  }, [current]);

  const onKeyDown = (event: KeyboardEvent) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    const index = items.findIndex((item) => item.id === current);
    const next = items[(index + step + items.length) % items.length];
    setCurrent(next.id);
    document.getElementById(`tab-${next.id}`)?.focus({ preventScroll: true });
  };

  return (
    <div>
      <div
        ref={listRef}
        role="tablist"
        aria-label={label}
        onKeyDown={onKeyDown}
        className="scrollbar-none relative mb-[18px] mt-4 flex scroll-mt-32 gap-[15px] overflow-x-auto border-b border-[#cedde2] md:mb-[26px] md:mt-5 xl:justify-between xl:gap-0"
      >
        {items.map((item) => {
          const active = item.id === current;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`tab-${item.id}`}
              aria-selected={active}
              aria-controls={`panel-${item.id}`}
              tabIndex={active ? 0 : -1}
              onClick={() => setCurrent(item.id)}
              className={cn(
                "relative flex min-h-[46px] shrink-0 items-center gap-2 px-2 text-sm font-bold transition-colors after:absolute after:inset-x-0 after:bottom-0 md:min-h-[50px] md:px-2.5 xl:px-1.5 after:h-1.5 after:origin-left after:bg-[linear-gradient(#ff7440_50%,#de5026_50%)] after:transition-transform after:duration-500 hover:text-brand-dark focus-visible:-outline-offset-2",
                active ? "bg-[#f6f9fa] text-[#882805] after:scale-x-100" : "after:scale-x-0",
              )}
            >
              {item.icon && <Icon name={item.icon} className="size-[21px] text-brand-dark" />}
              {item.label}
            </button>
          );
        })}
      </div>
      {items.map((item) => (
        <div
          key={item.id}
          role="tabpanel"
          id={`panel-${item.id}`}
          aria-labelledby={`tab-${item.id}`}
          hidden={item.id !== current}
          className="pt-[18px] motion-safe:animate-rise"
        >
          {item.content}
        </div>
      ))}
    </div>
  );
}
