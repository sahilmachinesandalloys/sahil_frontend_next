import type { NavSection } from "@/types/navigation";

/** Mega menu content. Products is built from catalogue.json instead. */
export const navSections: NavSection[] = [
  {
    title: "Industries",
    href: "/industries/",
    overview: "All industries",
    image: "/images/menu/gear.jpg",
    groups: [
      {
        title: "Transportation & Mobility",
        links: [
          { label: "Railways", href: "/industries/railways/", image: "/images/menu/rail.jpg" },
          { label: "Automotive", href: "/industries/automotive/", image: "/images/menu/gear.jpg" },
          {
            label: "Marine & Shipbuilding",
            href: "/industries/marine-and-shipbuilding/",
            image: "/images/menu/heavy.jpg",
          },
        ],
      },
      {
        title: "Energy & Process",
        links: [
          { label: "Oil & Gas", href: "/industries/oil-and-gas/", image: "/images/menu/oil.jpg" },
          {
            label: "Thermal & Hydropower",
            href: "/industries/thermal-and-hydropower/",
            image: "/images/menu/heavy.jpg",
          },
          { label: "Renewable Energy", href: "/industries/renewable-energy/", image: "/images/menu/ring.jpg" },
          { label: "Pumps & Valves", href: "/industries/pumps-and-valves/", image: "/images/menu/ring.jpg" },
          {
            label: "Electrical & Transformer Manufacturing",
            href: "/industries/electrical-and-transformer-manufacturing/",
            image: "/images/menu/machine.jpg",
          },
        ],
      },
      {
        title: "Industrial Manufacturing",
        links: [
          { label: "General Engineering", href: "/industries/general-engineering/", image: "/images/menu/turn.jpg" },
          { label: "Die & Mould", href: "/industries/die-and-mould/", image: "/images/menu/shaft.jpg" },
          { label: "Forging & Foundry", href: "/industries/forging-and-foundry/", image: "/images/menu/ring.jpg" },
          { label: "Steel & Metallurgy", href: "/industries/steel-and-metallurgy/", image: "/images/menu/heavy.jpg" },
          {
            label: "Heavy & Capital Equipment",
            href: "/industries/heavy-and-capital-equipment/",
            image: "/images/menu/plant.jpg",
          },
          {
            label: "Industrial Gearboxes & Transmission",
            href: "/industries/industrial-gearboxes-and-transmission/",
            image: "/images/menu/gear.jpg",
          },
        ],
      },
      {
        title: "Infrastructure & Equipment",
        links: [
          { label: "Agriculture", href: "/industries/agriculture/", image: "/images/menu/turn.jpg" },
          {
            label: "Infrastructure & Construction",
            href: "/industries/infrastructure-and-construction/",
            image: "/images/menu/heavy.jpg",
          },
          {
            label: "Mining & Earthmoving",
            href: "/industries/mining-and-earthmoving/",
            image: "/images/menu/heavy.jpg",
          },
        ],
      },
      {
        title: "Education & Research",
        links: [
          {
            label: "Education & Technical Institutions",
            href: "/industries/education-and-technical-institutions/",
            image: "/images/menu/machine.jpg",
          },
        ],
      },
    ],
  },
  {
    title: "Solutions",
    href: "/solutions/",
    overview: "All solutions",
    image: "/images/menu/shaft.jpg",
    groups: [
      {
        title: "Machine & Application",
        links: [
          {
            label: "Customized Machine Tool Solutions",
            href: "/solutions/customized-machine-tool/",
            image: "/images/menu/machine.jpg",
          },
          {
            label: "Heavy-Duty Machining Solutions",
            href: "/solutions/heavy-duty-machining/",
            image: "/images/menu/heavy.jpg",
          },
          {
            label: "Precision Machining Solutions",
            href: "/solutions/precision-machining/",
            image: "/images/menu/gear.jpg",
          },
          {
            label: "Process Integration & Multitasking",
            href: "/solutions/process-integration-and-multitasking/",
            image: "/images/menu/ring.jpg",
          },
          {
            label: "5-Axis Machining Solutions",
            href: "/solutions/5-axis-machining/",
            image: "/images/menu/shaft.jpg",
          },
          {
            label: "Special Purpose Machines",
            href: "/solutions/special-purpose-machines/",
            image: "/images/menu/rail.jpg",
          },
        ],
      },
      {
        title: "Engineering & Manufacturing",
        links: [
          {
            label: "Turnkey Manufacturing Solutions",
            href: "/solutions/turnkey-manufacturing/",
            image: "/images/menu/plant.jpg",
          },
          {
            label: "Application Engineering",
            href: "/solutions/application-engineering/",
            image: "/images/menu/turn.jpg",
          },
          {
            label: "Tooling & Workholding",
            href: "/solutions/tooling-and-workholding/",
            image: "/images/menu/ring.jpg",
          },
          {
            label: "Productivity & Process Optimization",
            href: "/solutions/productivity-and-process-optimization/",
            image: "/images/menu/turn.jpg",
          },
          {
            label: "Energy-Efficient Solutions",
            href: "/solutions/energy-efficient/",
            image: "/images/menu/plant.jpg",
          },
        ],
      },
      {
        title: "Automation & Technology",
        links: [
          {
            label: "Automation & Robotic Integration",
            href: "/solutions/automation-and-robotic-integration/",
            image: "/images/menu/plant.jpg",
          },
          {
            label: "Digital Manufacturing & Industry 4.0",
            href: "/solutions/digital-manufacturing-and-industry-4-0/",
            image: "/images/menu/machine.jpg",
          },
          {
            label: "CNC Control & Technology Integration",
            href: "/solutions/cnc-control-and-technology-integration/",
            image: "/images/menu/machine.jpg",
          },
        ],
      },
    ],
  },
  {
    title: "Company",
    href: "/company/",
    overview: "Company overview",
    image: "/images/menu/plant.jpg",
    groups: [
      {
        title: "Corporate",
        links: [
          { label: "Company overview", href: "/company/", image: "/images/menu/plant.jpg" },
          { label: "About Us", href: "/company/about/", image: "/images/menu/machine.jpg" },
          { label: "History", href: "/company/history/", image: "/images/menu/plant.jpg" },
          { label: "Leadership", href: "/company/leadership/", image: "/images/menu/plant.jpg" },
          {
            label: "Vision, Mission & Values",
            href: "/company/vision-mission-values/",
            image: "/images/menu/shaft.jpg",
          },
        ],
      },
      {
        title: "Capabilities",
        links: [
          { label: "Manufacturing", href: "/company/manufacturing/", image: "/images/menu/machine.jpg" },
          { label: "Foundry", href: "/company/foundry/", image: "/images/menu/plant.jpg" },
          {
            label: "Research & Development",
            href: "/company/research-and-development/",
            image: "/images/menu/boring.jpg",
          },
          { label: "Quality", href: "/company/quality/", image: "/images/menu/ring.jpg" },
          { label: "Certifications", href: "/company/certifications/", image: "/images/menu/machine.jpg" },
          { label: "Make in India", href: "/make-in-india/", image: "/images/menu/plant.jpg" },
        ],
      },
      {
        title: "Company Information",
        links: [
          { label: "Global Presence", href: "/company/global-presence/", image: "/images/menu/plant.jpg" },
          { label: "Sustainability", href: "/company/sustainability/", image: "/images/menu/gear.jpg" },
          { label: "CSR", href: "/company/csr/", image: "/images/menu/plant.jpg" },
          { label: "Technology Partners", href: "/company/technology-partners/", image: "/images/menu/gear.jpg" },
          { label: "Careers", href: "/company/careers/", image: "/images/menu/machine.jpg" },
          { label: "Why Sahil Machines", href: "/company/why-sahil-machines/", image: "/images/menu/turn.jpg" },
          { label: "Digital Platforms", href: "/company/digital-platforms/", image: "/images/menu/machine.jpg" },
        ],
      },
    ],
  },
  {
    title: "Resources",
    href: "/resources/media-centre/",
    overview: "Media Centre",
    image: "/images/menu/ring.jpg",
    groups: [
      {
        title: "Media Centre",
        links: [
          { label: "Media Centre", href: "/resources/media-centre/", image: "/images/menu/machine.jpg" },
          { label: "Catalogues & Brochures", href: "/resources/catalogues/", image: "/images/menu/plant.jpg" },
          { label: "Videos", href: "/resources/videos/", image: "/images/menu/shaft.jpg" },
          { label: "Events", href: "/resources/events/", image: "/images/menu/plant.jpg" },
        ],
      },
      {
        title: "News & Insights",
        links: [
          { label: "News & Insights", href: "/resources/news/", image: "/images/menu/ring.jpg" },
          { label: "Blogs", href: "/resources/blogs/", image: "/images/menu/ring.jpg" },
          { label: "Press Releases", href: "/resources/press/", image: "/images/menu/plant.jpg" },
          { label: "Case Studies", href: "/resources/case-studies/", image: "/images/menu/gear.jpg" },
          { label: "Whitepapers", href: "/resources/whitepapers/", image: "/images/menu/turn.jpg" },
        ],
      },
      {
        title: "CNC Academy",
        links: [
          { label: "CNC Academy", href: "/resources/cnc-academy/", image: "/images/menu/shaft.jpg" },
          { label: "Technical articles", href: "/resources/cnc-academy/articles/", image: "/images/menu/turn.jpg" },
          {
            label: "Machining processes",
            href: "/resources/cnc-academy/articles/?group=processes",
            image: "/images/menu/turn.jpg",
          },
          {
            label: "Applications",
            href: "/resources/cnc-academy/articles/?group=applications",
            image: "/images/menu/rail.jpg",
          },
        ],
      },
      {
        title: "Digital resources",
        links: [
          { label: "Engineering calculators", href: "/tools/calculators/", image: "/images/menu/shaft.jpg" },
          { label: "Global Markets", href: "/global-markets/", image: "/images/menu/plant.jpg" },
          { label: "Sahil CNC app", href: "/care/app-and-digital-support/", image: "/images/menu/machine.jpg" },
          { label: "Site map", href: "/site-map/", image: "/images/menu/ring.jpg" },
        ],
      },
    ],
  },
  {
    title: "CARE",
    href: "/care/",
    overview: "CARE overview",
    image: "/images/menu/machine.jpg",
    groups: [
      {
        title: "Customer Support",
        links: [
          {
            label: "Installation & Commissioning",
            href: "/care/installation-and-commissioning/",
            image: "/images/menu/plant.jpg",
          },
          {
            label: "Service & Technical Support",
            href: "/care/service-and-technical-support/",
            image: "/images/menu/machine.jpg",
          },
          { label: "Genuine Spare Parts", href: "/care/genuine-spare-parts/", image: "/images/menu/gear.jpg" },
          { label: "Preventive Maintenance", href: "/care/preventive-maintenance/", image: "/images/menu/boring.jpg" },
          {
            label: "Annual Maintenance Contracts",
            href: "/care/annual-maintenance-contracts/",
            image: "/images/menu/plant.jpg",
          },
        ],
      },
      {
        title: "Technical Services",
        links: [
          {
            label: "Laser Calibration & Machine Alignment",
            href: "/care/laser-calibration-and-machine-alignment/",
            image: "/images/menu/shaft.jpg",
          },
          {
            label: "CNC Operator & Maintenance Training",
            href: "/care/cnc-operator-and-maintenance-training/",
            image: "/images/menu/turn.jpg",
          },
          {
            label: "Remote Technical Support",
            href: "/care/remote-technical-support/",
            image: "/images/menu/machine.jpg",
          },
          { label: "Warranty Support", href: "/care/warranty-support/", image: "/images/menu/ring.jpg" },
          {
            label: "Sahil CNC App & Digital Support",
            href: "/care/app-and-digital-support/",
            image: "/images/menu/gear.jpg",
          },
        ],
      },
      {
        title: "Support channels",
        links: [
          { label: "All CARE services", href: "/care/", image: "/images/menu/machine.jpg" },
          { label: "Contact & Enquiry", href: "/contact/", image: "/images/menu/plant.jpg" },
          { label: "Account access", href: "/account/", image: "/images/menu/turn.jpg" },
          { label: "Digital platforms", href: "/company/digital-platforms/", image: "/images/menu/machine.jpg" },
        ],
      },
    ],
  },
];
