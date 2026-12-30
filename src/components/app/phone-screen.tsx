"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { appUses, featuredApp } from "@/data/app-preview";
import { careEnquiry, routes } from "@/lib/routes";
import type { Catalogue } from "@/types/catalogue";
import {
  DivisionRows,
  findRecord,
  ModelScreen,
  RangeScreen,
  SavedScreen,
  SearchScreen,
  UseScreen,
} from "./catalogue-screens";
import { Block, Feature, ScreenLink, ScreenRow, ScreenText, ScreenTitle, usePhone, WebLink } from "./phone-parts";

const subtitle = "mb-2 text-[17.6px] font-bold leading-[1.27] tracking-[-0.028em]";
const tile =
  "flex flex-col items-center gap-2 rounded-md bg-[#f1f5f8] px-px py-3 text-center text-[13.4px] leading-[1.4] transition-colors hover:bg-[#dfe9ef]";

function HomeScreen() {
  const { open } = usePhone();
  return (
    <>
      <Feature image="/images/menu/plant.jpg" label="SURAJ MACHINE TOOLS" title="Make in India.">
        <button
          type="button"
          onClick={() => open("machines")}
          className="mt-4 min-h-[46px] rounded bg-white px-[11px] text-[15px] font-bold text-[#142b40] transition-colors hover:bg-[#8b310e] hover:text-white"
        >
          Explore machines
        </button>
      </Feature>
      <Block>
        <h3 className={subtitle}>Quick access</h3>
        <div className="mb-[22px] mt-3.5 grid grid-cols-3 gap-1.5 [&_svg]:text-[#b63911]">
          <button type="button" onClick={() => open("apps")} className={tile}>
            <Icon name="factory" /> Applications
          </button>
          <button type="button" onClick={() => open("catalogues")} className={tile}>
            <Icon name="file" /> Catalogues
          </button>
          <Link href={routes.contact} className={tile}>
            <Icon name="mail" /> Contact
          </Link>
        </div>
        <h3 className={subtitle}>Featured machine</h3>
        <ScreenRow to={featuredApp.id} title={featuredApp.code} text={featuredApp.text} image={featuredApp.image} />
        <WebLink href={routes.videos} icon="video">
          Watch machining films
        </WebLink>
      </Block>
    </>
  );
}

function MachinesScreen({ catalogue }: { catalogue: Catalogue }) {
  const { open } = usePhone();
  return (
    <Block>
      <ScreenTitle>Machine divisions</ScreenTitle>
      <button
        type="button"
        onClick={() => open("search")}
        className="mb-2 flex min-h-[45px] w-full items-center gap-[9px] rounded-md bg-[#f1f4f6] px-3 text-[15.5px] text-[#536372] hover:bg-[#e4ebef]"
      >
        <Icon name="search" /> Find a model
      </button>
      <DivisionRows catalogue={catalogue} />
      <WebLink href={routes.accessories} icon="machine">
        Automation & Accessories
      </WebLink>
    </Block>
  );
}

const CareScreen = () => (
  <>
    <Feature image="/images/menu/turn.jpg" label="Sahil CARE" title="Machine support" />
    <Block>
      <WebLink href={routes.technicalSupport} icon="headset">
        Technical support
      </WebLink>
      <WebLink href={routes.spareParts} icon="machine">
        Genuine spare parts
      </WebLink>
      <WebLink href={routes.preventiveMaintenance} icon="check">
        Preventive maintenance
      </WebLink>
      <WebLink href={routes.training} icon="file">
        Operator training
      </WebLink>
      <WebLink href={routes.care}>All CARE services</WebLink>
      <Button href={careEnquiry()} className="mt-[18px] w-full px-3!">
        Request service
      </Button>
    </Block>
  </>
);

const AppsScreen = () => (
  <Block>
    <ScreenTitle>Applications</ScreenTitle>
    <ScreenText>Select a workpiece to explore its machining process.</ScreenText>
    {appUses.map(({ part, industry, image }, i) => (
      <ScreenRow key={part} to={`use${i}`} title={part} text={industry} image={image} />
    ))}
    <WebLink href={routes.industries} icon="factory">
      All industries
    </WebLink>
  </Block>
);

const CataloguesScreen = ({ catalogue }: { catalogue: Catalogue }) => (
  <Block>
    <ScreenTitle>Catalogues</ScreenTitle>
    <ScreenText>Open a division to find its PDF in the website’s Media Centre.</ScreenText>
    {catalogue.divisions.map(({ id, name, href }) => (
      <WebLink key={id} href={`${routes.catalogues}${href.split("/")[3]}/`} icon="file">
        {name}
      </WebLink>
    ))}
    <WebLink href={routes.catalogues}>All catalogues</WebLink>
  </Block>
);

const MoreScreen = () => (
  <Block>
    <ScreenTitle>Explore Sahil</ScreenTitle>
    <ScreenLink to="apps" icon="factory">
      Applications
    </ScreenLink>
    <ScreenLink to="catalogues" icon="file">
      Catalogues
    </ScreenLink>
    <WebLink href={routes.mediaCentre} icon="video">
      Media Centre
    </WebLink>
    <WebLink href={routes.news} icon="file">
      News & Insights
    </WebLink>
    <WebLink href={routes.academy} icon="file">
      CNC Academy
    </WebLink>
    <WebLink href={routes.globalMarkets}>Global Markets</WebLink>
    <WebLink href={routes.company}>Company</WebLink>
    <WebLink href={routes.solutions}>Solutions</WebLink>
    <WebLink href={routes.contact} icon="mail">
      Contact & Enquiry
    </WebLink>
    <WebLink href={routes.siteMap}>Website map</WebLink>
  </Block>
);

/** Content of one screen. Screens with machines wait for the catalogue. */
export function PhoneScreen({ screen, catalogue }: { screen: string; catalogue: Catalogue | null }) {
  if (screen === "care") return <CareScreen />;
  if (screen === "more") return <MoreScreen />;
  if (screen === "apps") return <AppsScreen />;
  if (screen === "home") return <HomeScreen />;
  if (!catalogue)
    return (
      <Block>
        <ScreenText>Loading…</ScreenText>
      </Block>
    );
  if (screen === "machines") return <MachinesScreen catalogue={catalogue} />;
  if (screen === "saved") return <SavedScreen catalogue={catalogue} />;
  if (screen === "search") return <SearchScreen catalogue={catalogue} />;
  if (screen === "catalogues") return <CataloguesScreen catalogue={catalogue} />;
  if (screen.startsWith("use")) return <UseScreen catalogue={catalogue} use={appUses[Number(screen.slice(3))]} />;
  const record = findRecord(catalogue, screen);
  if (record && "code" in record) return <ModelScreen catalogue={catalogue} model={record} />;
  return <RangeScreen catalogue={catalogue} id={screen} />;
}
