# Pila customer discovery

UI-011 through UI-014 translate the approved artifact customer layout and its availability rules
into the `/demo` React tree.

## Structure

- The customer role panel begins directly with the service-selection card; reproduction-only
  headings, theme specimens, and implementation notes are excluded from the product UI.
- The selector exposes Haircut, Shave, Massage, Car wash, and Check-up in the reference order.
- The empty customer-ticket live region and hidden join sheet preserve the artifact structure for
  the later customer queue sprints without exposing unfinished controls.
- Matching shop cards render location, encoded Google Maps search, opening status, selected service,
  price, duration, queue metrics, closing cutoff, and the join action from typed fixtures.
- Results filter by the selected service and order open shops by estimated wait.
- Each result resolves exactly one availability status in this priority order: closed, full,
  no-qualified-staff, too-late-to-finish, then open.
- The resolved status controls the badge, explanatory text, wait-time display, and whether the join
  action is enabled. Only an open shop can be joined.

## Availability rules

- **Closed:** the sample time is outside the shop schedule. The estimated wait is hidden.
- **Full:** the waiting queue has reached the shop's configured capacity.
- **No qualified staff:** no on-duty employee can provide the selected service.
- **Too late:** the selected service would finish after closing time.
- **Open:** the schedule, capacity, staffing, and cutoff checks all pass.

The priority is intentional: a closed shop remains closed even if its queue is also full, and a full
shop is reported as full before staffing or cutoff checks are considered.

## Sample clock

The bottom-of-page sample-clock control exposes Real time, 10:00 AM, 2:00 PM, 6:45 PM, and 8:30 PM.
Changing it updates only the reducer-backed demo state. It immediately recalculates service counts,
shop status, cutoff eligibility, status messages, and join-button availability without changing the
device clock or navigating away. Real-time mode refreshes the effective local time every 30 seconds.

The default 2:00 PM Haircut view shows Sample Gupitan Express before Sample Barbershop, matching the
provided frontend reference.
