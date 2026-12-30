"use client";

import { useState } from "react";
import { Select } from "@/components/ui/select";
import type { FamilyListing } from "@/types/catalogue";

/** Remembers the chosen family, model and second model to compare with. */
export function useModelPair(families: FamilyListing[]) {
  const [familyId, setFamilyId] = useState(families[0].id);
  const [firstId, setFirstId] = useState("");
  const [secondId, setSecondId] = useState("");

  const family = families.find((item) => item.id === familyId)!;
  const first = family.models.find((model) => model.id === firstId) ?? family.models[0];
  const second = family.models.find((model) => model.id === secondId && model.id !== first.id);

  return {
    families,
    family,
    first,
    second,
    setFamily: (id: string) => {
      setFamilyId(id);
      setFirstId("");
      setSecondId("");
    },
    setFirst: setFirstId,
    setSecond: setSecondId,
  };
}

interface ModelPairSelectsProps {
  pair: ReturnType<typeof useModelPair>;
  /** Runs when a second model is chosen. */
  onCompare?: () => void;
}

/** The two or three select boxes that belong to `useModelPair`. */
export function ModelPairSelects({ pair, onCompare }: ModelPairSelectsProps) {
  const { families, family, first, second } = pair;
  const single = family.models.length < 2;

  return (
    <>
      {families.length > 1 && (
        <Select
          aria-label="Choose machine family"
          className="max-lg:col-span-2"
          value={family.id}
          onChange={(event) => pair.setFamily(event.target.value)}
        >
          {families.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </Select>
      )}
      <Select
        aria-label="Choose model"
        className={single ? (families.length > 1 ? "lg:col-span-2" : "max-lg:col-span-2 lg:col-start-2") : undefined}
        value={first.id}
        onChange={(event) => pair.setFirst(event.target.value)}
      >
        {family.models.map((model) => (
          <option key={model.id} value={model.id}>
            {model.code}
          </option>
        ))}
      </Select>
      {!single && (
        <Select
          aria-label="Compare with"
          value={second?.id ?? ""}
          onChange={(event) => {
            pair.setSecond(event.target.value);
            if (event.target.value) onCompare?.();
          }}
        >
          <option value="">Compare with…</option>
          {family.models
            .filter((model) => model.id !== first.id)
            .map((model) => (
              <option key={model.id} value={model.id}>
                {model.code}
              </option>
            ))}
        </Select>
      )}
    </>
  );
}
