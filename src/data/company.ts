/** Contact details, kept apart so client components can import them cheaply. */
export const company = {
  name: "Sahil Machines",
  legalName: "Sahil Alloys & Machine Tools",
  address: ["8-B, Industrial Estate, Batala", "Punjab 143505, India"],
  /** The same address on three short lines. */
  addressLines: ["8-B, Industrial Estate", "Batala, Punjab 143505", "India"],
  phone: { label: "+91 84276 41925", href: "tel:+918427641925" },
  whatsapp: "https://wa.me/918427641925",
  website: { label: "www.sahilcnc.com", href: "https://www.sahilcnc.com/" },
  maps: "https://www.google.com/maps/search/?api=1&query=8-B+Industrial+Estate+Batala+Punjab+143505",
  ceoLinkedIn: "https://www.linkedin.com/in/sahilgill-cnc/",
  youtube: "https://www.youtube.com/@sahilcncmachines",
  salesEmail: "sales@sahilcnc.com",
  infoEmail: "info@sahilcnc.com",
} as const;
