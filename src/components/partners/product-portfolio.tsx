import { RowLinks } from "@/components/sections/row-links";
import { SectionHeading } from "@/components/ui/section-heading";
import { catalogue } from "@/lib/catalogue";

/** Every machine division with the names of its categories. */
export function ProductPortfolio({ title }: { title: string }) {
  const links = catalogue.divisions.map(({ id, name, href }) => ({
    label: name,
    href,
    text: catalogue.categories
      .filter(({ divisionId }) => divisionId === id)
      .map((category) => category.name)
      .join(" · "),
  }));

  return (
    <section id="portfolio" className="section-y">
      <div className="wrap">
        <SectionHeading
          size="title"
          bar
          title={title}
          lead="Explore the six SURAJ product divisions. Partnership scope is agreed individually."
          className="mb-4"
        />
        <RowLinks compact links={links} />
      </div>
    </section>
  );
}
