# Pila customer and merchant role tabs

UI-007 turns the proof-of-concept role selector into an accessible, localized tab interface on
the `/demo` page.

## Behavior

- The customer role is selected by default.
- Selecting a tab replaces the visible role panel without navigation or a page reload.
- The active role remains selected when the language changes.
- Left and right arrow keys cycle between roles.
- `Home` selects the customer role and `End` selects the merchant role.
- Only the selected tab participates in the normal tab order.

## Accessibility contract

- The container uses `role="tablist"` and a localized accessible label.
- Each control uses `role="tab"`, `aria-selected`, and `aria-controls`.
- Each panel uses `role="tabpanel"` and `aria-labelledby`.
- Focus moves with keyboard selection and receives a visible inset focus ring.

## Reference geometry

At desktop width, the reference tablist is 980 by 48 pixels. Its two equal tabs are 46 pixels
tall with 16-pixel, 700-weight labels, 8 by 14 pixel padding, and an 8-pixel outer radius.
