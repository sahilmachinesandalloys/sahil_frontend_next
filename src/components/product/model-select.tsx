"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { Select } from "@/components/ui/select";

interface ModelSelectProps {
  models: { id: string; code: string; href: string }[];
  /** Text colour of the label. */
  accent: string;
}

/** "Choose a model" list with a button that opens the chosen page. */
export function ModelSelect({ models, accent }: ModelSelectProps) {
  const [href, setHref] = useState(models[0].href);

  return (
    <div className="mt-[15px] max-w-[29.4rem] border-t border-[#cedde2] py-3">
      <p className={cn("text-[11px] font-bold uppercase leading-[1.45] tracking-[0.12em]", accent)}>Choose a model</p>
      <div className="mt-1.5 grid gap-2 grid-cols-[1fr_auto]">
        <Select
          aria-label="Choose a model"
          value={href}
          className="font-bold"
          onChange={(event) => setHref(event.target.value)}
        >
          {models.map((model) => (
            <option key={model.id} value={model.href}>
              {model.code}
            </option>
          ))}
        </Select>
        <Button href={href} iconAfter="arrowRight">
          View model
        </Button>
      </div>
    </div>
  );
}
