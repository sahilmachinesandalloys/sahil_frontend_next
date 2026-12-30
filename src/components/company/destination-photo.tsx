"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { Select } from "@/components/ui/select";
import { cn } from "@/lib/cn";
import type { NavLink } from "@/types/navigation";

interface DestinationPhotoProps {
  image: string;
  countries: NavLink[];
  /** Taller photo with a green box and an orange line below. */
  large?: boolean;
  /** Pale orange edge in place of the orange line. */
  shadow?: boolean;
}

/** Banner photo with a country list. Choosing a country opens its page. */
export function DestinationPhoto({ image, countries, large, shadow }: DestinationPhotoProps) {
  const router = useRouter();
  const sorted = countries.toSorted((a, b) => a.label.localeCompare(b.label, "en"));

  return (
    <div
      className={cn(
        "relative flex h-full min-h-40 items-end overflow-hidden rounded-card",
        large ? "md:min-h-[clamp(220px,18.5vw,326px)]" : "md:min-h-[clamp(200px,13.6vw,240px)]",
        large && !shadow && "border-b-4 border-[#ed5923]",
        shadow && "shadow-[6px_6px_0_rgb(182_74_25/0.12)]",
      )}
    >
      <Image src={image} alt="" fill preload sizes="(min-width: 768px) 43vw, 95vw" className="object-cover" />
      <div
        className={cn(
          "relative w-[95%] rounded-tr-card px-5 py-[18px] md:w-[78%]",
          large ? "bg-[#004c50]" : "bg-[#10344a]",
        )}
      >
        <Select
          aria-label="Project country"
          defaultValue=""
          onChange={(event) => router.push(event.target.value)}
          className="font-semibold text-ink"
        >
          <option value="" disabled>
            Choose destination
          </option>
          {sorted.map(({ label, href }) => (
            <option key={href} value={href}>
              {label}
            </option>
          ))}
        </Select>
      </div>
    </div>
  );
}
