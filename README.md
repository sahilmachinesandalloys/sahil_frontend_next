# Sahil Machines website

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

- `/` Home
- `/products/` and `/products/machines/`
- `/products/machines/[division]/`: one template for all six divisions. The look of each division is in `src/data/products.ts`; models, specifications and text come from `catalogue.json`, `specs.json` and `product-copy.json`.
- GTR 100, start to finish: category, family and product page under `/products/machines/…`
- `/contact/`: enquiry form. `?type=quotation&model=GTR%20100` fills it in.

## Adding a product

The three templates are shared by every machine. To open the next one:

1. Add its id to `launchedModelIds` in `src/lib/catalogue.ts`. Its category and family pages open with it.
2. Add its brochure, 3D model and film in `src/data/product-media.ts`. Tabs without media do not appear.
3. Add the category's photo and table columns in `src/data/category-content.ts`.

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
# sahil_frontend_next
