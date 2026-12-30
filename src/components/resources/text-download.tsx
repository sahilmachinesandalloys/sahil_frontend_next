import { Icon } from "@/components/ui/icon";
import { anchor } from "@/lib/anchor";

interface TextDownloadProps {
  label: string;
  title: string;
  lines: string[];
}

/** Dark button that saves a blank form as a text file. */
export function TextDownload({ label, title, lines }: TextDownloadProps) {
  const text = ["SAHIL MACHINES", title, "", ...lines].join("\r\n");

  return (
    <a
      href={`data:text/plain;charset=UTF-8,${encodeURIComponent(text)}`}
      download={`${anchor(title)}.txt`}
      className="inline-flex min-h-[43px] items-center gap-4 rounded-sm bg-ink px-3.5 py-2 text-[14.4px] font-bold leading-[1.38] tracking-[-0.012em] text-white transition-colors hover:bg-[#1c3a50] md:px-[21px] md:text-[15px]"
    >
      {label} <Icon name="chevronDown" className="size-[18px]" />
    </a>
  );
}
