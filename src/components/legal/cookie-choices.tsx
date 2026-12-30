"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { cookiePurposes, readCookieChoices, saveCookieChoices } from "@/lib/cookie-choices";
import { ChoiceBar, choiceClass } from "./choice-bar";

/** Switch for every kind of cookie, with a summary above. The choices are kept in the browser. */
export function CookieChoices() {
  const [chosen, setChosen] = useState<string[]>([]);
  const [status, setStatus] = useState("");
  const form = useRef<HTMLFormElement>(null);

  // The saved choices are only known in the browser.
  useEffect(() => setChosen(readCookieChoices()), []);

  const isOn = ({ id, required }: (typeof cookiePurposes)[number]) => Boolean(required) || chosen.includes(id);

  const save = (ids: string[]) => {
    setChosen(ids);
    setStatus(
      saveCookieChoices(ids)
        ? "Your choices are saved in this browser."
        : "Your browser does not allow saving. The choices apply until you leave this page.",
    );
  };

  return (
    <>
      <ChoiceBar
        eyebrow={`${chosen.length} optional ${chosen.length === 1 ? "category" : "categories"} on`}
        title="Review your choices"
      >
        {cookiePurposes.map((purpose) => (
          <button
            key={purpose.id}
            type="button"
            disabled={purpose.required}
            onClick={() => {
              const field = form.current?.elements.namedItem(purpose.id);
              if (!(field instanceof HTMLElement)) return;
              field.focus({ preventScroll: true });
              field.scrollIntoView({ behavior: "smooth", block: "center" });
            }}
            className={cn(choiceClass(isOn(purpose)), "disabled:opacity-50")}
          >
            {purpose.name} · {isOn(purpose) ? "On" : "Off"}
          </button>
        ))}
      </ChoiceBar>

      <section className="section-y">
        <div className="wrap">
          <form
            ref={form}
            onSubmit={(event) => {
              event.preventDefault();
              save(chosen);
            }}
            className="max-w-[850px]"
          >
            {cookiePurposes.map((purpose) => (
              <label
                key={purpose.id}
                className="flex items-center justify-between gap-6 border-t border-[#cedde2] py-6 leading-normal"
              >
                <span>
                  <strong className="mb-1.5 block text-[21px] leading-normal tracking-[-0.012em]">
                    {purpose.name}
                  </strong>
                  {purpose.text}
                </span>
                <input
                  type="checkbox"
                  role="switch"
                  name={purpose.id}
                  aria-label={purpose.name}
                  disabled={purpose.required}
                  checked={isOn(purpose)}
                  onChange={(event) => {
                    setChosen(
                      event.target.checked ? [...chosen, purpose.id] : chosen.filter((id) => id !== purpose.id),
                    );
                    setStatus("Save to apply these changes.");
                  }}
                  className={cn(
                    "relative h-7 w-[50px] shrink-0 cursor-pointer appearance-none rounded-full bg-[#788998] transition-colors duration-300 checked:bg-[#07523c]",
                    "before:absolute before:left-1 before:top-1 before:size-5 before:rounded-full before:bg-white before:transition-transform before:duration-300 checked:before:translate-x-[22px]",
                    "disabled:cursor-default disabled:opacity-50",
                  )}
                />
              </label>
            ))}
            <div className="mt-3.5 flex flex-wrap gap-2.5">
              <Button type="submit">Save choices</Button>
              <Button variant="outline" onClick={() => save([])}>
                Reject optional
              </Button>
              <Button
                variant="outline"
                onClick={() => save(cookiePurposes.filter(({ required }) => !required).map(({ id }) => id))}
              >
                Accept all
              </Button>
            </div>
            <p role="status" className="mt-3 min-h-[23px] text-sm leading-[1.61] text-[#526576]">
              {status}
            </p>
          </form>
        </div>
      </section>
    </>
  );
}
