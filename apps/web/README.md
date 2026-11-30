# Pila Web

The Next.js application for Pila, a service-discovery and virtual-queue platform for walk-in businesses.

## Requirements

- Node.js 24 or newer
- pnpm 11 or newer

## Run locally

```bash
pnpm install
pnpm dev
```

Open <http://localhost:3000>.

## Environment configuration

Copy `.env.example` to `.env.local` when local overrides are needed. `NEXT_PUBLIC_APP_URL` is browser-visible and must never contain a secret. `API_BASE_URL` is server-only and sets the Express origin used by the `/api/*` rewrite. Both values must be absolute HTTP or HTTPS URLs and retain localhost defaults when omitted. Configure `API_BASE_URL` in the frontend build environment when deploying against a hosted API.

## Available pages

- `/` - Initial Pila product page
- `/demo` - Local proof-of-concept reproduction surface
- `/roadmap` - Public sprint and feature implementation checklist
- `/customer` - Customer experience route shell
- `/merchant` - Merchant workspace route shell
- `/admin` - Reserved future administration route shell

All route areas render inside the root application shell. Next.js does not own business endpoints: requests under `/api/*` are rewritten to the separate Express application in `apps/api`, with the `/api` prefix removed. During the frontend-reproduction phase, `/api/health` is the only proxied operational endpoint used by the web application.

## Visual tokens

The canonical light and dark theme values are declared in `src/app/globals.css` as semantic `--pila-color-*` properties. Their sampled proof-of-concept values and usage rules are documented in `../../docs/PILA_THEME_TOKENS.md`. Disabled controls retain their semantic colors at the shared `--pila-opacity-disabled` value.

The proof-of-concept screens, controls, fixtures, and state transitions that those tokens support are recorded in `../../docs/PILA_POC_SCREEN_STATE_INVENTORY.md`. Use its stable `POC-*` identifiers when implementing or testing the reproduction.

The exact body and display families, semantic type sizes, weights, tracking, and line heights are documented in `../../docs/PILA_TYPOGRAPHY_TOKENS.md`.

The shared 980-pixel application frame, mobile/tablet gutters, safe-area behavior, and verified viewport measurements are documented in `../../docs/PILA_RESPONSIVE_FRAME.md`.

The reusable Pila wordmark, product statement, responsive header wrapping, and tab-local demo-status badge are documented in `../../docs/PILA_HEADER.md`.

The scoped `react-i18next` setup, Bisaya-default locale state, selector behavior, and translation coverage are documented in `../../docs/PILA_LOCALIZATION.md`.

The accessible customer and merchant role tabs, keyboard model, panel relationship, and reference geometry are documented in `../../docs/PILA_ROLE_TABS.md`.

The reusable button, field, card, tab, badge, and metric components and their supported interaction states are documented in `../../docs/PILA_UI_PRIMITIVES.md`.

The normalized sample fixtures, reducer-backed local store, selector boundary, and fixture integrity rules are documented in `../../docs/PILA_MOCK_STATE.md`.

## Roadmap source

The canonical sprint plan is stored at:

```text
../../docs/PILA_SPRINT_BLUEPRINT.md
```

The application generates typed roadmap data from that document before development and production builds. After changing the blueprint manually, regenerate it with:

```bash
pnpm roadmap:sync
```

Feature completion states are maintained in:

```text
src/data/roadmap-progress.ts
```

Use `done`, `in-progress`, or `planned`. Viewers can see the checklist but cannot alter the authoritative project status.

## Verification

```bash
pnpm lint
pnpm build
```

## Cloudflare Workers deployment

The OpenNext adapter and Wrangler configuration are committed so Cloudflare does not need to mutate the workspace during automatic framework detection.

Use these Workers Builds settings:

```text
Root directory: apps/web
Build command: None
Deploy command: pnpm deploy
```

Do not use `npx wrangler deploy` as the deploy command for this monorepo. The `deploy` package script builds the OpenNext Worker first and then deploys the generated output.

To create the Worker bundle without deploying:

```bash
pnpm cf:build
```
