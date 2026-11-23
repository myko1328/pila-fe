# @pila/configuration

Shared TypeScript and other application configuration. Repository-wide linting, formatting, import organization, and framework rules are configured in the root `biome.json`.

Applications extend the strict TypeScript baseline with:

```json
{
  "extends": "../../packages/configuration/tsconfig.base.json"
}
```

Biome enables its recommended Next.js, React, test, and Playwright domains for the monorepo and applies one consistent standard to both applications.
