export interface EnquiryType {
  id: string;
  label: string;
  group: EnquiryGroup;
  /** Short name in the progress bar. */
  status: string;
  /** Team that will answer. */
  team: string;
  guide: string;
  text: string;
  /** Question that belongs to this type. */
  detail: { label: string; placeholder?: string };
}

export const enquiryGroups = [
  "Sales & Engineering",
  "Customer Support",
  "Business Partnerships",
  "International Enquiries",
] as const;
export type EnquiryGroup = (typeof enquiryGroups)[number];

export const enquiryTypes: EnquiryType[] = [
  {
    id: "quotation",
    label: "Machine purchase",
    group: "Sales & Engineering",
    status: "New machine",
    team: "Sales",
    guide: "Quote a machine",
    text: "Include the workpiece, size, total mass and operations.",
    detail: { label: "Workpiece material and size", placeholder: "e.g. Steel flange, Ø900 × 240 mm, 380 kg" },
  },
  {
    id: "engineering",
    label: "Technical or custom solution",
    group: "Sales & Engineering",
    status: "Technical review",
    team: "Application engineering",
    guide: "Discuss your part",
    text: "Include the process, material, drawing reference and tolerances.",
    detail: { label: "Required operations" },
  },
  {
    id: "service",
    label: "Service and maintenance",
    group: "Customer Support",
    status: "Installed machine",
    team: "CARE service",
    guide: "Request support",
    text: "Include the model, serial number, location and symptoms.",
    detail: { label: "Installation city" },
  },
  {
    id: "spares",
    label: "Spare parts",
    group: "Customer Support",
    status: "Replacement part",
    team: "CARE spares",
    guide: "Identify a part",
    text: "Include the machine, assembly, part reference and quantity.",
    detail: { label: "Part name or reference" },
  },
  {
    id: "dealer",
    label: "Dealer partnership",
    group: "Business Partnerships",
    status: "Enquiry",
    team: "Business development",
    guide: "Start a dealership discussion",
    text: "Include your territory and sales or service capability.",
    detail: { label: "Territory and service capability" },
  },
  {
    id: "vendor",
    label: "Vendor registration",
    group: "Business Partnerships",
    status: "Enquiry",
    team: "Purchasing",
    guide: "Introduce your company",
    text: "Include your process, capacity and quality checks.",
    detail: { label: "Supply category and capacity" },
  },
  {
    id: "collaboration",
    label: "Business collaboration",
    group: "Business Partnerships",
    status: "Enquiry",
    team: "Business development",
    guide: "Discuss a partnership",
    text: "Describe your proposal and location.",
    detail: { label: "Proposed technology or project" },
  },
  {
    id: "international",
    label: "International enquiry",
    group: "International Enquiries",
    status: "Enquiry",
    team: "Export team, India",
    guide: "Plan an overseas installation",
    text: "Include the machine, destination country and site requirements.",
    detail: { label: "Installation city or port" },
  },
  {
    id: "financing",
    label: "Financing assistance",
    group: "Sales & Engineering",
    status: "Enquiry",
    team: "Financing support",
    guide: "Discuss financing",
    text: "Include the model, installation site and expected purchase window.",
    detail: { label: "Estimated budget and currency" },
  },
  {
    id: "general",
    label: "General enquiry",
    group: "Sales & Engineering",
    status: "Enquiry",
    team: "Administration",
    guide: "Send a question",
    text: "Describe what you would like help with.",
    detail: { label: "Area of interest" },
  },
];

/** Buttons in the banner of the enquiry page. */
export const quickTypes = [
  { id: "quotation", label: "Machine purchase" },
  { id: "engineering", label: "Technical project" },
  { id: "service", label: "Service" },
  { id: "spares", label: "Spare parts" },
];
