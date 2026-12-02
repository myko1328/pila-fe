# Pila service selector

UI-010 adds the first customer-discovery control to the `/demo` proof-of-concept reproduction.

## Behavior

- Presents Haircut, Shave, Massage, Car wash, and Check-up in the reference order.
- Uses the normalized service, shop, and schedule fixtures rather than component-owned sample data.
- Derives the canonical 2:00 PM open-shop counts as `2, 1, 1, 1, 1`.
- Stores the selected service in the reducer-backed demo state and selects its first matching sample shop.
- Updates service labels and supporting copy between English and Bisaya without navigation.
- Uses pressed-button semantics, visible focus treatment, and touch-friendly responsive layouts.

The default 2:00 PM sample and all four alternate clock choices reuse the same availability
selector. The control changes only the local mock state.
