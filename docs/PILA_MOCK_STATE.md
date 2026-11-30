# Pila typed fixtures and local mock state

UI-009 establishes the backend-independent domain layer that drives the proof-of-concept UI.
The implementation lives in `apps/web/src/features/demo-state`.

## Fixture model

The normalized fixture graph contains:

- five service definitions with English and Bisaya names;
- five sample shops with service offers, prices, durations, capacity, and wait estimates;
- three reusable weekly schedule profiles;
- ten employees with shop membership, duty state, and service skills;
- eight sample queue tickets across waiting and serving states.

Stable string-union identifiers connect every shop, service, schedule, employee, and ticket. Unit
tests verify every fixture reference so a missing relationship fails before the UI can ship.

## Store architecture

`DemoStateProvider` owns a reducer-backed store scoped to the local demo. It deliberately has no
browser persistence or backend effects. Its selection state currently includes:

- active customer or merchant role;
- selected customer shop;
- selected merchant shop;
- selected service.

Reducer actions replace only selection state and retain the normalized fixtures. Future mock UI
sprints can extend the action union for queue transitions without changing component data access.

## Selector boundary

Components read fixtures through typed selectors rather than importing fixture objects directly.
Selectors currently provide:

- selected customer and merchant shops;
- selected service and shop schedule;
- shop-scoped employees and tickets;
- waiting, serving, on-duty, available-staff, remaining-capacity, and wait metrics;
- localized service names, peso prices, and 12-hour clock labels.

The `/demo` customer card, merchant summary, role selection, and primitive metrics now use this
store. No displayed shop name, service name, price, duration, schedule, or queue count is hardcoded
inside those components.
