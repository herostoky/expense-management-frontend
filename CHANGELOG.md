# Changelog

All notable changes to this project are documented in this file.

The format is based on Keep a Changelog, and this project adheres to Semantic Versioning.

## [Unreleased]

### Added

- Vitest test framework with React Testing Library, jsdom, and jest-dom matchers.
- Test scripts: `pnpm test` (single run) and `pnpm test:watch`.
- Initial tests: `cn` class-name utility and the `Button` component.
- Project CLAUDE.md consolidating coding conventions, principles, UI design, and workflow rules.
- In-app UI book at `/ui` (Overview, Pages, Components, Colors) as the living, interactive UI inventory.
- Pages and features map in the Obsidian vault at `expense-manager-ui-docs/UI/Pages and Features.md`.
- Transactions list page (Partial, in progress on features/transaction-list).

### Changed

- Standardized on pnpm as the package manager, removed `package-lock.json`.

### Fixed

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
