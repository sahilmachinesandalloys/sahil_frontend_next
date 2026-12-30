import type { Brochure } from "@/data/product-media";

export interface Division {
  id: string;
  name: string;
  href: string;
}

export interface Category extends Division {
  divisionId: string;
}

export interface Family extends Category {
  categoryId: string;
}

export interface MachineModel {
  id: string;
  /** Short model code, e.g. "CNC VTL 2000". */
  code: string;
  /** Machine description without the code. */
  title: string;
  familyId: string;
  divisionId: string;
  href: string;
  image: string;
  /** Large catalogue photo and its caption. */
  photo: string;
  photoNote: string;
  /** Note about the photo, e.g. "Series photograph". */
  caption?: string;
}

/** What the search and planning tools show of a model. */
export interface ToolModel extends Pick<
  MachineModel,
  "id" | "code" | "title" | "caption" | "familyId" | "href" | "image"
> {
  family: string;
  division: string;
}

export interface Catalogue {
  divisions: Division[];
  categories: Category[];
  families: Family[];
  models: MachineModel[];
}

export interface Spec {
  label: string;
  value: string;
  /** True when Engineering still has to confirm the value. */
  review?: boolean;
}

/** A model plus the specifications shown on its card, most important first. */
export interface MachineCardData extends MachineModel {
  specs: Spec[];
}

/** Families of one division with everything the listing and compare tools need. */
export interface FamilyListing extends Family {
  intro: string;
  models: MachineCardData[];
}

/** A model with its brochure. */
export interface PickerModel extends MachineCardData {
  brochure: Brochure;
}

/** A family with what to check about the part, for the machine picker. */
export interface PickerFamily extends FamilyListing {
  models: PickerModel[];
  points: string[];
  question: string;
  /** Page about the part this family suits. */
  detailsHref?: string;
}
