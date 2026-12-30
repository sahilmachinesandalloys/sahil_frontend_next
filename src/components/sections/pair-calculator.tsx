"use client";

import { useState } from "react";
import { AnimatedTitle } from "@/components/motion/animated-title";
import { Reveal } from "@/components/motion/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import type { CalculatorTool, Formula } from "@/lib/solutions";

const formulas: Record<Formula, (a: number, b: number) => number[]> = {
  sum: (a, b) => [a + b],
  difference: (a, b) => [a - b],
  tolerance: (a, b) => [a - b, a + b],
  product: (a, b) => [a * b],
  ratio: (a, b) => [a / b],
  share: (a, b) => [(100 * a) / (a + b)],
  count: (a, b) => [Math.floor(a / b)],
  /** Kilowatts for a number of minutes, in kilowatt-hours. */
  energy: (a, b) => [(a * b) / 60],
  /** Whole cycles of some seconds in a number of minutes. */
  cycles: (minutes, seconds) => [Math.floor((minutes * 60) / seconds)],
  /** Distance between two readings in millimetres, in µm. */
  microns: (a, b) => [Math.abs(a - b) * 1000],
};

const LIMIT = 1e10;
const format = (value: number) => value.toLocaleString("en-IN", { maximumFractionDigits: 5 });

/** The result, or null when the inputs make no sense. */
function calculate(formula: Formula, first: string, second: string) {
  const [a, b] = [first, second].map((text) => (text.trim() ? Number(text) : NaN));
  const usable = [a, b].every((value) => Number.isFinite(value) && value >= 0 && value <= LIMIT);
  if (!usable || (formula === "tolerance" && b > a)) return null;
  const result = formulas[formula](a, b);
  return result.every(Number.isFinite) ? result : null;
}

/** Small calculator with two inputs. The rule is chosen by name, so pages only pass data. */
export function PairCalculator({ tool }: { tool: CalculatorTool }) {
  const example = tool.example.map(String);
  const [values, setValues] = useState(example);
  const [name, unit] = tool.resultLabel.split("(");
  const result = calculate(tool.formula, values[0], values[1]);
  const total = Number(values[0]) + Number(values[1]);
  const part = result && total ? Math.min(100, Math.max(3, (100 * Number(values[0])) / total)) : 0;

  return (
    <section aria-label={tool.title} className="border-b border-[#ccdae1] bg-[#edf3f6] py-4 md:py-[1.8vw]">
      <div className="wrap grid items-center gap-[13px] lg:grid-cols-[1.49fr_1fr] lg:gap-[42px]">
        <div>
          <Eyebrow line className="pt-[7px] leading-[1.35]! max-md:text-[10px]">
            Workshop calculator
          </Eyebrow>
          <AnimatedTitle
            text={tool.title}
            className="mt-1.5 text-[clamp(21px,1.89vw,2.2rem)] font-bold leading-[1.1] tracking-[-0.041em]"
          />
          <div className="mt-4 grid grid-cols-2 items-end gap-x-2.5 gap-y-0 md:grid-cols-[1fr_1fr_auto] md:gap-x-3.5">
            {tool.labels.map((label, i) => (
              <label key={label} className="text-sm font-semibold leading-[1.44]">
                {label}
                <input
                  type="number"
                  inputMode="decimal"
                  min={0}
                  max={LIMIT}
                  step="any"
                  value={values[i]}
                  onChange={(event) => setValues(values.map((value, n) => (n === i ? event.target.value : value)))}
                  className="mt-[7px] h-11 w-full rounded-[3px] border border-[#a7bac5] bg-white px-3 text-base font-normal md:text-[15px]"
                />
              </label>
            ))}
            <button
              type="button"
              onClick={() => setValues(example)}
              className="min-h-11 justify-self-start text-sm font-semibold text-brand-dark underline decoration-brand-dark/30 underline-offset-4 hover:decoration-brand-dark max-md:mt-2"
            >
              Reset example
            </button>
          </div>
        </div>
        <Reveal
          from="right"
          className="relative overflow-hidden rounded-card border-l-4 border-[#e35122] bg-[linear-gradient(116deg,#062337,#0a4267)] px-5 py-[15px] text-white md:px-[26px] md:py-[22px]"
        >
          <span
            aria-hidden="true"
            className="absolute -right-5 -top-24 size-[150px] rounded-full border-[17px] border-white/5 md:-top-16"
          />
          <p className="text-[10px] font-bold uppercase leading-[1.35] tracking-[0.106em] text-[#ffd1b4] md:text-[11px]">
            {name}
            {/* Capitals would turn µm into MM. */}
            {unit && <span className="normal-case">({unit}</span>}
          </p>
          <output
            aria-live="polite"
            className="my-1.5 block text-[29px] font-bold leading-[1.23] tracking-[-0.035em] md:text-[clamp(29px,2.5vw,44px)]"
          >
            {result ? result.map(format).join(" – ") : "Check the inputs"}
          </output>
          {(tool.formula === "share" || tool.formula === "sum") && (
            <span aria-hidden="true" className="mb-2.5 block h-1 overflow-hidden rounded-full bg-[#849faa]">
              <span
                className="block h-full rounded-full bg-[#fc7941] transition-[width] duration-500"
                style={{ width: `${part}%` }}
              />
            </span>
          )}
          <p className="text-[13px] leading-normal text-[#d7e8f2]">{tool.note}</p>
        </Reveal>
      </div>
    </section>
  );
}
