import { blogs, caseStudies, films, lessons, pressItems, whitepapers, type Resource } from "@/data/resources";
import type { NotesTool } from "@/lib/solutions";
import { routes } from "@/lib/routes";
import type { Article, Quiz } from "@/types/article";
import type { NavLink } from "@/types/navigation";

const news: NavLink = { label: "News & Insights", href: routes.news };
const [setupGuide, briefGuide] = blogs;
const [film] = films;

const linkTo = ({ title, href }: Resource): NavLink => ({ label: title, href });
const range = (label: string, slug: string): NavLink => ({ label, href: `${routes.catalogues}${slug}/` });

const readingNote: NotesTool = {
  kind: "questions",
  title: "Build a reading note",
  fields: [
    { name: "The datum", hint: "Which feature locates the part in the first operation?" },
    { name: "The second setup", hint: "What could move when the component is clamped again?" },
    { name: "The inspection", hint: "Which reading would reveal that change?" },
  ],
};

const blogBase = {
  parents: [news, { label: "Blogs", href: routes.blogs }],
  action: "Read article",
  tool: readingNote,
  contact: "Discuss your application",
  ask: { title: "Apply this method", question: "Which step is limiting your current process?" },
};

/** Blogs, press releases, case studies and whitepapers. */
export const articles: Article[] = [
  {
    ...blogBase,
    resource: briefGuide,
    hero: {
      kind: "steps",
      tone: "cream",
      image: "/images/machines/bg-70.jpg",
      label: "Machine brief",
      steps: ["Workpiece", "Operation", "Acceptance"],
      panel: "amber",
      low: true,
    },
    sections: [
      {
        title: "Define the envelope",
        text: "State the incoming blank size, finished size and maximum mass. Include the fixture in the space and load discussion. A nominal part diameter alone cannot describe the setup.",
      },
      {
        title: "Name the controlling feature",
        text: "Describe which surface must align with which datum, the permitted variation and how the feature will be inspected. Include the material grade and incoming condition.",
      },
      {
        title: "Describe a normal shift",
        text: "Give the batch size, part mix, available handling equipment and changeover frequency. Separate current requirements from possible future work.",
      },
    ],
    worksheet: {
      label: "Download enquiry worksheet · TXT",
      fields: [
        "Part and blank dimensions",
        "Material and mass",
        "Operations and critical features",
        "Inspection method",
        "Batch size and shifts",
        "Available space and handling equipment",
      ],
    },
    machine: { id: "m0-0-0-2-0" },
    more: [range("Turning Machines", "turning-machines"), linkTo(setupGuide), linkTo(whitepapers[0])],
  },
  {
    ...blogBase,
    resource: setupGuide,
    hero: { kind: "photo", tone: "cream", image: "/images/industries/flange.jpg", wide: true },
    points: ["Locate the bore", "Reference the bolt circle", "Compare the setups"],
    sections: [
      {
        title: "Start with the drawing",
        text: "Identify the surface that sets the seating plane and the feature that locates the bolt circle. The part may look symmetrical while its inspection requirements depend on a very specific orientation.",
      },
      {
        title: "Compare the routes",
        text: "A turn mill may allow both operations in one clamping if tool access, indexing and fixture clearance permit. Separate machines can share work across stations, but the second fixture must locate the same references again.",
      },
      {
        title: "Check the economics",
        text: "Record handling, alignment, setup, inspection and queue time alongside time in cut. For small batches, a short cut may hide a long changeover. For repeat work, a second station may ease a bottleneck.",
      },
    ],
    table: {
      columns: ["Route", "What to check"],
      rows: [
        ["One clamping", "Tool reach and clearance"],
        ["Two stations", "Relocation and inspection time"],
      ],
    },
    faq: {
      question: "Is one setup always quicker?",
      answer:
        "No. Compare elapsed time per accepted part, including handling, inspection and waiting time at both machines.",
    },
    machine: { id: "m3-0-0-4-0" },
    more: [linkTo(film), range("Turn Mill Machines", "turn-mill-machines"), linkTo(briefGuide)],
  },
  {
    resource: pressItems[0],
    parents: [news, { label: "Press", href: routes.press }],
    hero: { kind: "photo", tone: "cream", image: "/images/home/plant.jpg", wide: true, shadow: true },
    action: "Read release",
    tool: {
      kind: "notes",
      title: "Prepare a media request",
      fields: [
        { name: "Publication", hint: "Title or channel" },
        { name: "What you need", hint: "Fact check, quote or image" },
        { name: "Deadline", hint: "Date and time zone" },
      ],
    },
    sections: [
      {
        title: "Company profile",
        text: "Sahil Machines is an Indian machine tool manufacturer. Its range covers turning, milling, boring, turn mill and railway machines, as well as industrial castings.",
      },
      {
        title: "For publication",
        text: "Please identify the publication, edition, deadline and the specific machine in your request. For photography, include the proposed caption, format and intended distribution.",
      },
      {
        title: "Editorial enquiries",
        text: "Confirm specifications for the exact machine configuration and obtain image clearance before publication. This profile is background material for editors.",
      },
    ],
    contact: "Contact the media team",
    more: [
      { label: "Company", href: routes.company },
      { label: "Media Centre", href: routes.mediaCentre },
      { label: "Events", href: routes.events },
    ],
    ask: { title: "Press enquiry", question: "Which announcement or fact needs confirmation?" },
  },
  {
    resource: caseStudies[0],
    parents: [news, { label: "Case Studies", href: routes.caseStudies }],
    hero: {
      kind: "steps",
      tone: "cream",
      flip: true,
      photo: "wide",
      image: "/images/company/foundry.jpg",
      label: "Housing study",
      steps: ["Locate the casting", "Rough the bore", "Check alignment"],
      panel: "amber",
      low: true,
    },
    action: "See the application",
    tool: {
      kind: "questions",
      title: "Check a similar casting",
      fields: [
        { name: "Location", hint: "Which casting pads will be used as the initial datum?" },
        { name: "Restraint", hint: "Which clamps could distort a thin wall?" },
        { name: "Verification", hint: "How will the relationship between the bores be measured?" },
      ],
    },
    sections: [
      {
        title: "The challenge",
        text: "The bearing seats lie on opposite walls. A transfer between two fixtures introduces another opportunity for their reference positions to change.",
      },
      {
        title: "The decision",
        text: "Assess a horizontal boring machine against the part envelope, tool reach and access to both walls. Check where the housing can be supported without obstructing the tool or distorting a thin wall.",
      },
      {
        title: "The trial",
        text: "Compare single-location and repositioned approaches using the same incoming casting condition. Inspect seat diameter and alignment independently against the drawing. Record results after the part is released.",
      },
      {
        title: "What would prove the case?",
        text: "A repeat trial, signed inspection records and setup-time observations would support a recommendation. This example contains no customer performance claims.",
      },
    ],
    machine: { id: "m2-0-0-1-0" },
    contact: "Discuss your application",
    more: [range("Boring Machines", "boring-machines"), linkTo(setupGuide), linkTo(briefGuide)],
    ask: { title: "Review a similar job", question: "Which datum and feature govern your setup?" },
  },
  {
    resource: whitepapers[0],
    parents: [news, { label: "Whitepapers", href: routes.whitepapers }],
    hero: {
      kind: "steps",
      tone: "cream",
      image: "/images/menu/boring.jpg",
      label: "Measurement protocol",
      steps: ["Measure in place", "Relocate the part", "Compare readings"],
      panel: "amber",
      ruler: true,
    },
    action: "Read the paper",
    tool: {
      kind: "calculator",
      title: "Compare two readings",
      labels: ["First reading (mm)", "Second reading (mm)"],
      resultLabel: "Difference (µm)",
      formula: "microns",
      example: [25.003, 25.009],
      note: "Example inputs. Confirm against the actual process.",
    },
    sections: [
      {
        title: "Research question",
        text: "When a large workpiece is removed and relocated, how consistently does its reference surface return to the same position?",
      },
      {
        title: "Method",
        text: "Identify the datum, inspection positions, measuring instrument and environmental conditions. With an unchanged setup, collect repeated readings to establish the measurement baseline. Repeat after independent setups under comparable conditions.",
      },
      {
        title: "Interpretation",
        text: "Plot each reading relative to the same reference. Check the spread and any directional trend separately. If the baseline spread is similar to the relocation spread, investigate the measurement method before attributing variation to the fixture.",
      },
      {
        title: "Scope and limitations",
        text: "This is a method preview. No trial data or measured results are presented. Use the controlled component drawing, fixture plan and instrument calibration record when preparing a trial.",
      },
    ],
    worksheet: {
      label: "Download trial sheet · TXT",
      fields: [
        "Part, revision and datum",
        "Instrument and calibration record",
        "Location and conditions",
        "Baseline readings with units",
        "Readings after each relocation",
        "Interpretation and review",
      ],
    },
    machine: { id: "m1-0-0-2-0" },
    contact: "Request technical paper",
    more: [range("Milling Machines", "milling-machines"), linkTo(setupGuide), linkTo(briefGuide)],
    ask: { title: "Discuss the paper", question: "Which measurement would you like to reproduce?" },
  },
];

interface Lesson extends Pick<Article, "sections" | "machine"> {
  /** Address of the lesson. */
  href: string;
  image: string;
  label: string;
  steps: string[];
  quiz: Quiz;
}

const lessonContent: Lesson[] = [
  {
    href: routes.verticalTurningLesson,
    image: "/images/menu/ring.jpg",
    label: "Vertical turning",
    steps: ["Table", "Ram", "Workpiece"],
    sections: [
      {
        title: "Understanding the axes",
        text: "The tool moves radially to change its distance from the centreline and vertically to move along the axis of rotation. A radial pass across an end surface is called facing.",
        drawing: "vertical-turning",
      },
      {
        title: "Why orientation matters",
        text: "A large ring can rest on horizontal supports while it is located. Support, clamping and balance still depend on the workpiece and fixture.",
      },
      {
        title: "Reading a machine range",
        text: "Table diameter, maximum turning diameter and workpiece height describe different boundaries. Check the actual combination with tooling and workholding included.",
      },
    ],
    quiz: {
      question: "Which part normally rotates during vertical turning?",
      options: ["The cutting insert", "The workpiece", "The column"],
      answer: "The workpiece",
      reason: "The table carries the workpiece around the vertical spindle axis.",
    },
    machine: { id: "m0-0-0-2-0" },
  },
  {
    href: routes.drillingLesson,
    image: "/images/menu/boring.jpg",
    label: "Hole making",
    steps: ["Drilling", "Boring"],
    sections: [
      {
        title: "The starting condition",
        text: "A pilot hole, a cast opening or an existing bore provides space for a boring tool. The difference lies in the operation, even when the same machine can perform both.",
      },
      {
        title: "What the drawing controls",
        text: "Diameter, depth, position and surface texture are separate requirements. A hole can have the correct diameter yet be off centre.",
      },
      {
        title: "What to inspect",
        text: "Record the feature in relation to its specified datums. Consider the measuring method, access and depth before comparing two different processes.",
      },
    ],
    quiz: {
      question: "Which operation needs an existing opening?",
      options: ["Drilling", "Boring"],
      answer: "Boring",
      reason: "Boring cuts material from the wall of an existing opening.",
    },
    machine: { id: "m2-0-0-1-0" },
  },
  {
    href: routes.anglePlateLesson,
    image: "/images/resources/angle-plates.jpg",
    label: "Workholding",
    steps: ["Base", "Upright", "Datum"],
    sections: [
      {
        title: "Two reference faces",
        text: "The base rests on a supporting surface. The upright face offers a reference for a part that must be presented from the side.",
      },
      {
        title: "Where it fits",
        text: "A housing may need a side face presented to a spindle. An angle plate can form part of the fixture when its faces, mounting arrangement and load rating suit the job.",
      },
      {
        title: "Limits of the reference",
        text: "The relationship between the faces is only one part of the setup. Contact condition, clamping forces and the supporting table also affect alignment.",
      },
    ],
    quiz: {
      question: "What is the nominal angle between the reference faces?",
      options: ["45°", "90°", "180°"],
      answer: "90°",
      reason: "The base and upright face form a right angle.",
    },
    machine: { id: "m5-0-0-0-0", name: "AP Cast Iron Angle Plate" },
  },
  {
    href: routes.wheelProfileLesson,
    image: "/images/industries/railways.jpg",
    label: "Wheel geometry",
    steps: ["Tread", "Flange"],
    sections: [
      {
        title: "Tread and flange",
        text: "The tread is the rolling surface. The flange forms a raised edge on the inside of the wheel. Both belong to the same controlled contour.",
      },
      {
        title: "Reprofiling",
        text: "A wheel lathe can restore the specified contour by removing material. The permitted dimensions and inspection criteria come from the applicable railway authority and maintenance documentation.",
      },
    ],
    quiz: {
      question: "Which term describes the rolling surface?",
      options: ["Tread", "Hub", "Axle"],
      answer: "Tread",
      reason: "The tread rolls against the rail.",
    },
    machine: { id: "m4-0-0-0-0", name: "SWL Series CNC Surface Wheel Lathes" },
  },
];

const lessonTool: NotesTool = {
  kind: "questions",
  title: "Check your understanding",
  fields: [
    { name: "Describe the motion", hint: "Which part moves and which element holds the tool?" },
    { name: "Check the setup", hint: "Which dimension or support condition controls the choice?" },
    { name: "Explain the result", hint: "How would you verify the finished feature?" },
  ],
};

/** Lessons of the CNC Academy. */
export const lessonArticles: Article[] = lessonContent.map(({ href, image, label, steps, ...content }) => ({
  ...content,
  resource: lessons.find((lesson) => lesson.href === href)!,
  parents: [
    { label: "CNC Academy", href: routes.academy },
    { label: "CNC Knowledge", href: routes.technicalArticles },
  ],
  hero: { kind: "steps", tone: "sky", photo: "wide", image, label, steps, panel: "blue", wide: true, low: true },
  action: "Start reading",
  tool: lessonTool,
  contact: "Ask an engineer",
  more: [
    ...lessons.filter((lesson) => lesson.href !== href).map(linkTo),
    { label: "Training with Sahil", href: routes.training },
  ],
  ask: {
    title: "Test your understanding",
    question: "Which detail should you confirm before selecting the machine?",
  },
}));
