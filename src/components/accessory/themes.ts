/** Colours of an accessory page. Each technology group has its own. */
export const themes = {
  blue: { slant: "from-[#0a428f] to-[#1356af]", bar: "bg-[#0a428f]", line: "blue", label: "aqua" },
  rust: { slant: "from-[#10344a] to-[#b73b0f]", bar: "bg-[#10344a]", line: "dark", label: "peach" },
  green: { slant: "from-[#004c50] to-[#006763]", bar: "bg-[#004c50]", line: "green", label: "aquaGreen" },
  indigo: { slant: "from-[#1e316b] to-[#3f48ae]", bar: "bg-[#1e316b]", line: "indigo", label: "ice", flip: true },
  amber: { slant: "from-[#193347] to-[#9d3c00]", bar: "bg-[#193347]", line: "rust", label: "amber", flip: true },
  teal: { slant: "from-[#073b5a] to-[#036582]", bar: "bg-[#073b5a]", line: "teal", label: "sky", flip: true },
} as const;

export type Theme = keyof typeof themes;

const groupThemes: Record<string, Theme> = {
  "Rotary & Milling Attachments": "blue",
  "Automation & Material Handling": "rust",
  "Workholding & Fixturing": "green",
  "Measurement & Probing": "indigo",
  "Digitalization & Monitoring": "amber",
  "Machine Protection & Utilities": "teal",
  "Specialized Machining Attachments": "blue",
  "CNC Upgrades": "rust",
};

export const themeOf = (group: string): Theme => groupThemes[group] ?? "blue";
