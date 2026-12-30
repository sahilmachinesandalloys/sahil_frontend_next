"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";

const topics = ["Media Centre", "News & Insights", "CNC Academy", "Global Markets"];

interface SubscribeButtonProps {
  label?: string;
  /** Orange instead of white. */
  primary?: boolean;
  className?: string;
}

export function SubscribeButton({ label = "Subscribe", primary, className }: SubscribeButtonProps) {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);

  return (
    <>
      <Button
        variant={primary ? "primary" : "light"}
        icon={primary ? undefined : "mail"}
        className={className}
        onClick={() => {
          setSent(false);
          setOpen(true);
        }}
      >
        {label}
      </Button>
      {open && (
        <Dialog title="Subscribe to updates" onClose={() => setOpen(false)}>
          {/* TODO: send to the mailing service once it is chosen. */}
          <form
            className="grid gap-4 p-5"
            onSubmit={(event) => {
              event.preventDefault();
              setSent(true);
            }}
          >
            <p className="text-body">
              Choose the publications you would like to receive. This is independent of product enquiries.
            </p>
            <label className="grid gap-1.5 text-sm font-bold">
              Email for updates
              <input
                type="email"
                name="email"
                required
                maxLength={140}
                placeholder="name@example.com"
                className="min-h-11 rounded-[3px] border border-[#b5c4cc] px-3 text-base font-normal"
              />
            </label>
            <fieldset className="grid gap-2">
              <legend className="mb-2 text-sm font-bold">Topics</legend>
              {topics.map((topic) => (
                <label key={topic} className="flex items-center gap-2.5">
                  <input type="checkbox" name="topic" value={topic} className="size-4 accent-brand" /> {topic}
                </label>
              ))}
            </fieldset>
            <label className="flex items-center gap-2.5 text-sm">
              <input type="checkbox" required className="size-4 accent-brand" /> I agree to receive the selected
              updates.
            </label>
            <Button type="submit" className="justify-self-start">
              Save preferences
            </Button>
            <p role="status" className="text-sm text-body">
              {sent && "Preview only: the form works, but it is not connected to a mailing service yet."}
            </p>
          </form>
        </Dialog>
      )}
    </>
  );
}
