"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { deskKinds, deskMachines, type DeskRequest } from "@/data/service-desk";
import { cn } from "@/lib/cn";

interface RequestFormProps {
  /** Machine that is chosen at first. */
  machine: number;
  onCreate: (request: Omit<DeskRequest, "id" | "stage">) => void;
  onCancel: () => void;
}

const label = "mt-4 block text-[15px] font-bold leading-normal";
const list = "mt-[7px] font-normal";

/** Form for a new sample request. */
export function RequestForm({ machine: first, onCreate, onCancel }: RequestFormProps) {
  const [machine, setMachine] = useState(first);
  const [kind, setKind] = useState(0);
  const [topic, setTopic] = useState(deskKinds[0].topics[0]);
  const [quantity, setQuantity] = useState(1);
  const parts = kind === 1;

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onCreate({ machine, kind, topic, quantity: parts ? quantity : 1 });
      }}
    >
      <p className="text-[#555958]">Choose a sample machine and a request type.</p>
      <label className={label}>
        Machine
        <Select value={machine} onChange={(event) => setMachine(Number(event.target.value))} className={list}>
          {deskMachines.map(({ code }, i) => (
            <option key={code} value={i}>
              {code} · Unit 0{i + 1}
            </option>
          ))}
        </Select>
      </label>
      <div role="group" aria-label="Request type" className="mt-4 grid grid-cols-2 gap-2">
        {deskKinds.map(({ name, topics }, i) => (
          <button
            key={name}
            type="button"
            aria-pressed={kind === i}
            onClick={() => {
              setKind(i);
              setTopic(topics[0]);
            }}
            className={cn(
              "min-h-12 rounded-sm border px-4 font-bold transition-colors",
              kind === i ? "border-[#a52e13] bg-[#f5f5f3] text-[#a52e13]" : "border-[#dedfdd] hover:border-ink",
            )}
          >
            {name}
          </button>
        ))}
      </div>
      <label className={label}>
        {deskKinds[kind].ask}
        <Select value={topic} onChange={(event) => setTopic(event.target.value)} className={list}>
          {deskKinds[kind].topics.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </Select>
      </label>
      {parts && (
        <>
          <label className={label}>
            Quantity
            <Select value={quantity} onChange={(event) => setQuantity(Number(event.target.value))} className={list}>
              {Array.from({ length: 10 }, (_, i) => (
                <option key={i}>{i + 1}</option>
              ))}
            </Select>
          </label>
          <p className="mt-2.5 text-sm text-[#555958]">
            Part compatibility requires a check against the machine’s build record.
          </p>
        </>
      )}
      <div className="mt-6 flex flex-wrap gap-2.5">
        <Button type="submit" className="max-md:px-3.5! max-md:text-[13px]!">
          Create demo request
        </Button>
        <Button variant="outline" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
