"use client";

import { TextBlock } from "@/components/sections/text-block";
import { Button } from "@/components/ui/button";
import { TextLink } from "@/components/ui/text-link";
import { useCareMachine } from "@/hooks/use-care-machine";
import { saveEnquiryNote } from "@/lib/enquiry-note";
import { careEnquiry, routes } from "@/lib/routes";

interface RequestProps {
  /** Service that the request is about. */
  service: string;
  action: string;
  enquiry?: "spares";
}

/** Opens the enquiry form with the service and the chosen machine filled in. */
export function CareRequestButton({ service, action, enquiry }: RequestProps) {
  const machine = useCareMachine();
  return (
    <Button
      href={careEnquiry(enquiry, machine)}
      onClick={() => saveEnquiryNote([service, machine && `Machine: ${machine}`].filter(Boolean).join("\n"))}
      className="max-md:px-3.5! max-md:text-[13px]!"
    >
      {action}
    </Button>
  );
}

/** Says how to name the machine, or shows the one that was chosen on the CARE page. */
export function MachineIdentity(props: RequestProps) {
  const machine = useCareMachine();
  return (
    <TextBlock
      title={machine || "Machine identification"}
      text={
        machine
          ? "Include your serial number in the request so we can check this machine’s build record."
          : "Use the model and serial number on the machine plate. For earlier machines, enter the details in the enquiry."
      }
    >
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5">
        <CareRequestButton {...props} />
        <TextLink href={`${routes.care}#your-machine`} className="min-h-11 text-[15px]!">
          {machine ? "Change machine" : "Select machine"}
        </TextLink>
      </div>
    </TextBlock>
  );
}
