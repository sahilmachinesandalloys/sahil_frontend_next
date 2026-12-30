"use client";

import Image from "next/image";
import Link from "next/link";
import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import type { HeroSlide, ShopFloorPhoto } from "@/data/home";
import { cn } from "@/lib/cn";
import { HeroImage } from "./hero-image";
import { PhotoViewer } from "./photo-viewer";
import { WatchFilmButton } from "./watch-film-button";

/** Time each slide stays before the next one. */
const SLIDE_TIME = 6000;

const pad = (n: number) => String(n).padStart(2, "0");

interface HeroSliderProps {
  slides: HeroSlide[];
  photos: ShopFloorPhoto[];
  /** Page of the machine shown in the film. */
  filmModelHref: string;
}

export function HeroSlider({ slides, photos, filmModelHref }: HeroSliderProps) {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);
  const [photo, setPhoto] = useState<number | null>(null);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.6 });
  const slide = slides[current];
  const show = (index: number, towards: number) => {
    if (index === current) return;
    setDirection(towards);
    setCurrent(index);
  };
  const move = (step: number) => show((current + step + slides.length) % slides.length, step);

  // Slides change by themselves, but wait while someone is pointing at, using or not seeing the banner.
  const running = playing && !held && inView && photo === null;
  useEffect(() => {
    if (!running || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      if (document.hidden) return;
      setDirection(1);
      setCurrent((index) => (index + 1) % slides.length);
    }, SLIDE_TIME);
    return () => clearInterval(timer);
    // `current` restarts the timer after a manual change.
  }, [running, current, slides.length]);

  const heading = slide.title.map((line, i) => (
    <span key={line} className="-mb-[0.16em] block overflow-hidden pb-[0.16em]">
      <span style={{ animationDelay: `${i * 110}ms` }} className="block origin-bottom-left motion-safe:animate-line-up">
        {line}
        {i === slide.title.length - 1 && <span className="text-[#ff6530]">.</span>}
      </span>
    </span>
  ));

  return (
    <section
      ref={sectionRef}
      onPointerEnter={(event) => event.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={(event) => event.target.matches(":focus-visible") && setHeld(true)}
      onBlur={() => setHeld(false)}
      aria-roledescription="carousel"
      aria-label="Machine highlights"
      className="relative isolate overflow-hidden bg-navy-hero text-white"
    >
      {/* Photo: above the text on phones, behind it from md up. */}
      <div className="relative h-[56vw] max-h-[360px] md:absolute md:inset-y-0 md:right-0 md:bottom-[78px] md:h-auto overflow-hidden md:max-h-none md:w-[66%]">
        <HeroImage slide={slide} direction={direction} />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-navy-hero to-transparent to-30% md:hidden"
        />
        {slide.photo && (
          <button
            type="button"
            onClick={() => setPhoto(slide.photo!.index)}
            aria-label={`See factory photos, starting with ${slide.photo.label}`}
            className="absolute bottom-3 right-[5%] z-20 flex items-center gap-2.5 rounded-[3px] border border-white/40 bg-[#101a1e]/75 px-3 py-1.5 text-[0.8rem] font-bold tracking-wide hover:bg-white hover:text-ink md:bottom-5 md:right-[7.5%] md:px-3.5 md:py-2.5"
          >
            <Icon name="zoom" className="size-[1.1rem]" />
            {slide.photo.label}
          </button>
        )}
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(90deg,#062840_0%,#07273ef7_27%,#09283ecd_41%,#0733550a_76%)] md:block"
      />

      <div className="wrap relative flex flex-col justify-center pb-6 pt-1.5 md:pointer-events-none md:min-h-[clamp(28rem,35.6vw,41rem)] md:py-14 md:*:pointer-events-auto">
        <div className="md:max-w-[55%]" aria-live={running ? "off" : "polite"}>
          {/* The key restarts the text animation on every slide. */}
          <div key={slide.label} className="max-md:min-h-[17.7rem]">
            <p className="flex items-center gap-2.5 text-[0.65rem] motion-safe:animate-rise font-bold uppercase tracking-[0.14em] text-brand-soft md:text-xs">
              <span
                aria-hidden="true"
                className="h-[3px] w-9 origin-left -skew-x-[24deg] bg-brand-bright motion-safe:animate-draw"
              />
              {slide.eyebrow}
            </p>
            <h1 className="mt-2.5 text-display font-bold max-md:text-[clamp(2rem,8.72vw,3.6rem)]! md:mt-4 md:text-[clamp(2.55rem,4.9vw,5.8rem)]">
              {slide.titleHref ? <Link href={slide.titleHref}>{heading}</Link> : heading}
            </h1>
            <p className="mt-3 max-w-[44ch] motion-safe:animate-rise [animation-delay:260ms] text-pretty leading-normal text-[#eef4f8] md:mt-5 md:text-[clamp(1rem,1.27vw,1.4rem)]">
              {slide.text}
            </p>
            <div className="mt-4 grid grid-cols-2 items-center gap-x-[9px] gap-y-[5px] sm:flex sm:flex-wrap sm:gap-x-3 md:mt-5 motion-safe:animate-rise [animation-delay:360ms]">
              <Button href={slide.cta.href} className="max-sm:px-1! max-sm:text-[13px]!">
                {slide.cta.label}
              </Button>
              <WatchFilmButton
                modelHref={filmModelHref}
                className="max-[23rem]:gap-1.5! max-[23rem]:text-[13px]! max-sm:px-1! max-sm:text-sm!"
              />
              {slide.extra && (
                <Link
                  href={slide.extra.href}
                  className="max-sm:col-span-2 whitespace-nowrap py-2.5 text-sm font-bold hover:underline md:ml-1.5"
                >
                  {slide.extra.label}
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="relative bg-navy-rail">
        <div className="wrap">
          <div className="flex items-stretch justify-between border-t border-white/30">
            <div
              role="group"
              aria-label="Choose a highlight"
              className="flex flex-1 justify-around md:flex-none md:gap-5 xl:gap-8"
            >
              {slides.map((item, i) => (
                <button
                  key={item.label}
                  type="button"
                  aria-label={`Show ${item.label}`}
                  aria-pressed={i === current}
                  onClick={() => show(i, i > current ? 1 : -1)}
                  className={cn(
                    "relative flex min-h-[54px] items-center gap-3.5 pr-2 text-xs font-bold hover:text-brand-soft md:min-h-[77px] md:text-sm",
                    "transition-colors duration-500 md:after:absolute md:after:inset-x-0 md:after:bottom-0 md:after:h-[3px] md:after:origin-left md:after:bg-brand-bright md:after:transition-transform md:after:duration-700",
                    i === current ? "text-brand-soft md:after:scale-x-100" : "text-[#d5d6d3] md:after:scale-x-0",
                  )}
                >
                  <span className="hidden font-mono text-[0.82rem] md:inline">{pad(i + 1)}</span>
                  <Image
                    src={item.thumb}
                    alt=""
                    width={68}
                    height={45}
                    className="hidden h-[45px] w-[68px] rounded-sm object-cover xl:block"
                  />
                  <span className="hidden md:inline">{item.label}</span>
                  <span className="md:hidden">{item.shortLabel}</span>
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <span className="mr-4 hidden whitespace-nowrap font-mono text-sm tracking-wide lg:inline">
                {pad(current + 1)} / {pad(slides.length)}
              </span>
              {(
                [
                  ["Previous slide", "chevronLeft", -1],
                  ["Next slide", "chevronRight", 1],
                ] as const
              ).map(([label, icon, step]) => (
                <button
                  key={label}
                  type="button"
                  aria-label={label}
                  onClick={() => move(step)}
                  className="hidden h-10 w-11 place-items-center rounded-full border border-white/40 hover:bg-white hover:text-ink md:grid"
                >
                  <Icon name={icon} />
                </button>
              ))}
              <button
                type="button"
                aria-label={playing ? "Pause slides" : "Play slides"}
                onClick={() => setPlaying(!playing)}
                className="grid size-9 place-items-center rounded-full border border-white/40 hover:bg-white hover:text-ink md:h-10 md:w-11"
              >
                <Icon name={playing ? "pause" : "play"} className="size-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {photo !== null && <PhotoViewer photos={photos} start={photo} onClose={() => setPhoto(null)} />}
    </section>
  );
}
