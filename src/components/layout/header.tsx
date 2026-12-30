"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { navSections } from "@/data/navigation";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";
import { AssistantButton } from "./assistant-button";
import { Logo } from "./logo";
import { MegaMenu } from "./mega-menu";

// Loaded the first time they are opened, so they do not slow the first page view.
const ProductsMenu = dynamic(() => import("./products-menu").then((m) => m.ProductsMenu));
const MobileMenu = dynamic(() => import("./mobile-menu").then((m) => m.MobileMenu));
const SearchDialog = dynamic(() => import("./search-dialog").then((m) => m.SearchDialog));

const PRODUCTS = "Products";
const MOBILE = "Mobile";
const titles = [PRODUCTS, ...navSections.map((section) => section.title)];

/** First part of the address of each menu, used to mark the current one. */
const areas = new Map([
  [PRODUCTS, "products"],
  ...navSections.map((section) => [section.title, section.href.split("/")[1]] as const),
]);

/** Pages outside the folder of their menu. */
const elsewhere: Record<string, string> = { "make-in-india": "company", "global-markets": "resources" };

export function Header() {
  const pathname = usePathname();
  const folder = pathname.split("/")[1];
  const area = elsewhere[folder] ?? folder;
  const [open, setOpen] = useState<string | null>(null);
  const [searching, setSearching] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const section = navSections.find((item) => item.title === open);

  const close = () => {
    clearTimeout(timer.current);
    setOpen(null);
  };

  /** Opens on hover after a short pause; touch and keyboard use the click handler. */
  const hover = (event: React.PointerEvent, title: string | null) => {
    if (event.pointerType !== "mouse" || open === MOBILE) return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(title), title ? 120 : 250);
  };

  // Close the menu whenever the page changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(null);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(null);
      headerRef.current?.querySelector<HTMLElement>(`[data-menu="${open}"]`)?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <>
      <header
        ref={headerRef}
        onPointerLeave={(event) => hover(event, null)}
        className="sticky top-0 z-50 border-b border-line bg-white"
      >
        <div className="wrap flex h-16 items-center justify-between gap-3 max-[23rem]:gap-1 max-[23rem]:px-3 lg:h-[73px] xl:h-[clamp(75px,5.75vw,93px)] xl:gap-0">
          <Logo className="w-[6.3rem] max-[23rem]:w-[4.9rem] sm:w-[7.4rem] xl:-ml-2.5 xl:mr-3.5 xl:w-[clamp(10.6rem,13.1vw,11.1rem)]" />

          <nav aria-label="Main" className="hidden h-full lg:flex">
            {titles.map((title) => (
              <button
                key={title}
                type="button"
                data-menu={title}
                aria-expanded={open === title}
                aria-controls="site-menu"
                onPointerEnter={(event) => hover(event, title)}
                onClick={() => {
                  clearTimeout(timer.current);
                  setOpen(title);
                }}
                className={cn(
                  "relative flex items-center gap-1 px-1.5 text-sm font-bold tracking-[-0.01em] text-navy-rail xl:px-[min(0.82vw,17px)] xl:text-[clamp(14px,1.03vw,17px)]",
                  open === title && "bg-[#faf4ef] text-brand-dark",
                  areas.get(title) === area &&
                    "after:absolute after:inset-x-1.5 after:bottom-0 after:h-[3px] after:bg-brand xl:after:inset-x-0",
                )}
              >
                {title}
                <Icon
                  name="chevronDown"
                  className={cn("size-3 transition-transform", open === title && "rotate-180")}
                />
              </button>
            ))}
          </nav>

          {/* The orange button is wider than the original one. The negative margin keeps the menu in its place. */}
          <div className="flex shrink-0 items-center gap-0.5 sm:gap-2 wide:-ml-[clamp(0px,(100vw-1457px)*0.4,59px)] wide:gap-[5px]">
            <AssistantButton
              ariaLabel="Product assistant"
              onOpen={close}
              className="grid size-9 place-items-center hover:text-brand max-[23rem]:w-8 sm:size-10"
            >
              <Icon name="chat" />
            </AssistantButton>
            <button
              type="button"
              aria-label="Search website"
              onClick={() => {
                close();
                setSearching(true);
              }}
              className="flex size-9 items-center justify-center gap-2 max-[23rem]:w-8 rounded-[3px] text-sm font-bold hover:text-brand sm:size-10 wide:h-[43px] wide:w-auto wide:bg-[#edf2f4] wide:px-[13px]"
            >
              <Icon name="search" />
              <span className="hidden wide:inline">Search</span>
            </button>
            <Button href={routes.quote} compact className="whitespace-nowrap! wide:ml-[5px]">
              <span className="wide:hidden">Get Quote</span>
              <span className="hidden wide:inline">Request Quotation</span>
              <Icon name="arrowUpRight" className="hidden size-3.5 wide:block" />
            </Button>
            <button
              type="button"
              data-menu={MOBILE}
              aria-label="Menu"
              aria-expanded={open === MOBILE}
              aria-controls="site-menu"
              onClick={() => setOpen(open === MOBILE ? null : MOBILE)}
              className="grid size-9 place-items-center max-[23rem]:w-8 lg:hidden"
            >
              <Icon name="menu" className={cn(open === MOBILE && "text-brand")} />
            </button>
          </div>
        </div>

        <ScrollProgress />

        <div
          id="site-menu"
          hidden={!open}
          onPointerEnter={(event) => hover(event, open)}
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-8rem)] overflow-y-auto overscroll-contain border-t border-line bg-white shadow-menu"
        >
          {open === PRODUCTS && <ProductsMenu onClose={close} />}
          {section && <MegaMenu key={section.title} section={section} onClose={close} />}
          {open === MOBILE && <MobileMenu onClose={close} />}
        </div>
      </header>

      {open && <div aria-hidden="true" onClick={close} className="fixed inset-0 z-40 bg-navy-deep/45" />}
      {searching && <SearchDialog onClose={() => setSearching(false)} />}
    </>
  );
}
