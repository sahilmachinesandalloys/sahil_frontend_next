import Link from "next/link";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { CategorySelector } from "@/components/product/category-selector";
import { CompareButton } from "@/components/product/compare-button";
import { DialogButton } from "@/components/ui/dialog-button";
import { Icon, type IconName } from "@/components/ui/icon";
import { routes } from "@/lib/routes";

type HelpTool = { title: string; text: string; href: string; icon: IconName; dialog?: "selector" | "compare" };

const tools: HelpTool[] = [
  {
    title: "Machine Selector",
    text: "Start with the machining operation and the workpiece.",
    href: routes.machineSelector,
    icon: "tune",
    dialog: "selector",
  },
  {
    title: "Compare Machines",
    text: "Check dimensions and capacities side by side.",
    href: routes.compare,
    icon: "compare",
    dialog: "compare",
  },
  {
    title: "Engineering enquiry",
    text: "Discuss a process, a component or a custom machine.",
    href: routes.engineeringEnquiry,
    icon: "chat",
  },
];

const cardClass =
  "group block h-full w-full rounded-card border border-line bg-white p-4 text-left transition duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-card md:p-6";

function HelpCard({ tool, inDialog }: { tool: HelpTool; inDialog?: boolean }) {
  const opens = inDialog ? tool.dialog : undefined;
  // A button may only hold text, a link may hold a heading.
  const [Title, Text] = opens ? (["span", "span"] as const) : (["h3", "p"] as const);
  const content = (
    <>
      <Icon name={tool.icon} className="size-[21px] text-brand-dark" />
      <Title className="mt-3 block text-panel font-bold md:mt-[34px] group-hover:text-brand-dark">{tool.title}</Title>
      <Text className="mt-2.5 block text-pretty leading-[1.61] text-body md:mt-3.5">{tool.text}</Text>
    </>
  );

  if (opens === "selector") {
    return (
      <DialogButton title="Machine selector" label={content} className={cardClass}>
        <CategorySelector />
      </DialogButton>
    );
  }
  if (opens === "compare") {
    return <CompareButton familyId="f0-0-0" label={content} className={cardClass} />;
  }
  return (
    <Link href={tool.href} className={cardClass}>
      {content}
    </Link>
  );
}

/** Three ways to find the right machine. `inDialog` opens the selector and the comparison on the same page. */
export function HelpCards({ inDialog }: { inDialog?: boolean }) {
  return (
    <RevealGroup className="grid gap-3 md:grid-cols-3 md:gap-8">
      {tools.map((tool) => (
        <RevealItem key={tool.title} from="tilt">
          <HelpCard tool={tool} inDialog={inDialog} />
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
