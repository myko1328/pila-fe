# Pila demo localization

UI-006 establishes the client-side localization boundary for the proof-of-concept reproduction.

## Architecture

- `i18next` owns the locale state and inline translation resources.
- `react-i18next` provides the scoped React context and `useTranslation` bindings.
- The demo creates its own i18next instance, preventing locale state from leaking into unrelated
  application routes.
- Bisaya (`ceb`) is the default locale and English (`en`) is the fallback.
- Translation resources ship in the application bundle, so locale changes require no network request
  and remain compatible with Cloudflare Workers.

## Selector contract

| Property              | Reference value                                       |
| --------------------- | ----------------------------------------------------- |
| Container             | Inline flex, 1px border, 8px radius, clipped overflow |
| Button padding        | 8px × 14px                                            |
| Minimum button height | 36px                                                  |
| Button weight         | 700                                                   |
| Selected state        | Accent background and on-accent text                  |
| Focus state           | 3px inset outline                                     |

The two native buttons expose their selected state through `aria-pressed`. Changing language updates
the current demo content without navigation or a page reload. Each button also declares its own
BCP 47 language code.

## Current translation coverage

The header, demo badge, role preview, proof-of-concept introduction, sample shop, queue metrics,
palette labels, actions, and implementation footer are available in both languages. Future screens
should add keys to the same scoped resources until the backend localization strategy is introduced.
