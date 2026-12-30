"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { chooseCareMachine, useCareMachine } from "@/hooks/use-care-machine";

/** Choose your machine once. Every CARE request then carries its name. */
export function MachineChoice({ groups }: { groups: { name: string; models: { code: string; family: string }[] }[] }) {
  const saved = useCareMachine();
  const [picked, setPicked] = useState<string | null>(null);
  const value = picked ?? saved;

  return (
    <section id="your-machine" className="wrap scroll-mt-28">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          chooseCareMachine(value);
        }}
        className="grid items-center gap-x-[19px] gap-y-3.5 py-[34px] md:grid-cols-[1fr_1.3fr_auto]"
      >
        <div>
          <label htmlFor="care-machine" className="text-xl font-bold leading-[1.55] md:text-[22px]">
            Your machine
          </label>
          <p role="status" className="mt-2 text-[15px] leading-[1.61] text-[#475b72]">
            {saved ? (
              <>
                <strong className="text-ink">{saved}</strong> goes along with your request.
              </>
            ) : (
              "Optional · Select a model to carry it into your request."
            )}
          </p>
        </div>
        <Select
          id="care-machine"
          value={value}
          onChange={(event) => setPicked(event.target.value)}
          className="[&_select]:min-h-[52px] [&_select]:border-[#a7b1b1] [&_select]:text-base"
        >
          <option value="">Select a model</option>
          {groups.map(({ name, models }) => (
            <optgroup key={name} label={name}>
              {models.map(({ code, family }) => (
                <option key={code} value={code}>
                  {code} · {family}
                </option>
              ))}
            </optgroup>
          ))}
        </Select>
        <Button type="submit" variant="navy" iconAfter="chevronRight" className="justify-self-start">
          Use model
        </Button>
      </form>
    </section>
  );
}
