import { routes } from "@/lib/routes";
import { worksChapters, worksTiles } from "@/data/works";
import type { CompanyTopic } from "@/types/company";

const castings = "/products/machines/ci-castings/";

/** Company pages that share one layout. Each has its own banner and its own tool under the banner. */
export const companyTopics: CompanyTopic[] = [
  {
    name: "Manufacturing",
    href: routes.manufacturing,
    summary: "Follow a machine tool from its structural components to the checks that matter at handover.",
    action: { label: "Foundry", href: routes.foundry },
    hero: { kind: "tiles", tone: "navy", photo: "wide", tiles: worksTiles },
    tool: {
      kind: "story",
      eyebrow: "Sahil Machines / Batala",
      title: "Inside the Batala works",
      chapters: worksChapters,
    },
    ask: { title: "Plan a factory visit", question: "Which operation or inspection should the visit cover?" },
    focus: {
      title: "Inside a machine build",
      image: "/images/home/plant.jpg",
      imageAlt: "Machine tool manufacturing",
      heading: "From foundation to function",
      text: "The size and weight of a component influence every part of the machine, from the supporting structure to the fixture and working clearances.",
      cta: "Discuss a machine build",
    },
    discussTitle: "The manufacturing sequence",
    discuss: [
      {
        title: "Structure",
        text: "Discuss the casting, mounting faces and reference surfaces that support the machine.",
      },
      {
        title: "Machining and assembly",
        text: "Review how guideways, moving axes and the spindle relate to the workpiece.",
      },
      {
        title: "Acceptance",
        text: "Agree on geometry checks and cutting trials for the ordered configuration.",
      },
    ],
    further: [
      { label: "Foundry", href: routes.foundry },
      { label: "Research & Development", href: routes.research },
      { label: "Quality", href: routes.quality },
    ],
  },
  {
    name: "Foundry",
    href: routes.foundry,
    summary: "Start with the casting drawing, material grade and the surfaces that will be machined.",
    action: { label: "Explore industrial castings", href: castings },
    hero: {
      kind: "caption",
      tone: "navy",
      image: "/images/company/foundry.jpg",
      label: "From mould to machining",
      caption: "Casting review",
      wide: true,
      bar: true,
      ruler: true,
    },
    tool: {
      kind: "calculator",
      title: "Estimate a solid rectangular blank",
      labels: ["Volume (litres)", "Density (kg/L)"],
      resultLabel: "Approximate mass (kg)",
      formula: "product",
      example: [120, 7.2],
      note: "Illustration only. Use actual volume for hollow or ribbed parts.",
    },
    ask: { title: "Casting review", question: "What is the casting weight and required material grade?" },
    focus: {
      title: "Industrial castings",
      image: "/images/products/castings.jpg",
      imageAlt: "Industrial casting",
      whole: true,
      heading: "Define the casting envelope",
      text: "A finished component drawing and a casting drawing serve different purposes. Identify the surfaces that need machining allowance and the features that must be supplied as cast.",
      cta: "Discuss a casting",
    },
    discuss: [
      { title: "Drawing review", text: "Provide revision, approximate size, weight and reference datums." },
      { title: "Material and quantity", text: "Specify the grade, applicable standard and batch requirement." },
      {
        title: "Inspection plan",
        text: "Identify critical features, report requirements and the condition at delivery.",
      },
    ],
    further: [
      { label: "Manufacturing", href: routes.manufacturing },
      { label: "Quality", href: routes.quality },
      { label: "Vendor Registration", href: routes.vendorRegistration },
    ],
  },
  {
    name: "Research & Development",
    href: routes.research,
    summary: "Bring the workpiece, its tolerances and the challenge in your current process to an engineering review.",
    action: { label: "Application Engineering", href: routes.applicationEngineering },
    hero: {
      kind: "steps",
      tone: "warm",
      flip: true,
      photo: "wide",
      shadow: true,
      image: "/images/menu/gear.jpg",
      label: "Development process",
      steps: ["Define the problem", "Trial the cut", "Inspect the result"],
    },
    tool: {
      kind: "notes",
      title: "Frame a development question",
      fields: [
        { name: "Current method", hint: "Existing setup or machine" },
        { name: "Unresolved constraint", hint: "Feature that limits production" },
        { name: "Trial target", hint: "Evidence of improvement" },
      ],
    },
    ask: {
      title: "Discuss development",
      question: "Which machining feature is outside your present capability?",
    },
    focus: {
      title: "Application development",
      image: "/images/menu/shaft.jpg",
      imageAlt: "Machine tool manufacturing",
      heading: "Start at the cutting edge",
      text: "Tool reach, access and the way a component is held can decide whether a feature can be machined in a single setup.",
      cta: "Engineering Enquiry",
    },
    discuss: [
      { title: "Define the problem", text: "Identify the operation, material and hardest feature to reach." },
      {
        title: "Review alternatives",
        text: "Compare machine layouts, workholding and tool access against the drawing.",
      },
      {
        title: "Agree on a trial",
        text: "Define the test part and how the result will be measured before commissioning a trial.",
      },
    ],
    further: [
      { label: "Application Engineering", href: routes.applicationEngineering },
      { label: "Tooling & Workholding", href: routes.tooling },
      { label: "Business & Technology Collaboration", href: routes.collaboration },
    ],
  },
  {
    name: "Quality",
    href: routes.quality,
    summary:
      "Agree on what will be measured, how it will be checked and what your acceptance documents should contain.",
    action: { label: "Certifications", href: routes.certifications },
    hero: {
      kind: "steps",
      tone: "warm",
      low: true,
      image: "/images/menu/boring.jpg",
      label: "Inspection plan",
      steps: ["Identify datums", "Set acceptance criteria", "Record results"],
    },
    tool: {
      kind: "questions",
      title: "Build an inspection plan",
      fields: [
        { name: "Geometry", hint: "Which surfaces and axes form the reference?" },
        { name: "Positioning", hint: "Which axis, test length and method apply?" },
        { name: "Component test", hint: "Which feature and tolerance should be demonstrated?" },
      ],
    },
    ask: { title: "Inspection request", question: "Which datum and measurement method apply?" },
    focus: {
      title: "Planning acceptance",
      image: "/images/menu/machine.jpg",
      imageAlt: "Machine tool manufacturing",
      heading: "Machine geometry and part quality",
      text: "Axis positioning and finished part dimensions answer different questions. A cutting trial also depends on the workpiece, tool, fixture and machining conditions.",
      cta: "Discuss inspection requirements",
    },
    discuss: [
      { title: "Machine checks", text: "Identify the axes, reference positions and test conditions." },
      {
        title: "Part inspection",
        text: "Agree on the features, tolerances and measurement method for a test piece.",
      },
      {
        title: "Handover records",
        text: "Confirm which inspection reports and acceptance records belong in the order.",
      },
    ],
    further: [
      { label: "Certifications", href: routes.certifications },
      { label: "Laser Calibration & Machine Alignment", href: routes.calibration },
      { label: "Installation & Commissioning", href: routes.installation },
    ],
  },
  {
    name: "Sustainability",
    href: routes.sustainability,
    summary: "Consider energy, material use and service life when planning a machine investment.",
    action: { label: "Energy-Efficient Manufacturing", href: routes.energyEfficient },
    hero: {
      kind: "caption",
      tone: "warm",
      flip: true,
      image: "/images/industries/energy.jpg",
      label: "Resource use",
      caption: "Production and ownership",
      ruler: true,
    },
    tool: {
      kind: "calculator",
      title: "Compare measured energy per part",
      labels: ["Measured energy (kWh)", "Accepted components"],
      resultLabel: "Energy per good part (kWh)",
      formula: "ratio",
      example: [96, 32],
      note: "Example inputs. Confirm against the actual process.",
    },
    ask: { title: "Request project data", question: "Which resource or energy measurement is required?" },
    focus: {
      title: "Resource use on the shop floor",
      image: "/images/menu/turn.jpg",
      imageAlt: "Machine tool manufacturing",
      heading: "Measure the whole process",
      text: "Power drawn during a cut is only part of the picture. Compare energy per accepted part across a representative production cycle, including idle time and auxiliaries.",
      cta: "Discuss resource use",
    },
    discuss: [
      { title: "Energy", text: "Define the duty cycle and the equipment included in your measurement." },
      { title: "Material", text: "Include allowances, rejected parts and rework in the comparison." },
      { title: "Machine life", text: "Review maintenance needs and replacement parts before a production change." },
    ],
    further: [
      { label: "Energy-Efficient Manufacturing", href: routes.energyEfficient },
      { label: "Preventive Maintenance", href: routes.preventiveMaintenance },
      { label: "Genuine Spare Parts", href: routes.spareParts },
    ],
  },
  {
    name: "CSR",
    href: routes.csr,
    enquiryHref: routes.collaborationEnquiry,
    summary:
      "Connect with Sahil Machines about education, practical skills and community initiatives in and around Batala.",
    action: { label: "CNC Academy", href: routes.academy },
    hero: {
      kind: "caption",
      tone: "warm",
      flip: true,
      wide: true,
      bar: true,
      image: "/images/industries/precision-parts.jpg",
      label: "Community and skills",
      caption: "Education",
    },
    tool: {
      kind: "tiles",
      eyebrow: "Quick access",
      title: "Explore technical education",
      items: [
        { label: "CNC Academy", href: routes.academy, image: "/images/menu/gear.jpg", cover: true },
        { label: "Workshop training", href: routes.training, image: "/images/menu/machine.jpg", cover: true },
        { label: "Institute collaboration", href: routes.collaboration, image: "/images/menu/plant.jpg", cover: true },
      ],
    },
    ask: {
      title: "Community programmes",
      question: "Which training needs or facilities would you like to discuss?",
    },
    focus: {
      title: "Corporate social responsibility",
      image: "/images/menu/machine.jpg",
      imageAlt: "Machine tool manufacturing",
      heading: "Propose a local initiative",
      text: "Tell us about your organisation, the people you work with and the practical outcome you want to achieve. Our team can assess whether the proposal fits.",
      cta: "Discuss a community initiative",
    },
    discuss: [
      { title: "Community", text: "Describe the location, participants and local need." },
      { title: "Project", text: "Outline the activity, dates and arrangements for participant safety." },
      {
        title: "Involvement",
        text: "Identify the contribution you are seeking and how the outcome would be evaluated.",
      },
    ],
    further: [
      { label: "CNC Academy", href: routes.academy },
      { label: "CNC Operator & Maintenance Training", href: routes.training },
      { label: "Business & Technology Collaboration", href: routes.collaboration },
    ],
  },
  {
    name: "Technology Partners",
    href: routes.technologyPartners,
    summary: "Discuss control systems, measurement and automation interfaces for the machine you are considering.",
    action: { label: "CNC Control & Technology Integration", href: routes.controlIntegration },
    hero: {
      kind: "steps",
      tone: "warm",
      shadow: true,
      image: "/images/menu/gear.jpg",
      label: "Machine systems",
      steps: ["Controls", "Drives", "Tooling"],
    },
    tool: {
      kind: "notes",
      title: "Specify the preferred equipment",
      fields: [
        { name: "Controller", hint: "Family and version" },
        { name: "Drive or feedback", hint: "Interface or encoder" },
        { name: "Plant preference", hint: "Required make or standard" },
      ],
    },
    ask: {
      title: "Controller and component options",
      question: "What is the required controller or bought-out component?",
    },
    focus: {
      title: "Technology integration",
      image: "/images/menu/boring.jpg",
      imageAlt: "Machine tool manufacturing",
      heading: "Specify the interface",
      text: "A control preference can affect drives, programming, measurement and support. Confirm the complete combination for the exact machine and region before ordering.",
      cta: "Discuss technology requirements",
    },
    discuss: [
      {
        title: "Control system",
        text: "Share the controller family, software requirements and existing plant standards.",
      },
      { title: "Measurement", text: "Identify the features to measure and any probing or reporting requirements." },
      { title: "Automation", text: "Describe the loading sequence, component variation and line interfaces." },
    ],
    further: [
      { label: "CNC Control & Technology Integration", href: routes.controlIntegration },
      { label: "Business & Technology Collaboration", href: routes.collaboration },
      { label: "Vendor Registration", href: routes.vendorRegistration },
    ],
  },
  {
    name: "Why Sahil Machines",
    href: routes.whySahil,
    summary: "Evaluate the machine, its proposed configuration and the support behind it before you invest.",
    action: { label: "Products", href: routes.products },
    hero: {
      kind: "tiles",
      tone: "navy",
      photo: "wide",
      tiles: [
        { title: "Application engineering", href: routes.solutions, image: "/images/menu/gear.jpg" },
        { title: "Manufacturing", href: routes.manufacturing, image: "/images/home/hero-manufacturing.jpg" },
        { title: "CARE", href: routes.care, image: "/images/menu/shaft.jpg" },
      ],
    },
    tool: {
      kind: "story",
      eyebrow: "Sahil Machines / Batala",
      title: "Evaluate a machine supplier",
      chapters: [
        {
          title: "Capability",
          text: "Review a process comparable to the proposed job.",
          image: "/images/menu/gear.jpg",
          link: { label: "Case Studies", href: routes.caseStudies },
        },
        {
          title: "Verification",
          text: "Ask which test records will be supplied.",
          image: "/images/menu/boring.jpg",
          link: { label: "Quality", href: routes.quality },
        },
        {
          title: "After-sales",
          text: "Establish responsibility for installation, spares and training.",
          image: "/images/home/plant.jpg",
          link: { label: "CARE", href: routes.care },
        },
      ],
    },
    ask: {
      title: "Supplier assessment",
      question: "What evidence do you require during supplier evaluation?",
    },
    focus: {
      title: "A direct line to the manufacturer",
      image: "/images/home/plant.jpg",
      imageAlt: "Machine tool manufacturing",
      heading: "Built in Batala, Punjab",
      text: "Sahil Machines has its manufacturing base and headquarters in India. Our SURAJ range and CARE services give buyers a single starting point for a machine project and its ongoing support.",
      cta: "Engineering Enquiry",
    },
    discuss: [
      {
        title: "Choose by application",
        text: "Match the component, setup and required operations to a machine family.",
      },
      {
        title: "Agree on evidence",
        text: "Define the workpiece trial, inspection plan and documentation you need.",
      },
      {
        title: "Plan for ownership",
        text: "Set out installation, training and service requirements with the machine order.",
      },
    ],
    further: [
      { label: "Products", href: routes.products },
      { label: "Quality", href: routes.quality },
      { label: "CARE", href: routes.care },
    ],
  },
];
