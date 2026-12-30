# sahil_frontend_next

Sahil Machines website.

Next.js (App Router), TypeScript and Tailwind CSS.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

Needs Node.js 20.9 or newer.

## Structure

| Folder | What goes there |
| --- | --- |
| `src/app` | Routes only. Each page puts sections together. |
| `src/components/layout` | TopBar, Header, menus, search, Footer |
| `src/components/ui` | Basic parts: Button, Dialog, Accordion, Icon, headings |
| `src/components/sections` | Sections reused on many pages |
| `src/components/motion` | Scroll and number animations (Motion library) |
| `src/components/product` | Machine cards, search, specs, shortlist |
| `src/components/enquiry` | Enquiry form |
| `src/components/home` | Sections used only on Home |
| `src/data` | All text, links and machine records |
| `src/lib`, `src/hooks`, `src/types` | Helpers, shared browser state, types |

- Colours, fonts and sizes: `src/app/globals.css`
- Page addresses: `src/lib/routes.ts`
- Machines: `src/data/catalogue.json`

## Pages so far

Every template of the approved R07 design is built. Four products are open from start to finish: CNC VTL 1000, CNC VTL 3000, GTR 100 and PWL Series. Six industries are open. The other models, families, industries and workpieces use the same templates and open with their data. Until then their links show "not built yet".

## Enquiry journey

- "Find by workpiece" keeps the part, operation, sizes and load for the browser tab (`src/lib/workpiece-job.ts`). The machine brief and the enquiry forms read them. "Clear dimensions", "Reset brief" and "Clear workpiece" remove them.
- Enquiry links on industry pages carry the industry, part and operation in the address (`applicationEnquiry` in `src/lib/routes.ts`).
- No machine is chosen for the visitor. The brief says "Engineering to recommend" until one is selected.
- Filters are kept in the page address (`src/lib/address.ts`), so Back brings them back.
- Forms do not send anything yet. Search the code for `TODO` to connect them.

## Search

- `src/lib/match.ts` is the only place that decides if a machine name fits the typed text. "TM 40" does not find "VTM 4000".
- `src/lib/size-search.ts` reads sizes such as "ring 3500 mm" and offers turning or table diameter.

## Adding a product

The three templates are shared by every machine. To open the next one:

1. Add its id to `launchedModelIds` in `src/lib/catalogue.ts`. Its family page opens with it.
2. Add its brochure, 3D model and film in `src/data/product-media.ts`. Tabs without media do not appear.
3. Category photos and table columns are in `src/data/category-content.ts`.

Specifications live in `specs.json`. Labels listed in `spec-review.json` show a "Review" tag; remove the label there once Engineering confirms the value.

**Making it dynamic later:** pages read data only through `src/lib/catalogue.ts`. Replace those functions with your CMS or API calls and the components stay as they are.

## Design rules

These apply to every page, now and later.

1. **Orange buttons** always use `<Button>` with the default `primary` variant. Text is capitalised ("Request Quotation"), not all capitals. The style is `btn-primary` in `globals.css`. Never write a separate orange button.
2. **Image cards and boxes** always have rounded corners with `rounded-card` (12px, set once as `--radius-card`). Add `overflow-hidden` when the card holds an image.
3. **The hero banner image** stays square.

4. **Animations** use the shared parts in `src/components/motion`, never custom ones:
   - `<Reveal>` for one block, `<RevealGroup>` with `<RevealItem>` for card grids
   - `from="tilt"` for product and article cards, `"unfold"` for photo cards, `"wipe"` for one large photo, `"zoom"` for small boxes, `"left"`, `"right"` or `"up"` for text
   - `<AnimatedTitle>` for section headings (`SectionHeading` already uses it)
   - `<Parallax>` for large photos, `<CountUp>` for numbers
   - Speed is set once in `reveal.tsx`. Accordions animate through `<Accordion>`.

5. **Main container** is `wrap` in `globals.css`: at most 1440px wide and centred on every page, header and footer included.

6. **Reuse first.** Header, Footer and TopBar are in `src/app/layout.tsx`, so pages never add them. Before writing markup in a page, look in `sections`, `product` and `ui`. Anything needed twice becomes a component there.

## Popups

`DialogButton` opens any popup. Ready-made ones: `EnquiryButton`, `CompareButton`, `BrochureButton`, `DocumentsButton`, `PhotoButton`, `TechSheetButton`, `ConfigureButton` and `FinderButton`.

## Before launch

- Delete `src/app/[...slug]` and `sections/not-built.tsx`, the temporary page for unbuilt links. Call `notFound()` in the three product templates instead.
- Remove `robots` from `src/app/layout.tsx`.
- Connect the enquiry form in `src/components/enquiry/enquiry-form.tsx`. It sends nothing yet. The short form in `enquiry-button.tsx` needs the same connection.
- Connect the Subscribe form in `src/components/layout/subscribe-button.tsx`.
