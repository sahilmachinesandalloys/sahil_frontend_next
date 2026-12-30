"use client";

import { useSearchParams } from "next/navigation";
import { createContext, Suspense, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { enquiryTypes, type EnquiryType } from "@/data/enquiry";

/** Parts of the form, in order. Each is done when its required fields are filled. */
export const steps = [
  { label: "Your company", fields: ["company"] },
  { label: "Contact details", fields: ["person", "email", "phone", "country"] },
  { label: "Requirement", fields: ["requirements"] },
  { label: "Review", fields: ["consent"] },
];
export const requiredFields = steps.flatMap((step) => step.fields);

interface EnquiryContextValue {
  type: EnquiryType;
  setTypeId: (id: string) => void;
  /** Model named in the address. */
  model: string;
  /** Names of the required fields that are filled. */
  filled: string[];
  setFilled: (names: string[]) => void;
}

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

/** Reads `?type=` and `?model=`. Kept apart so the page itself can be prerendered. */
function AddressValues({ onChange }: { onChange: (type: string | null, model: string) => void }) {
  const params = useSearchParams();
  const type = params.get("type");
  const model = params.get("model") ?? "";
  useEffect(() => onChange(type, model), [onChange, type, model]);
  return null;
}

/** Shares the enquiry type and progress between the banner, the steps and the form. */
export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [typeId, setTypeId] = useState("quotation");
  const [model, setModel] = useState("");
  const [filled, setFilled] = useState<string[]>([]);
  const [onAddress] = useState(() => (type: string | null, name: string) => {
    if (enquiryTypes.some((item) => item.id === type)) setTypeId(type!);
    setModel(name);
  });

  const value = useMemo(
    () => ({ type: enquiryTypes.find((item) => item.id === typeId)!, setTypeId, model, filled, setFilled }),
    [typeId, model, filled],
  );

  return (
    <EnquiryContext value={value}>
      <Suspense>
        <AddressValues onChange={onAddress} />
      </Suspense>
      {children}
    </EnquiryContext>
  );
}

export function useEnquiry() {
  const value = useContext(EnquiryContext);
  if (!value) throw new Error("useEnquiry must be used inside EnquiryProvider");
  return value;
}

/** Scrolls to a form field and focuses it. */
export function focusField(name: string) {
  const field = document.querySelector<HTMLElement>(`#enquiry-form [name="${name}"]`);
  field?.scrollIntoView({ behavior: "smooth", block: "center" });
  field?.focus({ preventScroll: true });
}
