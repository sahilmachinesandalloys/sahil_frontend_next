"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { appUses, divisionPhotos, specNote } from "@/data/app-preview";
import { useSpecs } from "@/hooks/use-specs";
import { cn } from "@/lib/cn";
import { quoteFor, routes } from "@/lib/routes";
import type { Catalogue, MachineModel } from "@/types/catalogue";
import { Block, Feature, ScreenRow, ScreenText, ScreenTitle, usePhone, WebLink } from "./phone-parts";

/** Finds any division, category, family or model by its id. */
export const findRecord = ({ divisions, categories, families, models }: Catalogue, id: string) =>
  [...divisions, ...categories, ...families].find((record) => record.id === id) ??
  models.find((model) => model.id === id);

const nameOf = (catalogue: Catalogue, id: string) => {
  const record = findRecord(catalogue, id);
  return record && "name" in record ? record.name : "";
};

/** The level above: a model belongs to a family, a family to a category, and so on. */
export function parentOf(catalogue: Catalogue | null, id: string): string {
  if (/^use\d$/.test(id)) return "apps";
  if (id === "catalogues") return "more";
  const record = catalogue && findRecord(catalogue, id);
  if (!record) return "home";
  if ("code" in record) return record.familyId;
  if ("categoryId" in record) return String(record.categoryId);
  return "divisionId" in record ? String(record.divisionId) : "machines";
}

const ModelRows = ({ catalogue, models }: { catalogue: Catalogue; models: MachineModel[] }) =>
  models.map(({ id, code, familyId, image }) => (
    <ScreenRow key={id} to={id} title={code} text={nameOf(catalogue, familyId)} image={image} />
  ));

export const DivisionRows = ({ catalogue }: { catalogue: Catalogue }) =>
  catalogue.divisions.map(({ id, name }) => <ScreenRow key={id} to={id} title={name} image={divisionPhotos[id]} />);

/** A division, category or family with everything one level below it. */
export function RangeScreen({ catalogue, id }: { catalogue: Catalogue; id: string }) {
  const { categories, families, models } = catalogue;
  const record = findRecord(catalogue, id)!;
  const parent = parentOf(catalogue, id);
  const below = id.startsWith("d")
    ? categories.filter(({ divisionId }) => divisionId === id)
    : families.filter(({ categoryId }) => categoryId === id);
  /** `c0-1` is inside `m0-1-…`. */
  const photoOf = (rowId: string) => models.find((model) => model.id.startsWith(`m${rowId.slice(1)}-`))?.image;

  return (
    <Block>
      <p className="mb-1 text-sm text-[#555958]">{parent === "machines" ? "Machines" : nameOf(catalogue, parent)}</p>
      <ScreenTitle>{nameOf(catalogue, id)}</ScreenTitle>
      {id.startsWith("f") ? (
        <ModelRows catalogue={catalogue} models={models.filter(({ familyId }) => familyId === id)} />
      ) : (
        below.map((row) => <ScreenRow key={row.id} to={row.id} title={row.name} image={photoOf(row.id)} />)
      )}
      <WebLink href={record.href}>View full range</WebLink>
    </Block>
  );
}

/** One machine with its first values. */
export function ModelScreen({ catalogue, model }: { catalogue: Catalogue; model: MachineModel }) {
  const { saved, toggleSaved } = usePhone();
  const { withSpecs } = useSpecs();
  const specs = withSpecs(model).specs.slice(0, 4);
  const isSaved = saved.includes(model.id);
  const family = findRecord(catalogue, model.familyId)!;

  return (
    <>
      <div className="bg-[#f5f7f8] px-5 pb-1.5 pt-4 text-center text-sm text-[#555958]">
        <Image
          src={model.image}
          alt={model.code}
          width={440}
          height={440}
          className="h-[clamp(110px,20dvh,210px)] w-full object-contain mix-blend-multiply"
        />
        {model.caption}
      </div>
      <Block>
        <p className="my-1 text-sm text-[#555958]">{nameOf(catalogue, model.familyId)}</p>
        <ScreenTitle>{model.code}</ScreenTitle>
        <div className="my-3 grid grid-cols-[1.25fr_1fr] gap-1.5">
          <Button href={quoteFor(model.code)} className="px-2! text-[14px]!">
            Enquire now
          </Button>
          <button
            type="button"
            aria-pressed={isSaved}
            onClick={() => toggleSaved(model.id)}
            className={cn(
              "flex min-h-[46px] items-center justify-center gap-[7px] rounded border bg-white text-[15px] font-bold",
              isSaved ? "border-[#b63911] text-[#b63911]" : "border-[#97a8b5] hover:border-[#142b40]",
            )}
          >
            <Icon name={isSaved ? "check" : "bookmark"} /> {isSaved ? "Saved" : "Save"}
          </button>
        </div>
        <dl className="mb-3.5 min-h-[156px]">
          {specs.map(({ label, value }) => (
            <div
              key={label}
              className="grid grid-cols-[1.05fr_1fr] gap-2 border-b border-[#d6dfe5] py-[9px] text-[14.4px] leading-[1.4]"
            >
              <dt className="text-[#536372]">{label}</dt>
              <dd className="text-right font-bold">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="my-1 text-sm leading-[1.4] text-[#555958]">{specNote(model.id)}</p>
        <WebLink href={model.href} icon="machine">
          Full specifications
        </WebLink>
        <WebLink href={`${routes.catalogues}${family.href.split("/")[3]}/`} icon="file">
          Model catalogue
        </WebLink>
        <WebLink href={family.href}>Compare this family</WebLink>
      </Block>
    </>
  );
}

/** A part from one industry with the machine family that suits it. */
export function UseScreen({ catalogue, use }: { catalogue: Catalogue; use: (typeof appUses)[number] }) {
  return (
    <>
      <Feature image={use.image} label={use.industry} title={use.part} />
      <Block>
        <h3 className="mb-2 text-[17.6px] font-bold tracking-[-0.028em]">{use.operation}</h3>
        <ScreenText>Start with this family, then confirm the workpiece and operation with Engineering.</ScreenText>
        <ScreenRow
          to={use.familyId}
          title={nameOf(catalogue, use.familyId)}
          image={catalogue.models.find(({ familyId }) => familyId === use.familyId)?.image}
        />
        <WebLink href={`${use.href}${use.part.toLowerCase().replaceAll(" ", "-")}-machining/`} icon="factory">
          Application details
        </WebLink>
        <WebLink href={use.href}>{`Explore ${use.industry}`}</WebLink>
      </Block>
    </>
  );
}

export function SavedScreen({ catalogue }: { catalogue: Catalogue }) {
  const { saved, open } = usePhone();
  const models = saved.map((id) => catalogue.models.find((model) => model.id === id)!);

  return (
    <Block>
      <ScreenTitle>My shortlist</ScreenTitle>
      <ScreenText>
        {models.length
          ? "Choose a model to review or remove it. This list lasts until reload."
          : "Open a model and tap Save. Your selection stays here until this page reloads."}
      </ScreenText>
      <ModelRows catalogue={catalogue} models={models} />
      <Button onClick={() => open("machines")} className="mt-[18px] w-full px-3!">
        Browse machines
      </Button>
    </Block>
  );
}

const plain = (text: string) => text.toLowerCase().replace(/[^a-z0-9]/g, "");

export function SearchScreen({ catalogue }: { catalogue: Catalogue }) {
  const { query, setQuery } = usePhone();
  const wanted = plain(query);
  const found = catalogue.models.filter(
    ({ code, title, familyId }) =>
      !query.trim() || (wanted && plain(code + title + nameOf(catalogue, familyId)).includes(wanted)),
  );

  return (
    <Block>
      <label className="mb-2 flex min-h-[45px] items-center gap-[9px] rounded-md bg-[#f1f4f6] px-3 text-[#536372] focus-within:outline-2 focus-within:outline-[#2c76a1]">
        <Icon name="search" />
        <input
          type="search"
          autoFocus
          aria-label="Find a model in the app"
          placeholder="Model code or machine type"
          autoComplete="off"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="min-w-0 flex-1 bg-transparent py-[9px] text-base text-ink outline-none"
        />
      </label>
      <p role="status" className="sr-only">
        {found.length} models
      </p>
      {found.length ? (
        <ModelRows catalogue={catalogue} models={found} />
      ) : (
        <ScreenText>No matching machines. Try a shorter model code or a machine type.</ScreenText>
      )}
    </Block>
  );
}
