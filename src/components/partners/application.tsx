"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Select } from "@/components/ui/select";
import { cn } from "@/lib/cn";
import { saveEnquiryNote } from "@/lib/enquiry-note";

interface ApplicationValue {
  categories: string[];
  category: string;
  setCategory: (name: string) => void;
}

const ApplicationContext = createContext<ApplicationValue | null>(null);

function useApplication() {
  const value = useContext(ApplicationContext);
  if (!value) throw new Error("useApplication must be used inside ApplicationProvider");
  return value;
}

/** Shares the chosen category between the cards at the top and the form at the end of the page. */
export function ApplicationProvider({ categories, children }: { categories: string[]; children: ReactNode }) {
  const [category, setCategory] = useState(categories[0]);
  return <ApplicationContext value={{ categories, category, setCategory }}>{children}</ApplicationContext>;
}

const FIELD = "application-category";

/** One card for each category. A click fills in the form and moves to it. */
export function CategoryCards() {
  const { categories, category, setCategory } = useApplication();
  const [chosen, setChosen] = useState(false);

  const choose = (name: string) => {
    setCategory(name);
    setChosen(true);
    const field = document.getElementById(FIELD);
    field?.focus({ preventScroll: true });
    field?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <RevealGroup className="mt-4 grid gap-3 border-t-[3px] border-[#cf390a] pt-3 sm:grid-cols-2 lg:grid-cols-3">
      {categories.map((name) => {
        const active = chosen && name === category;
        return (
          <RevealItem key={name} from="tilt">
            <button
              type="button"
              aria-pressed={active}
              onClick={() => choose(name)}
              className={cn(
                "group flex h-full min-h-[74px] w-full items-center justify-between gap-4 rounded-card border p-[18px] text-left font-bold leading-[1.35] transition duration-300 hover:border-brand hover:shadow-card md:min-h-[84px] md:p-6",
                active ? "border-brand bg-[#fff5ef]" : "border-[#d7dcdb] bg-white",
              )}
            >
              {name}
              <Icon
                name={active ? "check" : "chevronRight"}
                className="size-[18px] text-brand transition-transform group-hover:translate-x-1"
              />
            </button>
          </RevealItem>
        );
      })}
    </RevealGroup>
  );
}

interface ApplicationFormProps {
  /** Page that the application belongs to. */
  subject: string;
  action: string;
  divisions: string[];
  enquiryHref: string;
}

/** Category and machine division. Both go along to the enquiry form. */
export function ApplicationForm({ subject, action, divisions, enquiryHref }: ApplicationFormProps) {
  const { categories, category, setCategory } = useApplication();
  const [division, setDivision] = useState(divisions[0]);
  const label = "text-sm font-bold leading-[1.55]";
  const field = "mt-2 [&_select]:text-base [&_select]:font-normal";

  return (
    <div className="max-w-[870px] rounded-card border border-t-[3px] border-[#d7dcdb] border-t-[#c54217] bg-[#f4f4f2] p-[18px] md:p-[clamp(18px,2.4vw,42px)]">
      <div className="grid gap-3.5 md:grid-cols-2">
        <label className={label}>
          Category
          <Select id={FIELD} value={category} onChange={(event) => setCategory(event.target.value)} className={field}>
            {categories.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </Select>
        </label>
        <label className={label}>
          Product division
          <Select value={division} onChange={(event) => setDivision(event.target.value)} className={field}>
            {divisions.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </Select>
        </label>
      </div>
      <Button
        href={enquiryHref}
        onClick={() => saveEnquiryNote(`${subject}\nCategory: ${category}\nProduct division: ${division}`)}
        className="mt-[26px] max-md:px-3.5! max-md:text-[13px]!"
      >
        {action}
      </Button>
    </div>
  );
}
