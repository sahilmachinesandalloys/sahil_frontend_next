"use client";

import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { DialogButton, type DialogButtonProps } from "@/components/ui/dialog-button";
import { Field } from "@/components/ui/field";
import { SelectField } from "@/components/ui/select-field";
import { saveEnquiryNote } from "@/lib/enquiry-note";
import { quoteFor } from "@/lib/routes";

interface MachineBriefProps {
  code: string;
  factors: string[];
  /** Table drives to choose from. */
  drives?: string[];
  /** Drive that is chosen at first. */
  drive?: string;
}

function MachineBrief({ code, factors, drives, drive = "" }: MachineBriefProps) {
  const router = useRouter();

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const lines = [...new FormData(event.currentTarget)].filter(([, value]) => String(value).trim());
    saveEnquiryNote(lines.map(([name, value]) => `${name}: ${value}`).join("\n"));
    router.push(quoteFor(code));
  };

  return (
    <form onSubmit={submit} className="p-5 md:p-7">
      <p className="mb-5 text-body">
        Prepare a machine brief for Engineering. The available options require confirmation.
      </p>
      {drives && (
        <div className="mb-4">
          <SelectField label="Table drive" name="Table drive" defaultValue={drive}>
            <option value="">Compare both drives</option>
            {drives.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </SelectField>
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        {factors.map((factor) => (
          <Field key={factor} label={factor} name={factor} maxLength={120} placeholder="Include units" />
        ))}
        <Field label="Preferred control" name="Preferred control" maxLength={120} placeholder="If specified" />
        <Field multiline wide rows={3} label="Material and operation" name="Material and operation" maxLength={1000} />
      </div>
      <Button type="submit" className="mt-5">
        Continue to quotation
      </Button>
    </form>
  );
}

/** Short brief that continues to the enquiry page with the answers filled in. */
export function ConfigureButton({
  code,
  factors,
  drives,
  drive,
  ...button
}: MachineBriefProps & Pick<DialogButtonProps, "label" | "variant" | "icon" | "className">) {
  return (
    <DialogButton title={`Configure ${code}`} {...button}>
      <MachineBrief code={code} factors={factors} drives={drives} drive={drive} />
    </DialogButton>
  );
}
