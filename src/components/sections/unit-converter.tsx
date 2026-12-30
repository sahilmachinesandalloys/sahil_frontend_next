"use client";

import { useState } from "react";
import { Select } from "@/components/ui/select";
import { cn } from "@/lib/cn";

/** `size` is how much of the first unit one of this unit is. */
const kinds = [
  {
    name: "Length",
    units: [
      { name: "Millimetres", symbol: "mm", size: 1 },
      { name: "Centimetres", symbol: "cm", size: 10 },
      { name: "Metres", symbol: "m", size: 1000 },
      { name: "Inches", symbol: "in", size: 25.4 },
      { name: "Feet", symbol: "ft", size: 304.8 },
    ],
    start: [0, 3],
  },
  {
    name: "Mass",
    units: [
      { name: "Kilograms", symbol: "kg", size: 1 },
      { name: "Tonnes", symbol: "t", size: 1000 },
      { name: "Pounds", symbol: "lb", size: 0.45359237 },
    ],
    start: [0, 2],
  },
  {
    name: "Power",
    units: [
      { name: "Kilowatts", symbol: "kW", size: 1 },
      { name: "Watts", symbol: "W", size: 0.001 },
      { name: "Mechanical horsepower", symbol: "hp", size: 0.745699871582 },
    ],
    start: [0, 2],
  },
];

const LIMIT = 1e12;
const format = (value: number) =>
  value.toLocaleString("en-IN", { maximumSignificantDigits: 10, maximumFractionDigits: 20 });

const label = "text-sm font-bold leading-[1.55]";
const control = "mt-[7px] font-normal [&_select]:min-h-[51px] [&_select]:text-base";

/** Converts length, mass and power. */
export function UnitConverter() {
  const [kind, setKind] = useState(kinds[0]);
  const [[from, to], setUnits] = useState(kinds[0].start);
  const [text, setText] = useState("1000");
  const source = kind.units[from];
  const target = kind.units[to];
  const rate = source.size / target.size;
  const value = text.trim() ? Number(text) : NaN;
  const valid = value >= 0 && value <= LIMIT;

  const unitSelect = (name: string, current: number, change: (index: number) => void) => (
    <label className={label}>
      {name}
      <Select className={control} value={current} onChange={(event) => change(Number(event.target.value))}>
        {kind.units.map((unit, i) => (
          <option key={unit.symbol} value={i}>
            {unit.name}
          </option>
        ))}
      </Select>
    </label>
  );

  return (
    <>
      <div role="group" aria-label="What to convert" className="mb-[26px] flex gap-[7px]">
        {kinds.map((item) => (
          <button
            key={item.name}
            type="button"
            aria-pressed={item === kind}
            onClick={() => {
              setKind(item);
              setUnits(item.start);
            }}
            className={cn(
              "min-h-[42px] rounded-sm border px-2.5 text-sm font-bold transition-colors md:min-h-11 md:px-4",
              item === kind
                ? "border-ink bg-ink text-white shadow-[inset_0_-3px_0_#ff7440]"
                : "border-[#b9c5cc] bg-white hover:border-ink",
            )}
          >
            {item.name}
          </button>
        ))}
      </div>
      <div className="grid gap-[18px] lg:grid-cols-2 lg:gap-[52px]">
        <div className="max-md:px-3">
          <label className={label}>
            Value
            <input
              type="number"
              inputMode="decimal"
              min={0}
              max={LIMIT}
              step="any"
              value={text}
              onChange={(event) => setText(event.target.value)}
              className="mt-[7px] block h-[51px] w-full rounded-[3px] border border-[#b5c4cc] bg-white px-3 text-base font-normal"
            />
          </label>
          <div className="my-[22px] grid gap-3.5 md:grid-cols-2">
            {unitSelect("From", from, (index) => setUnits([index, to]))}
            {unitSelect("To", to, (index) => setUnits([from, index]))}
          </div>
          <button
            type="button"
            onClick={() => setUnits([to, from])}
            className="min-h-[43px] rounded-sm border border-[#8e9da7] px-3.5 text-[14.4px] font-bold tracking-[-0.012em] transition-colors hover:border-ink hover:bg-mist md:px-[21px] md:text-[15px]"
          >
            Swap units
          </button>
        </div>
        <div className="flex flex-col justify-center rounded-card bg-ink p-6 text-white md:p-[46px]">
          <p className="text-[11.5px] font-bold uppercase leading-normal tracking-[0.128em] text-brand-soft">
            Converted value
          </p>
          <output
            aria-live="polite"
            className={cn(
              "my-[30px] block font-bold leading-[1.1] tracking-[-0.03em] [overflow-wrap:anywhere] max-md:mb-[18px] md:mb-[18px]",
              valid ? "text-[clamp(30px,3.4vw,60px)]" : "text-2xl md:text-3xl",
            )}
          >
            {valid ? `${format(value * rate)} ${target.symbol}` : "Enter a value from 0 to 10¹²"}
          </output>
          <p className="leading-[1.55]">
            1 {source.symbol} ≈ {format(rate)} {target.symbol}
          </p>
        </div>
      </div>
    </>
  );
}
