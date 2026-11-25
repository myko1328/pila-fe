# Pila typography tokens

UI-003 reproduces the proof-of-concept text hierarchy with self-hosted fonts supplied by
`next/font`.

## Font families

| Role                  | Reference family                            | Application token     | Weights  |
| --------------------- | ------------------------------------------- | --------------------- | -------- |
| Body and controls     | Atkinson Hyperlegible, Segoe UI, system UI  | `--pila-font-body`    | 400, 700 |
| Brand and display     | Big Shoulders Display, Arial Narrow, Impact | `--pila-font-display` | 700, 900 |
| Technical identifiers | Geist Mono                                  | `--font-geist-mono`   | Variable |

The current Google Fonts catalog exposes the reference display family through the `Big_Shoulders`
Next.js loader. The application keeps the reference's `Big Shoulders Display` semantic name in its
CSS variable.

## Hierarchy

| Role            | Class                   | Size    | Weight | Additional treatment                             |
| --------------- | ----------------------- | ------- | ------ | ------------------------------------------------ |
| Body            | inherited               | 1rem    | 400    | 1.45 line height                                 |
| Pila logo       | `.pila-type-logo`       | 2.6rem  | 900    | Display family, 0.9 line height, 0.01em tracking |
| Section heading | `.pila-type-section`    | 1.35rem | 700    | Display family, uppercase, 0.03em tracking       |
| Card title      | `.pila-type-card-title` | 1.55rem | 900    | Display family, 1.05 line height                 |
| Queue statistic | `.pila-type-stat`       | 1.6rem  | 900    | Display family, tabular numbers                  |
| Helper text     | `.pila-type-helper`     | 0.85rem | 400    | Muted where appropriate                          |
| Metadata        | `.pila-type-meta`       | 0.8rem  | 400    | Demo status and secondary information            |
| Badge           | `.pila-type-badge`      | 0.78rem | 700    | Compact status text                              |
| Sample tag      | `.pila-type-tag`        | 0.72rem | 700    | Display family, uppercase, 0.06em tracking       |
| Metric label    | `.pila-type-label`      | 0.68rem | 700    | Uppercase, 0.08em tracking                       |

The proof of concept keeps these values fixed across viewport sizes. Responsive behavior comes from
wrapping and layout changes rather than shrinking task-critical text. This preserves a 16-pixel body
size on both mobile and desktop.
