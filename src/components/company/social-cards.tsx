import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { blockLink, blockText, blockTitle } from "@/components/sections/text-block";
import { textLinkClass } from "@/components/ui/text-link";
import { socialChannels } from "@/data/digital-platforms";
import { cn } from "@/lib/cn";

/** One card for each social channel. */
export function SocialCards() {
  return (
    <RevealGroup className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
      {socialChannels.map(({ label, href, mark, text, action }) => (
        <RevealItem
          key={label}
          from="tilt"
          className="rounded-card border-t-2 border-ink bg-white p-5 md:p-[clamp(20px,1.93vw,34px)]"
        >
          <span aria-hidden="true" className="mb-5 block text-[26px] font-bold leading-[1.55]">
            {mark}
          </span>
          <h3 className={blockTitle}>{label}</h3>
          <p className={blockText}>{text}</p>
          <a href={href} target="_blank" rel="noopener noreferrer" className={cn(textLinkClass, blockLink)}>
            {action}
          </a>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
