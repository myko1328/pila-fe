# Pila theme tokens

These values were sampled from the rendered proof of concept and are the canonical color contract for the frontend. Components use semantic custom properties instead of copying hexadecimal values.

| Semantic role   | Light     | Dark      | CSS token                   |
| --------------- | --------- | --------- | --------------------------- |
| Page background | `#ECEFED` | `#0D1614` | `--pila-color-background`   |
| Surface         | `#FFFFFF` | `#15211E` | `--pila-color-surface`      |
| Soft surface    | `#E2E8E5` | `#1D2B27` | `--pila-color-surface-soft` |
| Border          | `#D2DAD6` | `#26342F` | `--pila-color-border`       |
| Primary text    | `#13201D` | `#E6EEEB` | `--pila-color-text`         |
| Muted text      | `#51615C` | `#9BADA7` | `--pila-color-text-muted`   |
| Primary cyan    | `#0B6477` | `#5CC6DB` | `--pila-color-accent`       |
| Text on cyan    | `#FFFFFF` | `#06222A` | `--pila-color-on-accent`    |
| Success         | `#117A56` | `#3DCB95` | `--pila-color-success`      |
| Text on success | `#FFFFFF` | `#04281B` | `--pila-color-on-success`   |
| Warning         | `#9A5B00` | `#E8A93C` | `--pila-color-warning`      |
| Danger          | `#B3261E` | `#FF8A80` | `--pila-color-danger`       |
| Ticket stub     | `#F2C230` | `#F2C230` | `--pila-color-ticket`       |
| Text on ticket  | `#1B1608` | `#1B1608` | `--pila-color-on-ticket`    |

Disabled controls use `--pila-opacity-disabled: 0.45` and retain their semantic foreground and background colors. This matches the proof of concept more accurately than assigning a separate disabled gray.

The light palette is the default. The dark palette activates through the system preference unless `data-theme="light"` is present, and it can be selected explicitly with `data-theme="dark"` on the root element.

Legacy `--pila-*` aliases remain available while the existing foundation pages migrate to the semantic names. New components should use the `--pila-color-*` tokens directly.
