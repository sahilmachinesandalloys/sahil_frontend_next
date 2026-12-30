import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { TextLink } from "@/components/ui/text-link";
import { routes } from "@/lib/routes";

const facts = [
  ["Since 1965", "Manufacturing heritage"],
  ["6 divisions", "SURAJ machine tools"],
  ["Batala, India", "Manufacturing base"],
];

export function Credentials() {
  return (
    <div className="wrap">
      <RevealGroup className="grid grid-cols-2 items-center gap-x-2.5 gap-y-5 border-t border-[#dedfdd] py-7 md:gap-3.5 md:py-9 lg:grid-cols-4">
        {facts.map(([title, text]) => (
          <RevealItem key={title}>
            <strong className="block text-[1.12rem] leading-[1.55] tracking-[-0.012em] md:text-[1.32rem]">
              {title}
            </strong>
            <span className="block text-[0.9rem] leading-[1.55] text-body">{text}</span>
          </RevealItem>
        ))}
        <RevealItem className="lg:justify-self-center">
          <TextLink href={routes.quality}>Quality assurance</TextLink>
        </RevealItem>
      </RevealGroup>
    </div>
  );
}
