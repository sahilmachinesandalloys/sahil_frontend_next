import { blockLink } from "@/components/sections/text-block";
import { textLinkClass } from "@/components/ui/text-link";
import { appStores } from "@/data/digital-platforms";
import { cn } from "@/lib/cn";

/** QR code and link of each app store. */
export function AppStores() {
  return (
    <ul className="grid max-w-[560px] gap-[15px] md:grid-cols-2">
      {appStores.map(({ label, href, qr }) => (
        <li key={label}>
          <svg
            role="img"
            aria-label={`QR code for ${label}`}
            viewBox={qr.viewBox}
            shapeRendering="crispEdges"
            className="size-[152px] rounded-card bg-white"
          >
            <path d={qr.path} fill="#0e2132" />
          </svg>
          <a href={href} target="_blank" rel="noopener noreferrer" className={cn(textLinkClass, blockLink)}>
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
