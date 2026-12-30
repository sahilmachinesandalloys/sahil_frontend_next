export interface DriveOption {
  /** First word of its specifications, e.g. "VFD" for "VFD main motor". */
  id: string;
  label: string;
  title: string;
  speed: { from: number; to: number };
  text: string;
  tone: "blue" | "orange";
}

/** Extra sections of a product page. Every machine with an entry gets the long page. */
export interface ProductDetail {
  structure: {
    title: string;
    image: string;
    imageAlt: string;
    caption: { model: string; text: string };
    /** `x` and `y` are the place of the number on the photo, in percent. */
    parts: { title: string; text: string; x: number; y: number }[];
  };
  drives: { title: string; maxSpeed: number; options: DriveOption[] };
  equipment: { standard: string[]; optional: string[] };
  workpieces: { name: string; text: string; image: string; imageAlt: string }[];
  film: { title: string; text: string; image: string; imageAlt: string; caption: string; playlist: string };
  overhang: { title: string; text: string[]; table: number; max: number; example: number };
  reference: { note: string; rows: [string, string][] };
  faqs: { question: string; answer: string }[];
  closing: string;
}

export const productDetails: Record<string, ProductDetail> = {
  "m0-0-0-0-0": {
    structure: {
      title: "How the ram reaches the workpiece",
      image: "/images/machines/cnc-vtl-5000.jpg",
      imageAlt: "Larger CNC VTL 5000 with the columns, horizontal rail and vertical ram visible",
      caption: { model: "CNC VTL 5000", text: "Larger model shown to illustrate the open structure." },
      parts: [
        {
          title: "Twin-column frame",
          text: "A heavy top beam joins the columns. The cross rail runs on integral column guideways protected by bellows.",
          x: 76,
          y: 20,
        },
        {
          title: "Adjustable cross rail",
          text: "The rail raises and lowers automatically. Set it close to the part to reduce the distance the ram needs to extend into the cut.",
          x: 48,
          y: 49,
        },
        {
          title: "Hydraulically balanced ram",
          text: "A hydraulic counterbalance supports the weight of the precision-ground EN9 ram. For deep bores, check the tool projection as well as the ram stroke.",
          x: 66,
          y: 58,
        },
      ],
    },
    drives: {
      title: "Which drive suits your part?",
      maxSpeed: 160,
      options: [
        {
          id: "VFD",
          label: "Two axes · X and Z",
          title: "VFD main drive",
          speed: { from: 5, to: 40 },
          text: "For turning, facing, grooving and boring when the required cutting speed falls within this range. The table uses a 15 hp AC motor.",
          tone: "blue",
        },
        {
          id: "Servo",
          label: "C-axis ready",
          title: "Servo spindle drive",
          speed: { from: 5, to: 160 },
          text: "For a wider speed range or indexed operations. Start with the 18.5 kW spindle and specify C-axis control and live tooling if the part needs them.",
          tone: "orange",
        },
      ],
    },
    equipment: {
      standard: [
        "Single ram head and 1,000 mm four-jaw chuck",
        "Centralised lubrication and coolant tank",
        "Interlocked control panel and tool kit",
      ],
      optional: [
        "C axis on the servo version, live tooling and milling head",
        "12-position automatic tool changer and tool probe",
        "Side ram head, grinding attachment and chip conveyor",
      ],
    },
    workpieces: [
      {
        name: "Casing",
        text: "Bore a housing and face the joint surface. Check flange clearance, bore depth and clamping points.",
        image: "/images/company/foundry.jpg",
        imageAlt: "Circular cast housing with a machined bore and flange",
      },
      {
        name: "Coupling",
        text: "Turn the register and finish the bore. Specify how much runout is permissible between the two diameters.",
        image: "/images/products/coupling.jpg",
        imageAlt: "Large bored coupling with two machined flanges",
      },
      {
        name: "Flange",
        text: "Face the sealing land and turn the outside diameter. For a bolt circle, specify the hole pattern and depth.",
        image: "/images/industries/flange.jpg",
        imageAlt: "Machined flange with a circular pattern of bolt holes",
      },
      {
        name: "Gear blank",
        text: "Turn the blank, bore and hub faces. Gear teeth require a separate cutting process.",
        image: "/images/products/accessories.jpg",
        imageAlt: "Finished gear with a central bore and machined face",
      },
    ],
    film: {
      title: "See vertical turning in action",
      text: "Explore machining examples from Sahil Machines. For a CNC VTL 1000 demonstration, tell us which component and drive you want to see.",
      image: "/images/machines/cnc-vtl-4000.jpg",
      imageAlt: "CNC VTL 4000 with a large workpiece clamped to its table",
      caption: "CNC VTL 4000 / Workshop view",
      playlist: "https://www.youtube.com/playlist?list=PLpwEpxua12VHnDi3Tdd2mTuYEoOXwug_M",
    },
    overhang: {
      title: "Table size and turning diameter",
      text: [
        "The table holds the part. The turning diameter describes the outermost cut the machine can make. A larger blank may extend beyond the table, so the fixture and jaw positions matter.",
        "Check the clamping plan, loaded weight and clearance around the rotating blank with Engineering before choosing a machine.",
      ],
      table: 1000,
      max: 1500,
      example: 1300,
    },
    reference: {
      note: "Reference configuration from the CNC VTL 1000 brief. Confirm with Engineering before ordering.",
      rows: [
        ["Workholding", "1,000 mm four-jaw chuck"],
        ["Frame", "Twin columns with a heavy-duty top beam"],
        ["Column guideways", "Integral guideways with bellows"],
        ["Cross rail travel", "1,000 or 1,500 mm"],
        ["Cross rail guideways", "Integral or hardened and ground steel with bellows"],
        ["Rail movement", "Automatic lift and lower"],
        ["Ram head", "Single, forged EN9, precision ground"],
        ["Balance", "Hydraulic counterbalance"],
        ["Horizontal travel", "Pending engineering confirmation"],
        ["Feed range", "0.1–1 m/min"],
        ["Controller options", "FANUC 0i-TF Plus or Siemens 828D"],
        ["Optional functions", "Live tooling, milling, rigid tapping and interpolation"],
        ["Tool positions", "12"],
        ["Maximum tool section", "40 mm"],
        ["Maximum tool length", "300 mm"],
        ["Maximum tool weight", "25 kg"],
      ],
    },
    faqs: [
      {
        question: "Can I turn a 1,500 mm component on a 1,000 mm table?",
        answer:
          "The 1,000 mm figure is the table diameter. The stated turning limit is 1,500 mm. To check a particular part, our engineers need the rough blank diameter, jaw positions, fixture dimensions and centre of gravity.",
      },
      {
        question: "How do I check whether my part will fit?",
        answer:
          "Start with the largest diameter before machining. Add the fixture height to the workpiece height and give us the part and fixture weights separately. We will check the mounted assembly, tool clearance and required travel against your chosen configuration.",
      },
      {
        question: "How deep a bore can the ram reach?",
        answer:
          "The vertical ram travel is 600 or 800 mm, depending on configuration. Usable bore depth also depends on the bore diameter, approach clearance, boring bar projection and shoulder position. A section drawing helps us check the full tool path.",
      },
      {
        question: "Which drive should I specify for turning and boring?",
        answer:
          "For two-axis work, check whether the 5–40 rpm VFD range covers your cutting speeds. The servo version reaches 160 rpm and can be specified with a C axis. Share the material, cutting diameter and tool data so we can review speed and torque together.",
      },
      {
        question: "Does the servo version include live tooling?",
        answer:
          "Live tooling is optional. For bolt holes or milled features, include the hole pattern, thread sizes, depths and angular tolerances. Engineering will confirm the C axis, tool drive and controller functions together.",
      },
      {
        question: "Can I choose between FANUC and Siemens?",
        answer:
          "Yes. The listed controls are FANUC 0i-TF Plus and Siemens 828D. Mention the preferred control, programming requirements and any existing tooling when requesting an offer.",
      },
      {
        question: "What comes with the standard machine?",
        answer:
          "Standard equipment includes a single ram head, four-jaw chuck, centralised lubrication, interlocked control panel, coolant tank and tool kit. The quotation identifies the selected drive, controller, attachments and services.",
      },
      {
        question: "How do I get a drawing and foundation layout?",
        answer:
          "Request the general arrangement drawing and foundation layout under Product documents. Include the selected working height and available floor space. Use only the approved drawing for your ordered configuration for foundation work.",
      },
      {
        question: "What information do you need for a quotation?",
        answer:
          "Provide the rough and finished dimensions, material, weight, required operations, tolerances, surface finish and quantity. Include the delivery location and any inspection or training needs. Ask for a secure way to share confidential drawings.",
      },
    ],
    closing: "Discuss your machining requirement",
  },
};
