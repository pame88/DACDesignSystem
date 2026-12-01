# Dragon Admin Center Design System

A Storybook-like React and TypeScript website for browsing the Dragon Admin Center design system.

## Run locally

```sh
npm install
npm run dev
```

## Verify

```sh
npm run build
npm run lint
npx playwright install chromium
npm test
```

`npm run build` type-checks the source and produces a static site in `dist`. Deploy that directory to any static web host. Hash-based routes support direct links without server rewrites.

## What's included

- Searchable catalog with eleven live component/composition pages, led by Global header, Navigation, and Page header. The command bar is part of the table rather than a standalone page.
- Navigation page reproduces the Figma 280px by 1000px grouped navigation, with a built-in hamburger that collapses it to a 48px rail. Selecting destinations changes only the preview's selection indicator. Collapsed items retain accessible names and tooltips. There are no playground or viewport controls.
- Table selection (None, Single, or Multi), search, sorting, add/delete, and row details. Selected rows show a count and a clear-selection action beside the item count. Changing selection mode clears the selection; Single uses radio buttons and Multi supports select-all.
- The standalone Filter page shows active and inactive pills, Add filter, and Reset all. Menus allow selecting multiple values; each pill shows its first selected value and "(+N)" for additional selections, not as a selectable value. Dismiss buttons clear selections. This is an in-memory demonstration, not data filtering, and pills wrap at narrow widths. Table has no Filters switch or filter row.
- Empty tables and searches with no matches show the Figma "No items" state. Its "Add item" action adds a demo group and clears the search so the new item is visible.
- The table area hugs the initial three rows (169px including the header and border), keeps that minimum height for fewer rows or an empty state, and grows naturally for additional rows.
- The Loading section on the table page holds the full Fluent skeleton for three seconds, then reveals the header and rows at 400ms intervals and automatically replays after a one-second pause. The item count remains visible throughout. It starts when scrolled into view; timings simulate loading rather than fetching data. Checkbox placeholders match the controls' 16px width.
- Dialog playground with a single "Extra confirm" switch and no viewport control. Both variants match the linked Figma examples; extra confirmation requires typing the exact `{CONFIRM PHRASE}` before enabling OK. Live modals retain native focus management and Escape support and reset confirmation when reopened.
- Drawer page with the Figma 592px by 1048px specimen, Nav and Tabs switches, and Disabled, Enabled, and Processing footer states. Navigation adds Back and Refresh and uses the "Primary button" footer label; its navigation row stays inside the drawer with the title below it, matching the Nav reference. Tabs support keyboard selection. Processing replaces the footer actions with a non-actionable spinner button. Close and Cancel dismiss the preview; Open drawer restores it. The inline Fluent drawer keeps playground controls accessible without trapping focus.
- Picker page isolates the 544px field from the Figma drawer, with a People/Tags type control, searchable suggestions, multi-selection, and removable chips. People use the local Figma avatar assets; Tags are text-only. Switching type resets the demo selection and reopens suggestions without resizing the preview.
- Dismissible toasts with a Notification type dropdown (Success, Error, Informational), matching messages and status icons, and a validated form. Errors use an alert announcement; other types use status announcements.
- Global header, page header, and a composed admin template. Global header has no playground control row; its preview actions and Full/375px width buttons remain available.
- Control rows have no "Playground controls" label. The table's "Compact" switch toggles compact density.
- Page header controls cover breadcrumbs (None, Basic, or Environment selector), description, link, page actions, and tabs (None, Tabs, or Tabs with descriptions). The title stays fixed as "Page title". The environment menu and keyboard-accessible tabs update in-memory preview state. Page actions show the Figma Delete and Edit details examples without deleting real data; tab descriptions appear below the tabs.
- Component page headers have a single "View in Figma" link with a Figma icon. There are no Accessibility, Usage, or Design details sections below the preview.
- Full-width and 375px live previews with adjustable properties (except Dialog, Drawer, Picker, and Navigation, which have no viewport control). Each component reserves a fixed preview height for its built-in variants, so toggling playground controls never resizes the box. Unusually long custom text or additional demo rows remain accessible through internal scrolling.
- Color tokens, typography, spacing, and links to the corresponding Figma nodes.
- Responsive navigation with text-only page rows, Main template under Foundations alongside Color tokens and Typography & spacing, and a keyboard search shortcut: Ctrl/Cmd+K. Component search retains the Fluent focus underline without an extra outline box.

## Design source and scope

[Dragon Admin Center / General in Figma](https://www.figma.com/design/9HK1bvrcxNSso8vHFZFhXo/General?node-id=0-1)

The source components use Fluent UI React v9 controls under `FluentProvider` and `webLightTheme`, with Segoe UI, Figma-extracted colors, 14px/20px body text, and 4px control corners. Icons use Fluent System Icons, except the suite header and navigation hamburger, which intentionally use the legacy MDL2 icons shown in the source. Navigation follows the source's legacy MADS/Centro treatment using styled Fluent buttons rather than substituting a different Fluent v9 navigation design. Existing exported SVGs, the Dragon Copilot icon, navigation selection indicator, and the profile photo remain local assets.

The source dialog is 600px wide with 24px padding, an 8px radius, and Shadow 64; the success notification is 318px wide with 12px padding and Shadow 16. The table uses 33px headers and 45px rows (32px in the optional compact demo). The suite header is 48px high. The main template follows the source's navigation placeholder and error message bar rather than inventing a populated admin page.

The explorer shell is a custom documentation experience, not a screen from the source file. Overview thumbnails are schematic, not full-size component specimens. Example labels and data are fictional; actions affect in-memory demonstration state only. Responsive previews adapt available width without shrinking the source typography. These source measurements and icon packages are verified by browser tests; an exhaustive pixel-perfect comparison of every Figma variant is not implied.

This is an initial curated implementation, not an exhaustive conversion of every Figma page or a Storybook installation. Full data filtering, tree, detailed pattern guidance, and the complete accessibility specifications remain outside this initial catalog. "View in Figma" links to the component's Figma design, including the selected dialog variant.

The file includes Code Connect references to unrelated source paths that are not present in this empty starting workspace. Those unavailable implementations were not imported, and no new Code Connect mappings were published. The local implementations are in [src/components.tsx](src/components.tsx); catalog content and Figma links are in [src/catalog.ts](src/catalog.ts).
