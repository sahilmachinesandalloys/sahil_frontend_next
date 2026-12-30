"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import Link from "next/link";
import { useRef, useState } from "react";
import { DirectLinks } from "@/components/sections/direct-links";
import { Collapse } from "@/components/ui/collapse";
import { Icon } from "@/components/ui/icon";
import { Select } from "@/components/ui/select";
import { cn } from "@/lib/cn";
import type { MarketCard } from "@/lib/markets";
import { matches } from "@/lib/search";
import type { NavLink } from "@/types/navigation";
import { PictureCard } from "./market-cards";

const PAGE = 9;
const orders = ["Featured", "A – Z", "Z – A"];

const label = "block text-sm font-bold leading-[1.55]";
const select = "mt-3.5 font-normal [&_select]:min-h-[51px] [&_select]:border-[#98a1a4] [&_select]:text-base";

interface MarketExplorerProps {
  cards: MarketCard[];
  /** Quick links above the cards. */
  links: NavLink[];
  /** Text inside the search field. */
  placeholder: string;
  /** Name of the first select, e.g. "Region". */
  groupLabel: string;
  /** Choices in that select, in this order. */
  groups: string[];
  /** Name of the cards, e.g. "countries". */
  unit: string;
}

function CountryCard({ title, href, group, flag }: MarketCard) {
  return (
    <Link
      href={href}
      className="group flex min-h-28 items-center gap-[17px] rounded-card border border-[#d8dad9] bg-white p-4 transition duration-300 hover:-translate-y-0.5 hover:border-brand hover:shadow-card md:p-6"
    >
      <span aria-hidden="true" className="w-10 text-[32px] leading-[1.55]">
        {flag}
      </span>
      <span>
        <span className="block text-[13.4px] leading-normal text-[#535a5e]">{group}</span>
        <strong className="mt-[5px] block text-lg leading-[1.55] tracking-[-0.025em] group-hover:text-brand-dark md:text-[21.6px] md:leading-[1.55]">
          {title}
        </strong>
      </span>
      <Icon name="chevronRight" className="ml-auto text-brand transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

/** Search, filter and order for countries, machine families or industries. */
export function MarketExplorer({ cards, links, placeholder, groupLabel, groups, unit }: MarketExplorerProps) {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("");
  const [order, setOrder] = useState(orders[0]);
  const [page, setPage] = useState(0);
  const list = useRef<HTMLParagraphElement>(null);

  const typed = query.trim();
  const found = cards.filter(
    (card) =>
      (!group || card.group === group) &&
      (!typed || matches([card.title, card.group, card.text, card.keywords].filter(Boolean).join(" "), typed)),
  );
  if (order !== orders[0]) {
    found.sort((a, b) => a.title.localeCompare(b.title, "en") * (order === orders[1] ? 1 : -1));
  }
  const pages = Math.ceil(found.length / PAGE);
  const first = page * PAGE;

  /** Every change starts again on the first page. */
  const change = (update: () => void) => {
    update();
    setPage(0);
  };

  return (
    <>
      <div className="grid items-end gap-4 rounded-card border border-[#d8dad9] bg-white p-4 shadow-[0_4px_15px_rgb(28_32_34/0.02)] md:grid-cols-2 md:p-6 lg:grid-cols-[2fr_1.4fr_1fr_auto]">
        <label className={label}>
          Search
          <input
            type="search"
            autoComplete="off"
            placeholder={placeholder}
            value={query}
            onChange={(event) => change(() => setQuery(event.target.value))}
            className="mt-3.5 block h-[51px] w-full rounded-[3px] border border-[#98a1a4] bg-white px-3 text-base font-normal placeholder:text-body"
          />
        </label>
        <label className={label}>
          {groupLabel}
          <Select className={select} value={group} onChange={(event) => change(() => setGroup(event.target.value))}>
            <option value="">All</option>
            {groups.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </Select>
        </label>
        <label className={label}>
          Order
          <Select className={select} value={order} onChange={(event) => change(() => setOrder(event.target.value))}>
            {orders.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </Select>
        </label>
        <button
          type="button"
          onClick={() =>
            change(() => {
              setQuery("");
              setGroup("");
              setOrder(orders[0]);
            })
          }
          className="min-h-[43px] rounded-sm border border-[#8e9da7] px-3.5 text-left text-[14.4px] font-bold tracking-[-0.012em] transition-colors hover:border-ink hover:bg-mist md:px-[21px] md:text-[15px]"
        >
          Reset
        </button>
      </div>

      {/* The quick links step aside while someone is searching. */}
      <Collapse open={!typed}>
        <div className="pt-[15px]">
          <DirectLinks links={links} />
        </div>
      </Collapse>

      <p
        ref={list}
        role="status"
        className="mb-5 mt-8 scroll-mt-28 text-[15px] leading-[1.61] text-[#465966] md:scroll-mt-32"
      >
        {found.length
          ? `${first + 1}–${Math.min(first + PAGE, found.length)} of ${found.length} ${unit}`
          : "No matching results. Try a broader search or reset the filters."}
      </p>

      <ul className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {found.slice(first, first + PAGE).map((card, i) => (
            <m.li
              key={card.href}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: "easeOut", delay: i * 0.04 }}
            >
              {card.image ? <PictureCard {...card} image={card.image} label={card.group} /> : <CountryCard {...card} />}
            </m.li>
          ))}
        </AnimatePresence>
      </ul>

      {pages > 1 && (
        <nav aria-label="Pages" className="mt-[30px] flex justify-center gap-2">
          {Array.from({ length: pages }, (_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Page ${i + 1}`}
              aria-current={i === page ? "page" : undefined}
              onClick={() => {
                setPage(i);
                list.current?.scrollIntoView({ behavior: "smooth" });
              }}
              className={cn(
                "size-[46px] rounded-[3px] border font-bold transition-colors",
                i === page ? "border-charcoal bg-charcoal text-white" : "border-[#b6bfc4] bg-white hover:border-ink",
              )}
            >
              {i + 1}
            </button>
          ))}
        </nav>
      )}
    </>
  );
}
