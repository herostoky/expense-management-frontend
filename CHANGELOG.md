# Changelog

All notable changes to this project are documented in this file.

The format is based on Keep a Changelog, and this project adheres to Semantic Versioning.

## [Unreleased]

### Added

- Vitest test framework with React Testing Library, jsdom, and jest-dom matchers.
- Test scripts: `pnpm test` (single run) and `pnpm test:watch`.
- Initial tests: `cn` class-name utility and the `Button` component.
- Project CLAUDE.md consolidating coding conventions, principles, UI design, and workflow rules.
- In-app UI book at `/ui` (Overview, Pages, Components, Colors) as the living, interactive UI inventory. Guarded out of production (returns 404), with a theme toggle in its header.
- Pages and features map in the Obsidian vault at `expense-manager-ui-docs/UI/Pages and Features.md`.
- Dark and light mode via next-themes, defaulting to the system preference.
- Global theme toggle on every page, fixed at the top right (previously only on the UI book).
- Component registry with a test that fails if a primitive is added or removed without being listed in the UI book.
- Transactions list page (Partial, in progress on features/transaction-list).

### Changed

- Standardized on pnpm as the package manager, removed `package-lock.json`.
- Redesigned the color theme: neutral gray base, a single near-black primary, and one cohesive blue family for charts. Removed the unused sidebar token set.
- Set real app metadata in the root layout (was the default create-next-app title and description).

### Fixed

- Dark mode did not work: `@theme inline` hardcoded the token values, so Tailwind utilities never followed the `.dark` palette. Tokens now reference CSS variables.
- Dark mode was also never activated (no dark class on the document). next-themes now handles activation, defaulting to the system preference.
- Hero card title used a hardcoded `text-black` that was invisible in dark mode.
- Transactions page content touched the screen edges on mobile (no horizontal padding); added responsive page padding.
- Sign-up first and last name fields were cramped on narrow screens; they now stack below the `sm` breakpoint.
- Lint and build errors in `src/app/transactions/page.tsx` (unused `FilterIcon` import, unescaped apostrophe). Build, lint, and tests are now green.

## [0.1.0] - 2025-05-01

### Added

- Next.js 15 (App Router) project with React 19, TypeScript, and TailwindCSS 4.
- shadcn/ui component set: badge, button, card, checkbox, input, label, separator.
- Landing page composed of Hero, Features, and Footer sections.
- Sign-in and sign-up pages.
- Privacy policy and terms of service pages.
- `cn` class-name utility built on clsx and tailwind-merge.
- Project README and MIT license.
