# Pila shared UI primitives

UI-008 establishes the reusable component layer used by the customer and merchant interfaces.

The temporary component specimen is intentionally hidden from `/demo`; the primitives remain available
to the feature screens and retain their unit coverage.
The implementation lives in `apps/web/src/components/ui` and is displayed on `/demo` as a
localized state specimen.

## Components

- `Button` provides primary, secondary, and danger variants plus native disabled behavior.
- `Field` connects its label, hint, error, or success message to a native input.
- `Card` provides default, success, and error containers.
- `Tabs` implements the shared ARIA tab pattern and keyboard model used by the role selector.
- `Badge` provides default, success, warning, and error status treatments.
- `Metric` provides default, success, and warning queue-statistic treatments with optional help.

All components consume semantic Pila theme tokens. They do not hardcode separate light and dark
palettes, so the existing token switch remains the single theme source of truth.

## Interaction states

- Buttons and tabs expose hover, active, focus-visible, and disabled behavior where applicable.
- Fields expose default, hover, focus, disabled, error, and success behavior.
- Focus indicators use the semantic accent color and remain visible in both supported themes.
- Disabled native controls inherit the shared Pila disabled opacity and cursor treatment.

## Accessibility contract

- Buttons and fields retain native element semantics.
- Field descriptions are connected with `aria-describedby`; errors set `aria-invalid`.
- Tabs expose `tablist`, `tab`, `aria-selected`, `aria-controls`, and roving tab order.
- Left/right arrows cycle through tabs; `Home` and `End` select the first and last tab.
