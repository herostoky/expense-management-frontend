# Expense Management Frontend

Next.js 15 (App Router) + React 19 + TypeScript + TailwindCSS 4 + shadcn/ui.

## Workflow rules

- Never commit or push. The user validates, commits, and pushes. You may suggest a commit message, nothing more.
- No em dashes or en dashes anywhere (docs, comments, commits, changelog). Use commas, colons, parentheses, or two sentences.
- No emojis anywhere (docs, comments, commits, changelog). Use plain text, e.g. status tags like (Done) / (Partial) / (Planned).
- Keep the Obsidian docs in [expense-manager-ui-docs/](expense-manager-ui-docs/) up to date.
- UI book: the live UI inventory is the in-app `/ui` route ([src/app/ui/](src/app/ui/)), covering pages, components, and colors.
- Before building a feature, check `/ui` and reuse what exists. After adding or changing any UI, update the matching `/ui` section in the same change.
- Keep [CHANGELOG.md](CHANGELOG.md) updated.
- Build must stay at 0 warnings, 0 errors, tests green. Verify with `pnpm build`, `pnpm lint`, and `pnpm test`.

## Principles

- Follow DRY and KISS.
- Use loading and error boundaries for async tasks.
- Use consistent patterns across designs.

## Testing

- Vitest + React Testing Library, jsdom environment. Config in `vitest.config.ts`, setup in `vitest.setup.ts`.
- Co-locate tests next to the code as `*.test.ts(x)` under `src/`.
- Run with `pnpm test`, or `pnpm test:watch` while developing.

## TypeScript and naming

- Strict typing, always.
- PascalCase for components and types. kebab-case for file names. camelCase for variables and props.
- Use the `@/` import alias for internal modules. Avoid deep relative imports like `../../../`.
- Group imports: external, then internal, then styles.
- Prefer destructuring over dot access.

## Syntax

- Always use curly braces for blocks, opening brace on the same line.
- Use self-closing tags where appropriate.
- Use `className` not `class`, `onClick` not `onclick`.

## Styling

- TailwindCSS utility-first classes. No inline styles.
- Compose classes in order: layout, spacing, color, effects.
- Clean, minimal, modern layout. Consistent color palette from `globals.css`.
- Mobile first and responsive: style for small screens first, then layer on `sm:` `md:` `lg:` breakpoints. Every page must work on mobile.
- Use max-width containers like `max-w-4xl` and pad page edges (`px-4 sm:px-6 lg:px-8`).
- Smooth transitions and animations on UI elements.
- Use `cursor-pointer` on buttons and links.

## Theming

- Dark and light mode via next-themes, defaulting to the system preference.
- Color tokens live in `src/app/globals.css` (`:root` and `.dark`), read through `@theme inline` var() mappings. Never hardcode colors (no `text-black`, `bg-white`); use tokens so both themes work.
- A global theme toggle lives in the root layout and appears on every page, fixed at the top right. Keep that corner clear of other controls. When an app shell or nav exists, move the toggle into it.

## Accessibility

- Use `aria-*` attributes where relevant.
- Use `alt` on images.

## Components

Always use the shadcn/ui primitives instead of raw HTML elements:

- `<Button>` not `<a>` or `<div>` for buttons.
- `<Link>` not `<a>` or `<div>` for navigation.
- `<Image>` not `<img>`.
- `<Input>` not `<input>`, `<Select>` not `<select>`, `<Textarea>` not `<textarea>`.
- `<Modal>`, `<Tooltip>`, `<Popover>`, `<Dropdown>`, `<Accordion>`, `<Tabs>` not `<div>` or `<span>`.
