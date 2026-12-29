# Pages and Features

What exists in the frontend today, and how each screen maps to the backend [[Core Functionalities]] and [[Domain Model]].

> [!note] Two different statuses
> **Build status** is about the UI in this repo. **Backend status** is copied from [[Core Functionalities]] and tells you whether the data behind a screen actually works yet.
> Build legend: (Built) rendered and styled, (Static) hardcoded demo data, no state, (Not wired) controls render but do nothing, (Not built) no screen yet.

## Route map

| Route           | Page file                                                    | Purpose           | Build status                 | Auth              |
| --------------- | ------------------------------------------------------------ | ----------------- | ---------------------------- | ----------------- |
| `/`             | [page.tsx](../../src/app/page.tsx)                           | Landing page      | (Built)                      | Public            |
| `/sign-in`      | [sign-in/page.tsx](../../src/app/sign-in/page.tsx)           | Sign in form      | (Built), (Not wired)         | Public            |
| `/sign-up`      | [sign-up/page.tsx](../../src/app/sign-up/page.tsx)           | Registration form | (Built), (Not wired)         | Public            |
| `/privacy`      | [privacy/page.tsx](../../src/app/privacy/page.tsx)           | Privacy policy    | (Built, Static)              | Public            |
| `/terms`        | [terms/page.tsx](../../src/app/terms/page.tsx)               | Terms of service  | (Built, Static)              | Public            |
| `/transactions` | [transactions/page.tsx](../../src/app/transactions/page.tsx) | Transactions list | (Built, Static), (Not wired) | Should be private |

## Pages

### Landing (`/`)

Server component composed of three sections: [[UI Inventory#HeroSection]], [[UI Inventory#FeaturesSection]], [[UI Inventory#FooterSection]].

- Hero with headline, subcopy, and two calls to action: Sign Up (to `/sign-up`), Sign In (to `/sign-in`).
- A decorative Expense Overview card (hardcoded bars and three sample rows).
- Features grid driven by a local `features` array (three items, emoji icons).
- Footer with brand, a Features anchor (`#features`), an external Contact link, and a copyright line.

### Sign in (`/sign-in`)

- Email and password fields, a Sign in submit button, Google and GitHub buttons.
- Links: Forgot password (`/forgot-password`), Sign up (`/sign-up`), Terms (`/terms`), Privacy (`/privacy`).
- Covers [[Core Functionalities]] "Sign in" (Backend: Partial). Form has no submit handler yet.

### Sign up (`/sign-up`)

- Fields: first name, last name, email, password, confirm password, plus a Terms agreement checkbox.
- Create account submit button, Google and GitHub buttons.
- Links: Sign in (`/sign-in`), Terms, Privacy.
- Covers [[Core Functionalities]] "Sign up" (Backend: Partial). Collects first and last name, which the [[Domain Model]] `User` does not store. Form has no submit handler yet.

### Privacy (`/privacy`) and Terms (`/terms`)

- Static legal content rendered from a local array of sections. Brand link home and a Back to Home button.
- No backend involvement.

### Transactions (`/transactions`)

The one product screen. Entirely hardcoded demo data today.

- Five summary cards: Income, Expenses, Owed to You, You Owe, Current Assets, each with a percentage Badge.
- A month header with previous and next navigation and a List or Calendar view toggle.
- Transactions grouped by day (three day groups), each row showing an icon, title, category badge, wallet, note, amount, and time.
- A Load More Transactions button in the footer.
- Maps to several domain features at once: expenses, income, loans (Owed to You is `Lent`,
  You Owe is `Borrowed`), and the derived wallet Balance (Current Assets). See [[Domain Model#Read model (not an aggregate)]].

## Feature coverage (domain to screen)

| Domain feature                               | Backend        | Screen                                           | Build status |
| -------------------------------------------- | -------------- | ------------------------------------------------ | ------------ |
| Sign up                                      | Partial        | `/sign-up`                                       | Not wired    |
| Sign in                                      | Partial        | `/sign-in`                                       | Not wired    |
| Sign out                                     | Planned        | none                                             | Not built    |
| See wallets with balance                     | Planned        | partial on `/transactions` (Current Assets only) | Static       |
| Add / rename / remove wallet                 | Done / Planned | none                                             | Not built    |
| See / add / edit expense types, income types | mixed          | none                                             | Not built    |
| Log expense                                  | Done           | New Transaction button only                      | Not wired    |
| See expenses (history, filters)              | Planned        | `/transactions` (no filters)                     | Static       |
| Log income                                   | Partial        | New Transaction button only                      | Not wired    |
| Transfers (make, list)                       | Done / Planned | none                                             | Not built    |
| Loans (open, repay, view, list)              | Done / Planned | read only on `/transactions`                     | Static       |
| Dashboard and reporting                      | Planned        | summary cards on `/transactions`                 | Static       |
| Settings (currency)                          | Planned        | none                                             | Not built    |

## Gaps and inconsistencies

Flagging these because they will bite later if left unrecorded.

- **Currency mismatch.** Every mockup shows amounts in **MGA** (Malagasy ariary). [[Core Functionalities]] says the one supported currency is **MUR** (Mauritian rupee). Pick one before wiring money formatting.
- **No app shell.** There is no nav, header, or sign-out anywhere. `/transactions` is reachable only by typing the URL. There is no authenticated layout and no route protection.
- **Dead link.** `/sign-in` links to `/forgot-password`, which has no page.
- **Default metadata.** [layout.tsx](../../src/app/layout.tsx) still exports the create-next-app title ("Create Next App") and description. Every page except the landing sets its own title,
  so the landing tab reads "Create Next App".
- **Sign up collects names the model does not have.** `User` in the [[Domain Model]] has Email and Password only, no first or last name.
- **Category scheme is richer than the domain.** The transactions mockup uses two-level categories (Food/Groceries, Housing/Rent, and so on).
  The domain models flat `ExpenseType` and `IncomeType` names only.
- **Wallet demo data exceeds the limit.** The mockup shows four wallet names (Personal Wallet, Bank Account, Cash, Credit Card).
  The domain caps wallets at three per user and seeds defaults named Card and Cash.
- **Stale demo dates.** Hero shows August 2023, transactions show July 2023.

See [[UI Inventory]] for the component and control level detail behind these screens.
