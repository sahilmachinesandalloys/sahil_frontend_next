import { PairCalculator } from "@/components/sections/pair-calculator";
import { PhotoStory } from "@/components/sections/photo-story";
import { ProjectNotes } from "@/components/sections/project-notes";
import { TileStrip } from "@/components/sections/tile-strip";
import type { TopicTool as Tool } from "@/types/company";

/** Shows the tool that belongs to a company page: calculator, notes, photo links or story. */
export function TopicTool({ tool, subject, enquiryHref }: { tool: Tool; subject: string; enquiryHref: string }) {
  switch (tool.kind) {
    case "calculator":
      return <PairCalculator tool={tool} />;
    case "tiles":
      return <TileStrip eyebrow={tool.eyebrow} title={tool.title} items={tool.items} />;
    case "story":
      return <PhotoStory eyebrow={tool.eyebrow} title={tool.title} chapters={tool.chapters} />;
    default:
      return (
        <ProjectNotes
          eyebrow={tool.kind === "questions" ? "Review questions" : "Project notes"}
          title={tool.title}
          fields={tool.fields}
          questions={tool.kind === "questions"}
          subject={subject}
          enquiryHref={enquiryHref}
        />
      );
  }
}
