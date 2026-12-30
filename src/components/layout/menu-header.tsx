import type { ReactNode } from "react";
import { Icon } from "@/components/ui/icon";

/** Title row with a close button, shared by every menu panel. */
export function MenuHeader({ children, onClose }: { children: ReactNode; onClose: () => void }) {
  return (
    <div className="flex min-h-[58px] items-center gap-4 border-b border-line font-bold">
      {children}
      <button
        type="button"
        aria-label="Close menu"
        onClick={onClose}
        className="ml-auto grid size-10 place-items-center hover:text-brand"
      >
        <Icon name="close" />
      </button>
    </div>
  );
}
