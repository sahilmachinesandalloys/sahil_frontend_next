"use client";

import { ErrorMessage } from "@/components/sections/error-message";
import "./globals.css";

/** Last resort: the header or footer failed, so this page stands alone. */
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="en-IN">
      <body>
        <title>Something went wrong | Sahil Machines · SURAJ</title>
        <main>
          <ErrorMessage onRetry={retry} />
        </main>
      </body>
    </html>
  );
}
