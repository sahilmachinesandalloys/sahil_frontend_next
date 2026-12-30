"use client";

import { useEffect, useRef, useState } from "react";
import { Collapse } from "@/components/ui/collapse";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { TextLink } from "@/components/ui/text-link";
import { appTabs, appUses, journeys, screenTitles } from "@/data/app-preview";
import { useCatalogue } from "@/hooks/use-catalogue";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";
import type { Catalogue } from "@/types/catalogue";
import { findRecord, parentOf } from "./catalogue-screens";
import { PhoneContext } from "./phone-parts";
import { Phone } from "./phone";
import { PhoneScreen } from "./phone-screen";

interface Place {
  screen: string;
  /** Scroll position to return to. */
  top: number;
}

const systems = [
  { id: "ios", label: "iOS" },
  { id: "android", label: "Android" },
];
const isUse = (screen: string) => /^use\d$/.test(screen) && Number(screen.slice(3)) < appUses.length;
const isMachine = (screen: string) => /^[dcfm]\d/.test(screen);

const rangeTitles: Record<string, string> = { d: "Categories", c: "Families", f: "Models", m: "Machine details" };
const titleOf = (screen: string) =>
  screenTitles[screen] ?? (isMachine(screen) ? rangeTitles[screen[0]] : "Application");

function tabOf(screen: string) {
  if (isMachine(screen) || screen === "search") return "machines";
  return appTabs.some(({ id }) => id === screen) ? screen : "more";
}

const isKnown = (catalogue: Catalogue, screen: string) =>
  screen in screenTitles || isUse(screen) || Boolean(findRecord(catalogue, screen));

/** Phone that shows how the app is planned, with a choice of iOS or Android. */
export function AppPreview() {
  const catalogue = useCatalogue();
  const [android, setAndroid] = useState(false);
  const [place, setPlace] = useState<Place>({ screen: "home", top: 0 });
  const [history, setHistory] = useState<Place[]>([]);
  const [backwards, setBackwards] = useState(false);
  const [saved, setSaved] = useState<string[]>([]);
  const [query, setQuery] = useState("");
  const [help, setHelp] = useState(false);
  const scroll = useRef(0);
  const phone = useRef<HTMLDivElement>(null);
  const { screen } = place;

  // Opens the system and screen named in the address, e.g. ?os=android&screen=care.
  const started = useRef(false);
  useEffect(() => {
    if (!catalogue || started.current) return;
    started.current = true;
    const params = new URLSearchParams(window.location.search);
    const wanted = params.get("screen");
    if (params.get("os") === "android") setAndroid(true);
    if (wanted && isKnown(catalogue, wanted)) setPlace({ screen: wanted, top: 0 });
  }, [catalogue]);

  const show = (next: Place, back: boolean) => {
    setBackwards(back);
    scroll.current = next.top;
    setPlace(next);
  };

  const open = (next: string) => {
    if (next === screen) return;
    setHistory([...history, { screen, top: scroll.current }]);
    if (next === "search") setQuery("");
    show({ screen: next, top: 0 }, false);
  };

  const back = () => {
    show(history.at(-1) ?? { screen: parentOf(catalogue, screen), top: 0 }, true);
    setHistory(history.slice(0, -1));
  };

  const openTab = (id: string) => {
    setHistory([]);
    show({ screen: id, top: 0 }, false);
  };

  const context = {
    open,
    saved,
    toggleSaved: (id: string) => setSaved(saved.includes(id) ? saved.filter((other) => other !== id) : [...saved, id]),
    query,
    setQuery,
  };

  return (
    <section className="bg-[linear-gradient(117deg,#f6f8fa_0_52%,#e7edf1_100%)] text-[#142b40]">
      <div className="wrap pb-8 pt-[26px] md:pb-[70px] md:pt-[clamp(24px,3vw,45px)]">
        <div className="mx-auto grid max-w-[405px] items-end md:max-w-[1100px] md:grid-cols-[minmax(0,1fr)_minmax(340px,400px)] md:grid-rows-[auto_1fr] md:gap-x-[clamp(32px,7vw,123.5px)]">
          <div className="md:pt-[15px]">
            <Eyebrow className="text-[13px] motion-safe:animate-rise">Mobile experience</Eyebrow>
            <h1 className="mt-2 overflow-hidden pb-1 text-[31px] font-bold leading-[1.1] tracking-[-0.045em] md:mt-3.5 md:text-5xl md:leading-[1.1]">
              <span className="block origin-bottom-left motion-safe:animate-line-up">App navigation</span>
            </h1>
            <p className="mb-3.5 mt-[5px] max-w-[474px] text-pretty leading-[1.55] text-[#555958] md:mb-[19px] md:mt-2.5">
              Try the iOS and Android journeys in this browser simulation. This shows proposed navigation. The installed
              apps are unchanged.
            </p>
            <div
              role="group"
              aria-label="Choose mobile platform"
              className="flex rounded-md border border-[#9fafbd] bg-white p-[3px] md:w-fit"
            >
              {systems.map(({ id, label }) => {
                const active = (id === "android") === android;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setAndroid(id === "android")}
                    className={cn(
                      "min-h-11 min-w-[100px] rounded px-[23px] font-bold transition-colors max-md:flex-1",
                      active ? "bg-[#142b40] text-white" : "hover:bg-[#edf3f7]",
                    )}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
            <TextLink href={routes.appSupport} className="mb-3.5 mt-3.5 md:mb-[19px]">
              Current app listings
            </TextLink>
          </div>

          <div ref={phone} className="scroll-mt-28 md:col-start-2 md:row-span-2 md:row-start-1 md:self-start">
            <PhoneContext value={context}>
              <Phone
                android={android}
                screen={screen}
                title={titleOf(screen)}
                tab={tabOf(screen)}
                onTab={openTab}
                onSearch={() => open("search")}
                onBack={screen === "home" ? undefined : back}
                backwards={backwards}
                scrollTop={place.top}
                onScroll={(top) => (scroll.current = top)}
              >
                <PhoneScreen screen={screen} catalogue={catalogue} />
              </Phone>
            </PhoneContext>
          </div>

          <div className="pt-8 md:self-start">
            <h2 className="mb-[13px] text-[21.4px] font-bold leading-[1.18] tracking-[-0.038em]">Try these journeys</h2>
            {journeys.map((journey) => (
              <button
                key={journey.title}
                type="button"
                onClick={() => {
                  open(journey.screen);
                  phone.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
                }}
                className="group block w-full border-t border-[#d6dfe5] py-[15px] text-left"
              >
                <b className="leading-[1.34] text-[#b63911] group-hover:text-[#142b40] group-hover:underline">
                  {journey.title}
                </b>
                <span className="mt-1 block text-[15px] leading-[1.45] text-[#536372]">{journey.text}</span>
              </button>
            ))}
            <p className="mb-3.5 border-t border-[#d6dfe5] pt-[17px] text-[15px] leading-[1.55] text-[#555958] md:max-w-[446px]">
              <b className="block text-[#142b40]">{android ? "Android" : "iOS"} navigation</b>
              {android
                ? "Use the top back button or swipe inward from either edge."
                : "Use Back or swipe right from the left edge inside the phone."}{" "}
              The bottom tabs stay clear of the gesture area.
            </p>
            <button
              type="button"
              aria-expanded={help}
              aria-controls="app-handoff"
              onClick={() => setHelp(!help)}
              className="flex min-h-[41px] items-center gap-2 text-[15px] font-bold text-[#b63911] hover:underline"
            >
              Website and app handoff
              <Icon name="chevronDown" className={cn("size-4 transition-transform", help && "rotate-180")} />
            </button>
            <Collapse open={help} id="app-handoff">
              <p className="pb-3.5 pt-2 text-[15px] leading-[1.55] text-[#555958] md:max-w-[446px]">
                Links open the matching website page in this tab. Use browser Back to return. For release, test iOS
                Universal Links and Android App Links with the same model ID, language and website fallback on both
                platforms.
              </p>
            </Collapse>
          </div>
        </div>
      </div>
    </section>
  );
}
