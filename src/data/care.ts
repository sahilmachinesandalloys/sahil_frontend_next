import type { ComponentProps } from "react";
import type { PhotoChecklist } from "@/components/sections/photo-checklist";
import type { CalculatorTool, NotesTool } from "@/lib/solutions";
import { routes } from "@/lib/routes";
import type { NavLink } from "@/types/navigation";

/** Four points to tick off. */
interface ChecksTool {
  kind: "checks";
  title: string;
  fields: { name: string; hint: string }[];
}

export interface CareService {
  name: string;
  href: string;
  /** Used in the banner and on the cards of the overview. */
  text: string;
  /** Text of the request button. */
  action: string;
  /** Department that gets the enquiry. */
  enquiry?: "spares";
  /** Blue banner instead of a pale one. */
  dark?: boolean;
  /** Banner with less space above and below. */
  tight?: boolean;
  /** Breaks the title into two lines on wide screens. */
  breakTitle?: boolean;
  /** Shows the link to the sample requests above the page. */
  track?: boolean;
  hero: Omit<ComponentProps<typeof PhotoChecklist>, "tone" | "className">;
  tool: ChecksTool | (NotesTool & { closed?: boolean }) | CalculatorTool;
  /** What to have ready before asking. */
  prepare: string[];
  /** First question of the list. The other two are the same on every page. */
  question: { title: string; text: string };
  related: string[];
  /** Question in the short form. */
  ask: string;
}

export const careServices: CareService[] = [
  {
    name: "Installation & Commissioning",
    href: routes.installation,
    text: "Prepare your site and agree on the steps for putting a new machine into production.",
    action: "Request commissioning",
    tight: true,
    hero: {
      title: "Site readiness",
      image: "/images/machines/bg-70.jpg",
      items: ["Foundation plan", "Utilities confirmed", "Unloading access"],
      left: true,
    },
    tool: {
      kind: "checks",
      title: "Before commissioning",
      fields: [
        { name: "Site", hint: "Foundation and machine placement drawing reviewed" },
        { name: "Utilities", hint: "Electrical and utility requirements confirmed" },
        { name: "Delivery", hint: "Site access and handling plan agreed" },
        { name: "Prove-out", hint: "Material and acceptance drawing available" },
      ],
    },
    prepare: [
      "Site address, floor layout and expected delivery date",
      "Order number, machine model and site contact",
      "Site readiness, agreed utility requirements and acceptance plan",
    ],
    question: {
      title: "When should we contact CARE?",
      text: "Get in touch before preparing the foundation or arranging a lift. Site requirements are specific to the machine and the approved layout.",
    },
    related: [routes.training, routes.calibration, routes.warranty],
    ask: "Which site preparation is still open?",
  },
  {
    name: "Service & Technical Support",
    href: routes.technicalSupport,
    text: "Tell us what changed, which operation was running and how the issue affects production.",
    action: "Request technical support",
    track: true,
    hero: {
      title: "Service report",
      image: "/images/menu/boring.jpg",
      items: ["Serial number", "Alarm text", "When it started"],
      split: true,
      shadow: true,
    },
    tool: {
      kind: "notes",
      closed: true,
      title: "Describe the service issue",
      fields: [
        { name: "Machine", hint: "Model, control and serial reference" },
        { name: "Observation", hint: "Alarm code and when it first appeared" },
        { name: "Impact", hint: "Machine stopped or production affected" },
      ],
    },
    prepare: [
      "Machine model, serial number and control type",
      "Exact alarm text and when the issue first appeared",
      "Operating conditions and any recent changes",
    ],
    question: {
      title: "Should I reproduce the alarm?",
      text: "Share existing observations. Do not recreate a fault or override an interlock. Follow the safety procedure at your facility.",
    },
    related: [routes.remoteSupport, routes.spareParts, routes.warranty],
    ask: "What changed before the symptom first appeared?",
  },
  {
    name: "Genuine Spare Parts",
    href: routes.spareParts,
    text: "Identify a replacement part against the build record for your machine.",
    action: "Request spare parts",
    enquiry: "spares",
    tight: true,
    track: true,
    hero: {
      title: "Part identification",
      image: "/images/products/accessories.jpg",
      items: ["Part number", "Photograph", "Quantity"],
      shadow: true,
    },
    tool: {
      kind: "notes",
      title: "Identify a replacement part",
      fields: [
        { name: "Parent assembly", hint: "Machine and assembly number" },
        { name: "Part identity", hint: "Drawing reference or part marking" },
        { name: "Supply", hint: "Required quantity and destination" },
      ],
    },
    prepare: [
      "Model and serial number from the machine plate",
      "Part number, assembly reference or a clear photograph",
      "Quantity, delivery city and country",
    ],
    question: {
      title: "What if the part number is missing?",
      text: "Identify the assembly and its location on the machine. A photo of the label or a reference from the parts book can help confirm the match.",
    },
    related: [routes.technicalSupport, routes.preventiveMaintenance, routes.maintenance],
    ask: "What are the assembly and part references?",
  },
  {
    name: "Preventive Maintenance",
    href: routes.preventiveMaintenance,
    text: "Plan a service window around machine use, previous maintenance and the work coming up.",
    action: "Plan maintenance",
    breakTitle: true,
    tight: true,
    hero: {
      title: "Maintenance log",
      image: "/images/menu/shaft.jpg",
      items: ["Running hours", "Last service", "Observed wear"],
      left: true,
    },
    tool: {
      kind: "checks",
      title: "Prepare for the service visit",
      fields: [
        { name: "History", hint: "Last visit and service records available" },
        { name: "Duty", hint: "Hours and shift pattern recorded" },
        { name: "Observations", hint: "Open issues listed" },
        { name: "Access", hint: "Maintenance window agreed" },
      ],
    },
    prepare: [
      "Model, serial number and approximate operating hours",
      "Shift pattern, work environment and previous service date",
      "Observed changes and preferred maintenance window",
    ],
    question: {
      title: "How often should a machine be serviced?",
      text: "Follow the schedule in the machine manual. Include operating hours and duty cycle if you need help reviewing that schedule.",
    },
    related: [routes.maintenance, routes.spareParts, routes.calibration],
    ask: "What is the duty cycle and last service date?",
  },
  {
    name: "Annual Maintenance Contracts",
    href: routes.maintenance,
    text: "Discuss a maintenance agreement for eligible machines supplied by Sahil Machines.",
    action: "Request an AMC review",
    tight: true,
    hero: {
      title: "Coverage review",
      image: "/images/menu/plant.jpg",
      items: ["Machine list", "Shift pattern", "Coverage dates"],
      split: true,
      ruler: true,
    },
    tool: {
      kind: "calculator",
      title: "Plan annual service coverage",
      labels: ["Machines to include", "Visits per machine each year"],
      resultLabel: "Machine visits per year",
      formula: "product",
      example: [4, 2],
      note: "Planning estimate. Contract scope requires agreement.",
    },
    prepare: [
      "List of Sahil machines, serial numbers and site locations",
      "Current operating hours and service history",
      "Required visit scope, exclusions and preferred start date",
    ],
    question: {
      title: "Are replacement parts included?",
      text: "Parts, travel, visits and response terms depend on the written agreement for each machine and site. Request an itemised proposal.",
    },
    related: [routes.preventiveMaintenance, routes.spareParts, routes.technicalSupport],
    ask: "Which machines, locations and shifts need coverage?",
  },
  {
    name: "Laser Calibration & Machine Alignment",
    href: routes.calibration,
    text: "Define the axis, travel and accuracy concern before requesting a measurement visit.",
    action: "Request calibration",
    hero: {
      title: "Measurement scope",
      image: "/images/menu/boring.jpg",
      items: ["Axis travel", "Previous report", "Required checks"],
      shadow: true,
    },
    tool: {
      kind: "notes",
      title: "Request an axis report",
      fields: [
        { name: "Axis and travel", hint: "Axis name and test length" },
        { name: "Method", hint: "Positioning, straightness or alignment" },
        { name: "Output", hint: "Required standard and reporting format" },
      ],
    },
    prepare: [
      "Machine model, serial number and affected axes",
      "Recent relocation, foundation work or geometry changes",
      "Previous reports, inspection criteria and desired scope",
    ],
    question: {
      title: "Which checks do I need?",
      text: "Positioning, repeatability and geometric alignment describe different aspects of performance. Share the measured deviation so the team can review the appropriate test.",
    },
    related: [routes.quality, routes.technicalSupport, routes.preventiveMaintenance],
    ask: "Which axis, range and report format are needed?",
  },
  {
    name: "CNC Operator & Maintenance Training",
    href: routes.training,
    text: "Plan training around your machine, control system and the experience of your team.",
    action: "Request training",
    dark: true,
    hero: {
      title: "Training brief",
      image: "/images/industries/precision-parts.jpg",
      items: ["Controller model", "Trainee roles", "Operations"],
      low: true,
    },
    tool: {
      kind: "questions",
      title: "Choose the training focus",
      fields: [
        { name: "Operator", hint: "Which control, part family and existing skills should the trainer expect?" },
        { name: "Programmer", hint: "Which cycles or programming workflow should be covered?" },
        { name: "Maintenance", hint: "Which manuals, equipment and diagnostic topics are needed?" },
      ],
    },
    prepare: [
      "Machine model, CNC control and application",
      "Operator or maintenance roles and number of participants",
      "Training goals, language and site location",
    ],
    question: {
      title: "Can operators and maintenance teams attend together?",
      text: "Share the skill level and learning objectives of each group. The team can advise whether separate sessions would be suitable.",
    },
    related: [routes.academy, routes.installation, routes.preventiveMaintenance],
    ask: "What control and operations will the trainees use?",
  },
  {
    name: "Remote Technical Support",
    href: routes.remoteSupport,
    text: "Share an alarm record or a symptom for a technical review with your site team.",
    action: "Request remote support",
    dark: true,
    hero: {
      title: "Remote diagnosis",
      image: "/images/menu/ring.jpg",
      items: ["Alarm code", "Controller type", "Available contact"],
    },
    tool: {
      kind: "checks",
      title: "Prepare for remote assistance",
      fields: [
        { name: "Identification", hint: "Model and controller available" },
        { name: "Evidence", hint: "Alarm text and time noted" },
        { name: "Contact", hint: "Site technician is available" },
        { name: "Authorisation", hint: "Plant permission for the agreed session confirmed" },
      ],
    },
    prepare: [
      "Machine model, serial number and CNC control",
      "Existing alarm record or a photograph cleared for sharing",
      "Authorised site contact, time zone and availability",
    ],
    question: {
      title: "Does this request connect to the machine?",
      text: "No. Never send passwords or access codes. Any remote session needs separate authorisation from your site and a method agreed with the service team.",
    },
    related: [routes.technicalSupport, routes.warranty, routes.appSupport],
    ask: "Which symptom and controller alarm do you see?",
  },
  {
    name: "Warranty Support",
    href: routes.warranty,
    text: "Ask CARE to review your concern against the supply agreement for your machine.",
    action: "Request warranty review",
    tight: true,
    hero: {
      title: "Warranty documents",
      image: "/images/machines/cnc-vtl-5000.jpg",
      items: ["Machine serial", "Delivery record", "Fault history"],
      split: true,
      shadow: true,
    },
    tool: {
      kind: "notes",
      title: "Prepare a warranty query",
      fields: [
        { name: "Equipment", hint: "Order and machine reference" },
        { name: "Timeline", hint: "Commissioning date and first observation" },
        { name: "Status", hint: "Current symptom and impact" },
      ],
    },
    prepare: [
      "Serial number, model and order reference",
      "Commissioning date and service history",
      "Description of the issue, date observed and supporting records",
    ],
    question: {
      title: "Is my issue covered?",
      text: "Coverage depends on the terms of your order and a review of the machine records. An enquiry starts the review and does not establish eligibility.",
    },
    related: [routes.technicalSupport, routes.spareParts, routes.maintenance],
    ask: "What are the model, commissioning date and issue?",
  },
  {
    name: "Sahil CNC App & Digital Support",
    href: routes.appSupport,
    text: "Find the Sahil CNC app or report a problem accessing a digital resource.",
    action: "Request app support",
    hero: {
      title: "Digital help",
      image: "/images/menu/ring.jpg",
      items: ["Device", "App version", "Issue"],
      shadow: true,
    },
    tool: {
      kind: "notes",
      title: "Collect app support details",
      fields: [
        { name: "Device", hint: "Device type and operating system" },
        { name: "App release", hint: "Version shown in app settings" },
        { name: "Issue", hint: "Which action produced the message?" },
      ],
    },
    prepare: [
      "Device type, operating system and app version if known",
      "Page, resource or feature you were trying to access",
      "Error message or a screenshot with private information removed",
    ],
    question: {
      title: "What should I leave out of a screenshot?",
      text: "Remove passwords, personal information, customer drawings and private links. Give us only the information needed to understand the issue.",
    },
    related: [routes.digitalPlatforms, routes.mediaCentre, routes.technicalSupport],
    ask: "Which device and app version are affected?",
  },
];

export const careService = (href: string) => careServices.find((service) => service.href === href)!;

/** Pages outside CARE that a service refers to. */
const elsewhere: Record<string, string> = {
  [routes.quality]: "Quality",
  [routes.academy]: "CNC Academy",
  [routes.digitalPlatforms]: "Digital Platforms",
  [routes.mediaCentre]: "Media Centre",
};
export const relatedLinks = ({ related }: CareService): NavLink[] =>
  related.map((href) => ({ href, label: elsewhere[href] ?? careService(href).name }));

/** Sections of the overview. */
export const careGroups = [
  {
    title: "Installation & Customer Support",
    section: "customer-support",
    services: [routes.installation, routes.technicalSupport, routes.remoteSupport, routes.warranty],
  },
  {
    title: "Maintenance & Machine Reliability",
    section: "maintenance",
    services: [routes.spareParts, routes.preventiveMaintenance, routes.maintenance, routes.calibration],
  },
  {
    title: "Training & Digital Support",
    section: "training",
    services: [routes.training, routes.appSupport],
  },
];
