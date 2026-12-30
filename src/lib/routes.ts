/** Every internal address that is used by more than one component. */
export const routes = {
  home: "/",
  makeInIndia: "/make-in-india/",
  products: "/products/",
  machines: "/products/machines/",
  accessories: "/products/accessories/",
  industries: "/industries/",
  railways: "/industries/railways/",
  solutions: "/solutions/",
  tooling: "/solutions/tooling-and-workholding/",
  energyEfficient: "/solutions/energy-efficient/",
  controlIntegration: "/solutions/cnc-control-and-technology-integration/",
  heavyDuty: "/solutions/heavy-duty-machining/",
  processIntegration: "/solutions/process-integration-and-multitasking/",
  applicationEngineering: "/solutions/application-engineering/",
  customisation: "/solutions/customized-machine-tool/",
  company: "/company/",
  about: "/company/about/",
  history: "/company/history/",
  leadership: "/company/leadership/",
  values: "/company/vision-mission-values/",
  manufacturing: "/company/manufacturing/",
  foundry: "/company/foundry/",
  research: "/company/research-and-development/",
  quality: "/company/quality/",
  certifications: "/company/certifications/",
  sustainability: "/company/sustainability/",
  csr: "/company/csr/",
  technologyPartners: "/company/technology-partners/",
  whySahil: "/company/why-sahil-machines/",
  globalPresence: "/company/global-presence/",
  careers: "/company/careers/",
  digitalPlatforms: "/company/digital-platforms/",
  care: "/care/",
  maintenance: "/care/annual-maintenance-contracts/",
  preventiveMaintenance: "/care/preventive-maintenance/",
  installation: "/care/installation-and-commissioning/",
  spareParts: "/care/genuine-spare-parts/",
  calibration: "/care/laser-calibration-and-machine-alignment/",
  training: "/care/cnc-operator-and-maintenance-training/",
  technicalSupport: "/care/service-and-technical-support/",
  remoteSupport: "/care/remote-technical-support/",
  warranty: "/care/warranty-support/",
  serviceRequest: "/care/service-request/",
  mediaCentre: "/resources/media-centre/",
  catalogues: "/resources/catalogues/",
  videos: "/resources/videos/",
  machiningFilm: "/resources/videos/u-drilling-vertical-turn-mill/",
  events: "/resources/events/",
  demonstration: "/resources/events/plan-a-machine-demonstration/",
  news: "/resources/news/",
  blogs: "/resources/blogs/",
  press: "/resources/press/",
  whitepapers: "/resources/whitepapers/",
  briefGuide: "/resources/blogs/how-to-brief-a-machine-builder/",
  mediaDesk: "/resources/press/sahil-machines-media-desk/",
  repeatabilityPaper: "/resources/whitepapers/comparing-setup-repeatability/",
  setupGuide: "/resources/blogs/one-setup-or-two/",
  caseStudies: "/resources/case-studies/",
  gearboxCaseStudy: "/resources/case-studies/gearbox-housing/",
  academy: "/resources/cnc-academy/",
  technicalArticles: "/resources/cnc-academy/articles/",
  drillingLesson: "/resources/cnc-academy/articles/drilling-and-boring-explained/",
  anglePlateLesson: "/resources/cnc-academy/articles/what-is-an-angle-plate/",
  wheelProfileLesson: "/resources/cnc-academy/articles/what-is-a-railway-wheel-profile/",
  verticalTurningLesson: "/resources/cnc-academy/articles/how-a-vertical-turning-lathe-works/",
  globalMarkets: "/global-markets/",
  marketCountries: "/global-markets/countries/",
  machineMarkets: "/global-markets/machines/",
  industryMarkets: "/global-markets/industries/",
  financing: "/financing/",
  partners: "/partner-with-us/",
  dealers: "/partner-with-us/dealer-and-channel-partnerships/",
  vendorRegistration: "/partner-with-us/vendor-registration/",
  collaboration: "/partner-with-us/business-and-technology-collaboration/",
  contact: "/contact/",
  quote: "/contact/?type=quotation",
  collaborationEnquiry: "/contact/?type=collaboration",
  engineeringEnquiry: "/contact/?type=engineering",
  findByWorkpiece: "/tools/find-by-workpiece/",
  machineSelector: "/tools/machine-selector/",
  search: "/search/",
  compare: "/tools/compare-machines/",
  machineBrief: "/tools/machine-brief/",
  calculators: "/tools/calculators/",
  assistant: "/tools/enquiry-assistant/",
  account: "/account/",
  app: "/sahil-cnc-app/",
  appSupport: "/care/app-and-digital-support/",
  siteMap: "/site-map/",
  privacy: "/legal/privacy/",
  terms: "/legal/terms/",
  accessibility: "/legal/accessibility/",
  cookies: "/legal/cookies/",
  cookiePreferences: "/legal/cookie-preferences/",
} as const;

/** Enquiry form of the service team, with the machine filled in when it is known. */
export const careEnquiry = (type: "service" | "spares" = "service", model?: string) =>
  `${routes.contact}?type=${type}${model ? `&model=${encodeURIComponent(model)}` : ""}`;

/** Enquiry form with the machine already filled in. */
export const quoteFor = (code: string, type: "quotation" | "engineering" | "demonstration" = "quotation") =>
  `${routes.contact}?type=${type}&model=${encodeURIComponent(code)}`;

/** What an enquiry from an industry page is about. */
export interface EnquirySubject {
  machine?: string;
  industry: string;
  workpiece?: string;
  operation?: string;
}

/** Engineering enquiry that keeps the industry and part the visitor was looking at. */
export const applicationEnquiry = ({ machine, industry, workpiece, operation }: EnquirySubject) => {
  const values = { type: "engineering", model: machine, industry, workpiece, operation };
  const pairs = Object.entries(values).filter(([, value]) => value);
  return `${routes.contact}?${pairs.map(([name, value]) => `${name}=${encodeURIComponent(value!)}`).join("&")}`;
};

/** The same details as lines of text, read back from the address. */
export const subjectLines = (params: URLSearchParams): string[] =>
  ["industry", "workpiece", "operation"].flatMap((name) => {
    const value = params.get(name)?.trim().slice(0, 120);
    return value ? [`${name[0].toUpperCase()}${name.slice(1)}: ${value}`] : [];
  });

export const accessoryHref = (name: string) =>
  `${routes.accessories}${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}/`;

export const countryHref = (country: string) => `${routes.globalMarkets}${country.toLowerCase().replaceAll(" ", "-")}/`;
