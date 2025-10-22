# Campaign Strategy Builder

A front-end prototype of a guided planner for marketing campaigns. A planner
works through four steps (Brief, Strategy, Concept, Execution), each with
three sections. Along the way they attach source documents and define the
audiences the campaign is for.

It is built with Next.js 16 (App Router), React 19, Tailwind CSS 4 and
shadcn/ui components on Radix primitives. Everything runs in the browser.
There is no back end and no AI call, so the strategy, concept and market
copy is fixed demo content for a fictional client (TechNova Inc. and its
NovaFlow product).

![Campaign Basics on desktop](docs/screenshots/desktop-brief.png)

## What you can do

- **Move through the plan.** Use Back and Next, or jump straight to a
  section from the step list. Sections you leave with Next get a tick, and
  the progress rail fills as you go. Finished steps collapse into a summary
  card, and Next becomes Finish on the last section.
- **Attach documents.** Click or drag files onto the upload zone. PDF, XLSX,
  DOC and DOCX files up to 5 MB each are accepted. Rejected files are listed
  with the reason, while valid files from the same batch are still added.
  Adding the same file twice does not duplicate it.
- **Define target audiences.** Under Market Intelligence, tick one or more
  audiences, create a new one, or edit or remove an existing one in the
  persona dialog (demographics, lifestyle, goals, motivations and supporting
  documents). Selections stay put while you move around the plan.
- **Use it on a phone.** Below 1024 px the sidebar becomes a compact step
  strip above the content.

| Market intelligence and audiences | Persona dialog |
| --- | --- |
| ![Market Intelligence with two audiences selected](docs/screenshots/desktop-market-intelligence.png) | ![Creating a new audience](docs/screenshots/desktop-persona-dialog.png) |

| Strategy step | Mobile (390 px) |
| --- | --- |
| ![Strategy Selection with the Brief summary card](docs/screenshots/desktop-strategy.png) | ![Campaign Basics on a phone](docs/screenshots/mobile-brief.png) |

### Not wired up

These parts of the interface are visual placeholders: **Share**, the **...**
menu, **Import Brief**, and the persona dialog's **Live Chat** tab, which says
it needs a back end. Nothing is saved: a reload starts over with the
five sample audiences.

## Running it

You need Node.js 22 (see `.nvmrc`) and npm. No environment variables are
needed.

```bash
npm ci
npm run dev          # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

Or with Docker, without a local Node install:

```bash
docker build -t campaign-strategy-builder .
docker run --rm -p 3000:3000 campaign-strategy-builder
```

The build downloads the Fraunces and IBM Plex Sans fonts from Google Fonts
through `next/font`, so it needs network access.

### Tests and lint

```bash
npm test             # Vitest + Testing Library, 28 tests in jsdom
npm run lint         # ESLint with the Next.js core-web-vitals rules
```

The tests cover the section-order helpers, upload validation, persona
save/remove, the upload component, and the full planner: navigation,
creating, editing and removing audiences, and selections surviving
navigation.

### Deploying

`netlify.toml` builds with `npm run build` on Node 22. Netlify detects
Next.js and adds its own runtime.

## How it is put together

```mermaid
flowchart TD
    Page["app/page.tsx"] --> App["StrategyApp<br/>(all state)"]
    App --> Nav["SectionNavigation<br/>sidebar tracker / mobile strip / pager"]
    App --> Content["ContentRenderer<br/>section body"]
    App --> Dialog["PersonaDialog"]
    Content --> Upload["FileUpload"]
    Content --> Audience["TargetAudienceDropdown"]
    Dialog --> Upload
    Sections["lib/sections.ts<br/>4 steps x 3 sections"] -.-> App
    Sections -.-> Nav
    Personas["lib/personas.ts"] -.-> App
    Files["lib/files.ts"] -.-> Upload
```

```
app/              layout (fonts, metadata), page, global theme tokens
components/       planner components; ui/ holds the shadcn primitives
lib/sections.ts   the step and section list plus next/previous helpers
lib/personas.ts   sample audiences and save/remove logic
lib/files.ts      upload validation and de-duplication
tests/            Vitest suites
```

Design choices:

- **One source of truth for the flow.** Order, titles and descriptions of
  the twelve sections live in `lib/sections.ts`. The sidebar, the mobile
  strip, the page heading and Back/Next all read from it.
- **State lives at the top.** `StrategyApp` owns the current section,
  completed sections, uploaded files, the audience list and the current
  selection. That is why audience choices survive leaving Market
  Intelligence, and why saving or removing a persona updates the dropdown
  immediately.
- **Logic is kept apart from markup.** File checks and persona updates are
  plain functions in `lib/`, so they are unit-tested without rendering.
- **Fresh dialog per open.** The persona dialog is remounted with a new key
  each time it opens. It starts from the persona being edited (or a blank
  one) instead of syncing props into state with an effect.
- **Accessible by default.** The step list, the upload zone and the
  "change" links are real buttons or labels. Audience choices are menu
  checkbox items reachable with the arrow keys. Every icon-only button has
  a name. Upload errors are announced.
- **Visual identity.** Warm paper background, ink-navy primary and a
  burnt-orange accent, with Fraunces for headings and IBM Plex Sans for
  text.

## License

MIT, see [LICENSE](LICENSE).
