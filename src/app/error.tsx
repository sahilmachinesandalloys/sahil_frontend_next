"use client";

import { useEffect } from "react";
import { ErrorMessage } from "@/components/sections/error-message";

/** Shown inside the normal header and footer when a page fails. */
export default function PageError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => console.error(error), [error]);
  return <ErrorMessage onRetry={retry} />;
}
