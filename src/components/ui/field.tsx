import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

const control =
  "mt-[7px] w-full rounded border border-[#c7cdce] bg-[#fcfcfb] px-3 text-base font-normal text-ink placeholder:text-body user-invalid:border-[#b42318]";

type FieldProps = { label: string; wide?: boolean } & (
  ({ multiline?: false } & ComponentProps<"input">) | ({ multiline: true } & ComponentProps<"textarea">)
);

/** Labelled text field. Required fields are marked with *. */
export function Field({ label, wide, ...props }: FieldProps) {
  const { multiline, ...rest } = props;
  return (
    <label className={cn("block text-sm font-bold leading-[1.55]", wide && "sm:col-span-2")}>
      {label}
      {props.required && <span className="text-brand-dark"> *</span>}
      {multiline ? (
        <textarea
          rows={5}
          {...(rest as ComponentProps<"textarea">)}
          className={cn(control, "block py-2.5", rest.className)}
        />
      ) : (
        <input {...(rest as ComponentProps<"input">)} className={cn(control, "h-[47px]")} />
      )}
    </label>
  );
}
