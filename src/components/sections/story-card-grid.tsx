import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import Image from "next/image";
import Link from "next/link";
import { Eyebrow } from "@/components/ui/eyebrow";

/** Article, video and lesson cards. */
export function StoryCardGrid({
  stories,
}: {
  stories: { eyebrow: string; title: string; href: string; image: string }[];
}) {
  return (
    <RevealGroup className="grid gap-3 sm:grid-cols-3 md:gap-8">
      {stories.map((story) => (
        <RevealItem key={story.href} from="tilt">
          <Link
            href={story.href}
            className="group flex h-full flex-col overflow-hidden rounded-card border border-line bg-white transition duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-card"
          >
            <span className="relative block aspect-[17/10] overflow-hidden">
              <Image
                src={story.image}
                alt=""
                fill
                sizes="(min-width: 640px) 30vw, 90vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </span>
            <div className="p-4 md:px-6 md:pb-[33px] md:pt-[25px]">
              <Eyebrow>{story.eyebrow}</Eyebrow>
              <h3 className="mt-[7px] text-balance text-panel font-bold group-hover:text-brand-dark">{story.title}</h3>
            </div>
          </Link>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
