import type { ComponentProps } from "react";
import { Select } from "./select";

/** Select with its label above it. */
export function SelectField({ label, className, ...props }: ComponentProps<typeof Select> & { label: string }) {
  return (
    <label className="block min-w-0 text-sm font-bold leading-[1.55]">
      {label}
      <Select
        {...props}
        className={["mt-[7px] font-normal [&_select]:min-h-[50px] [&_select]:text-base", className].join(" ")}
      />
    </label>
  );
}
