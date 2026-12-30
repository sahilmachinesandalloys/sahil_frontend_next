"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { CapacityField } from "@/data/capacity-fields";
import { readAddress, writeAddress } from "@/lib/address";
import { largestNumber } from "@/lib/specs";
import type { MachineCardData } from "@/types/catalogue";

interface CapacityContextValue {
  fields: CapacityField[];
  minimums: Record<string, string>;
  setMinimum: (spec: string, value: string) => void;
  clear: () => void;
  /** Models that are not known to be too small. Unconfirmed values never rule a model out. */
  matching: MachineCardData[];
  total: number;
}

const CapacityContext = createContext<CapacityContextValue | null>(null);

/** Shares the "Find a model" values between the finder and the model table. */
export function CapacityProvider({
  models,
  fields,
  children,
}: {
  models: MachineCardData[];
  fields: CapacityField[];
  children: ReactNode;
}) {
  const [minimums, setMinimums] = useState<Record<string, string>>({});

  // The page is prerendered without filters. Back brings them in from the address.
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const asked = (readAddress().get("min") ?? "").split(",");
    setMinimums(Object.fromEntries(fields.map(({ spec }, i) => [spec, Number(asked[i]) > 0 ? asked[i] : ""])));
    setReady(true);
  }, [fields]);
  useEffect(() => {
    if (!ready) return;
    const values = fields.map(({ spec }) => minimums[spec] ?? "");
    writeAddress({ min: values.some(Boolean) ? values.join(",") : "" });
  }, [ready, fields, minimums]);

  const value = useMemo(
    () => ({
      fields,
      total: models.length,
      minimums,
      setMinimum: (spec: string, text: string) => setMinimums((old) => ({ ...old, [spec]: text })),
      clear: () => setMinimums({}),
      matching: models.filter((model) =>
        fields.every(({ spec }) => {
          const wanted = Number(minimums[spec]);
          const found = model.specs.find((item) => item.label === spec);
          const actual = largestNumber(found?.value);
          return !wanted || found?.review || actual === null || actual >= wanted;
        }),
      ),
    }),
    [fields, minimums, models],
  );

  return <CapacityContext value={value}>{children}</CapacityContext>;
}

export function useCapacity() {
  const value = useContext(CapacityContext);
  if (!value) throw new Error("useCapacity must be used inside CapacityProvider");
  return value;
}
