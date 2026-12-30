"use client";

import type { ComponentProps } from "react";
import Link from "next/link";
import { blockLink } from "@/components/sections/text-block";
import { Button } from "@/components/ui/button";
import { textLinkClass } from "@/components/ui/text-link";
import { cn } from "@/lib/cn";
import { saveEnquiryNote } from "@/lib/enquiry-note";
import { routes } from "@/lib/routes";

type TopicButtonProps = Pick<ComponentProps<typeof Button>, "variant" | "className" | "children"> & {
  /** Written in the enquiry form, e.g. "Factory visit". */
  topic: string;
  /** Address of the form, when it should open with an enquiry type or model. */
  href?: string;
};

/** Opens the enquiry form with the topic already filled in. */
export function TopicButton({ topic, href = routes.contact, ...button }: TopicButtonProps) {
  return <Button {...button} href={href} onClick={() => saveEnquiryNote(topic)} />;
}

/** The same as a text link. */
export function TopicLink({ topic, children }: Pick<TopicButtonProps, "topic" | "children">) {
  return (
    <Link href={routes.contact} onClick={() => saveEnquiryNote(topic)} className={cn(textLinkClass, blockLink)}>
      {children}
    </Link>
  );
}
