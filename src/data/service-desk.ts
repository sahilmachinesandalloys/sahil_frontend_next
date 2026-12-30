/** Sample data of the service desk. Everything here is made up. */

export const deskMachines = [
  {
    code: "CNC VTL 3000",
    image: "/images/machines/cnc-vtl-3000.jpg",
    href: "/products/machines/turning-machines/vertical-turning-lathes/cnc-ram-type-vertical-turning/cnc-vtl-3000/",
  },
  {
    code: "CNC HBM 130",
    image: "/images/machines/cnc-hbm-130.jpg",
    href: "/products/machines/boring-machines/horizontal-boring-machines/cnc-horizontal-boring-machines/cnc-hbm-130-horizontal-boring-machine/",
  },
  {
    code: "VMC 1600",
    image: "/images/machines/vmc-1600.jpg",
    href: "/products/machines/milling-machines/cnc-machining-centers/cnc-vertical-machining-centers/vmc-1600-cnc-vertical-machining-center/",
  },
];

export const deskKinds = [
  {
    name: "Service",
    /** Label of the topic list in the form. */
    ask: "Service requirement",
    topics: ["Spindle vibration", "Alignment check", "Preventive maintenance", "Controller alarm"],
    stages: [
      { title: "Request logged", text: "The record includes the machine and reported issue." },
      { title: "Technical review", text: "The service engineer checks the build record and fault history." },
      { title: "Visit scheduled", text: "The proposed site visit has a confirmed maintenance window." },
      { title: "Closed", text: "The service report records the work and the customer’s acceptance." },
    ],
  },
  {
    name: "Spare parts",
    ask: "Part to identify",
    topics: ["Guideway wiper", "Coolant filter", "Lubrication filter", "Door seal"],
    stages: [
      { title: "Request logged", text: "The request includes the assembly and quantity." },
      { title: "Part identification", text: "The parts team checks the serial number and drawing revision." },
      { title: "Quotation prepared", text: "The quotation lists the identified part and quantity for review." },
      { title: "Dispatched", text: "The shipment record connects the packing list to this machine." },
      { title: "Closed", text: "The customer has confirmed receipt." },
    ],
  },
];

export interface DeskRequest {
  id: number;
  /** Position in `deskMachines`. */
  machine: number;
  /** Position in `deskKinds`. */
  kind: number;
  topic: string;
  /** Position in the stages of its kind. */
  stage: number;
  quantity: number;
}

export const sampleRequests: DeskRequest[] = [
  { id: 104, machine: 0, kind: 1, topic: "Guideway wiper", stage: 1, quantity: 2 },
  { id: 103, machine: 1, kind: 0, topic: "Alignment check", stage: 2, quantity: 1 },
  { id: 102, machine: 2, kind: 0, topic: "Controller alarm", stage: 1, quantity: 1 },
  { id: 101, machine: 0, kind: 0, topic: "Preventive maintenance", stage: 3, quantity: 1 },
];
