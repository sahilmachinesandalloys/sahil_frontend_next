import Image from "next/image";
import Link from "next/link";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { workspaceHref, workspaces } from "@/data/workspaces";

/** One photo card for each workspace. */
export function WorkspaceCards() {
  return (
    <RevealGroup className="grid gap-4 md:grid-cols-3 md:gap-3.5">
      {workspaces.map(({ id, name, area, text, image, cardImage }) => (
        <RevealItem key={id} from="tilt">
          <Link
            href={workspaceHref(id)}
            className="group flex h-full flex-col overflow-hidden rounded-card border border-[#cedde2] bg-white transition duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-card"
          >
            <span className="relative block h-[185px] overflow-hidden md:h-[clamp(150px,11.57vw,204px)]">
              <Image
                src={cardImage ?? image}
                alt=""
                fill
                sizes="(min-width: 768px) 30vw, 92vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </span>
            <span className="block p-4">
              <span className="block text-[11.5px] font-bold uppercase leading-[1.5] tracking-[0.128em] text-brand-dark">
                {area}
              </span>
              <h3 className="mt-3 text-[19px] font-bold leading-[1.23] tracking-[-0.031em] md:text-[27px] md:leading-[1.23]">
                {name}
              </h3>
              <span className="mt-2.5 block text-[15px] leading-[1.62] text-[#405467]">{text}</span>
              <span className="mt-[9px] flex min-h-[42px] items-center text-[15px] font-bold leading-tight tracking-[-0.012em] text-brand-dark">
                Open workspace →
              </span>
            </span>
          </Link>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
