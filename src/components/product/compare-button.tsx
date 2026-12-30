"use client";

import { useState } from "react";
import { DialogButton, type DialogButtonProps } from "@/components/ui/dialog-button";
import { SelectField } from "@/components/ui/select-field";
import { useCatalogue } from "@/hooks/use-catalogue";
import { useSpecs } from "@/hooks/use-specs";
import { ComparePicker } from "./compare-picker";

function Comparison({ familyId, ids }: { familyId: string; ids?: string[] }) {
  const catalogue = useCatalogue();
  const { ready, withSpecs } = useSpecs();
  const [family, setFamily] = useState(familyId);

  if (!catalogue || !ready) return <p className="p-8 text-center text-body">Loading models…</p>;
  const models = catalogue.models.filter((model) => model.familyId === family).map(withSpecs);

  return (
    <div className="px-5 py-4 md:px-7 md:pb-8 md:pt-6">
      <div className="mb-4">
        <SelectField label="Machine family" value={family} onChange={(event) => setFamily(event.target.value)}>
          {catalogue.families.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </SelectField>
      </div>
      {/* The key starts a new selection when the family changes. */}
      <ComparePicker
        key={family}
        inDialog
        models={models}
        family={catalogue.families.find((item) => item.id === family)!.name}
        initial={ids && family === familyId ? ids : models.slice(0, 2).map((model) => model.id)}
      />
    </div>
  );
}

interface CompareButtonProps extends Pick<DialogButtonProps, "label" | "variant" | "icon" | "className" | "ariaLabel"> {
  familyId: string;
  /** Models ticked when the dialog opens. Without them the first two are ticked. */
  ids?: string[];
}

/** Opens the comparison dialog from any page. */
export function CompareButton({ familyId, ids, ...button }: CompareButtonProps) {
  return (
    <DialogButton title="Compare machines" size="wide" {...button}>
      <Comparison familyId={familyId} ids={ids} />
    </DialogButton>
  );
}
