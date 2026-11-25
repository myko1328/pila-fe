# Pila proof-of-concept screen and state inventory

This document is the implementation contract for reproducing the Pila proof of concept in the
Next.js frontend. It records the behavior observed in the source artifact on 2026-11-25. The
artifact is a tab-local demo: changing its sample clock or queue data does not persist outside that
browser tab.

## Evidence and traceability

- `Observed` means the state was reproduced directly in the running artifact.
- `Recorded` means the state and its copy were present in the artifact, but the complete transition
  was not exercised during this pass.
- Every row has a stable inventory ID that future implementation issues and tests can reference.
- Values, shops, prices, durations, people, and queue numbers below are sample fixtures, not product
  policy.

## Global shell

| ID      | State or control | Expected behavior                                                                                                                          | Evidence |
| ------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| POC-G01 | Product header   | Shows the Pila name, short service/queue proposition, and `Demo · stays in this tab` badge.                                                | Observed |
| POC-G02 | Language         | `English` and `Bisaya` are mutually exclusive controls; Bisaya is the initial language and changing it updates customer and merchant copy. | Observed |
| POC-G03 | Role             | `I'm a customer` and `I run a shop` switch between the customer and merchant workspaces without navigation.                                | Observed |
| POC-G04 | Sample clock     | Offers Real time, 10:00 AM, 2:00 PM, 6:45 PM, and 8:30 PM; selection changes only the viewer's opening-hours calculations.                 | Observed |

## Customer workspace

| ID      | Screen or state   | Trigger                                        | Expected behavior                                                                                                                                                                                     | Evidence |
| ------- | ----------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| POC-C01 | Service discovery | Open the customer workspace.                   | Shows Haircut, Shave, Massage, Car wash, and Check-up with an `open now` count.                                                                                                                       | Observed |
| POC-C02 | Shop result       | Select a service.                              | Each matching shop shows sample name, barangay/city and map link, opening status, service price and duration, waiting/serving/free-staff counts, estimated wait, spots left, cutoff, and join action. | Observed |
| POC-C03 | Join sheet        | Select an enabled `Join queue`.                | Shows shop, service, price, required first-name field, `Get my number`, `Cancel`, and a privacy/sample-data note.                                                                                     | Observed |
| POC-C04 | Join validation   | Submit the join sheet without a name.          | Native required-field validation prevents submission.                                                                                                                                                 | Observed |
| POC-C05 | Waiting ticket    | Submit a valid first name.                     | Shows ticket number, first name, service, shop, people ahead, approximate wait, and `Leave the queue`; shop counts and spots update.                                                                  | Observed |
| POC-C06 | Already joined    | Hold an active ticket and view results.        | Other join actions are disabled with `You already have a number`.                                                                                                                                     | Observed |
| POC-C07 | Called ticket     | Merchant assigns the ticket to an employee.    | Ticket changes to `It's your turn!` and identifies the employee/chair.                                                                                                                                | Observed |
| POC-C08 | Completed ticket  | Merchant marks the active ticket done.         | Ticket changes to `Thanks for coming in!`.                                                                                                                                                            | Observed |
| POC-C09 | No-show ticket    | Merchant marks the active ticket as a no-show. | Shows `You were marked as not present. You can join again.` and releases the customer to rejoin.                                                                                                      | Observed |
| POC-C10 | Leave ticket      | Select `Leave the queue`.                      | Removes the customer's waiting ticket and releases the customer to join again. This destructive transition was recorded but not exercised.                                                            | Recorded |

## Customer availability and disabled states

| ID      | State               | Fixture/trigger                                                       | Expected behavior                                                                                                                      | Evidence |
| ------- | ------------------- | --------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| POC-A01 | Open                | 2:00 PM, any seeded service.                                          | Open shops show `Open until …`, a numeric estimate and spots-left value, a cutoff, and an enabled join action when otherwise eligible. | Observed |
| POC-A02 | Open but late       | 6:45 PM, Haircut at Sample Barbershop.                                | Shop remains visually open, but join is disabled with `Too late to finish before closing`.                                             | Observed |
| POC-A03 | Closed              | 8:30 PM, Haircut.                                                     | Shop shows closed/next-opening copy, `—` estimate, and a disabled join action with `Closed right now`.                                 | Observed |
| POC-A04 | Full                | Set Sample Barbershop waiting count to its capacity of eight or more. | Spots left is `0`; join is disabled with `The queue is full`.                                                                          | Observed |
| POC-A05 | No eligible staff   | An open service has no on-duty employee with that skill.              | Join is disabled with `No staff on duty for this service`.                                                                             | Recorded |
| POC-A06 | Service not offered | Evaluate a shop against a service it does not offer.                  | Join is unavailable with `This shop does not offer this service`.                                                                      | Recorded |
| POC-A07 | View-only           | Open a view-only customer link.                                       | Queue data remains readable, but join is disabled with `View-only link: you can look but not join`.                                    | Recorded |

### Sample-clock availability matrix

The counts below are the open-shop badges observed for the five services, in the order Haircut,
Shave, Massage, Car wash, and Check-up.

| Clock    | Open-shop counts | Notable state                                                                    |
| -------- | ---------------- | -------------------------------------------------------------------------------- |
| 10:00 AM | 2, 1, 1, 1, 1    | All seeded service categories have an open result.                               |
| 2:00 PM  | 2, 1, 1, 1, 1    | Canonical fully-open reproduction fixture.                                       |
| 6:45 PM  | 2, 1, 1, 0, 0    | Some shops are closed; Sample Barbershop is open but too late for a new Haircut. |
| 8:30 PM  | 0, 0, 1, 0, 0    | Only the massage fixture remains open.                                           |

## Merchant workspace

| ID      | Screen or state       | Trigger                                                       | Expected behavior                                                                                                                                  | Evidence |
| ------- | --------------------- | ------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| POC-M01 | Shop switcher         | Open the merchant workspace.                                  | Lists all five sample shops and an `Add a shop` action; selection refreshes the desk and settings.                                                 | Observed |
| POC-M02 | Queue desk            | Select `Queue desk`.                                          | Shows shop opening status/on-duty count, being-served cards, call-next action, walk-in form, daily stats, start-new-day action, and waiting cards. | Observed |
| POC-M03 | No free employee      | Every compatible on-duty employee is serving.                 | `Call next` cannot advance the queue and explains `No free staff for the next customer.`                                                           | Observed |
| POC-M04 | Complete service      | Select `Done` on a serving card.                              | Removes the serving card, increments served-today, and frees the assigned employee.                                                                | Observed |
| POC-M05 | Mark no-show          | Select `No-show` on a serving card.                           | Removes the serving card, increments no-shows, frees the employee, and updates the linked customer ticket.                                         | Observed |
| POC-M06 | Call next             | A compatible employee is free; select `Call next`.            | Moves the earliest compatible waiting ticket into service and assigns the free employee.                                                           | Observed |
| POC-M07 | Call specific ticket  | Select `Call now` on a waiting card.                          | Moves that compatible ticket into service when an eligible employee is free.                                                                       | Observed |
| POC-M08 | Add walk-in           | Submit a required customer name and selected offered service. | Allocates the next shop-prefixed number, appends the waiting card, and updates the waiting count.                                                  | Observed |
| POC-M09 | Remove waiting ticket | Select `Remove` on a waiting card.                            | Removes that ticket from the queue. This destructive transition was recorded but not exercised.                                                    | Recorded |
| POC-M10 | New day               | Select `Start a new day`.                                     | First selection changes to `Tap again to clear {n} tickets`; confirmation clears the day's tickets and counters.                                   | Recorded |
| POC-M11 | New shop              | Select `Add a shop`.                                          | Adds/selects `New shop`, opens Store settings, and starts with zero employees on duty.                                                             | Observed |

## Store settings

| ID      | Group          | Fields and behavior                                                                                                                                                 | Evidence |
| ------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| POC-S01 | Store identity | Shop name, location/map label, and maximum customers who can wait at once.                                                                                          | Observed |
| POC-S02 | Hours          | Monday–Sunday open checkbox plus opening/closing time fields; closed days disable their time inputs; `Copy Monday to all days` is available.                        | Observed |
| POC-S03 | Services       | Offered checkbox, price in pesos, and duration in minutes for Haircut, Shave, Massage, Car wash, and Check-up; price/duration inputs are disabled when not offered. | Observed |
| POC-S04 | Employees      | Employee name, on-duty checkbox, removable row, and per-service skill checkboxes; supports `Add an employee`.                                                       | Observed |
| POC-S05 | Save           | `Save changes` applies settings to customer availability, estimates, and merchant staffing in the tab-local model.                                                  | Recorded |

## Seed fixtures needed for reproduction

| Shop                   | Location                     | Hours observed                                             | Offered service fixtures              | Initial queue/staff fixture                                  |
| ---------------------- | ---------------------------- | ---------------------------------------------------------- | ------------------------------------- | ------------------------------------------------------------ |
| Sample Barbershop      | Brgy. Tipolo, Mandaue City   | 9:00 AM–7:00 PM weekdays/Saturday; 10:00 AM–5:00 PM Sunday | Haircut ₱120/25 min; Shave ₱80/15 min | Two serving, three waiting, two on duty; waiting capacity 8. |
| Sample Gupitan Express | Brgy. Banilad, Mandaue City  | Open until 8:00 PM in the 2:00 PM fixture                  | Haircut ₱100/20 min                   | Two serving, one waiting, two staff positions.               |
| Sample Hilot & Spa     | Brgy. Subangan, Mandaue City | Open until 9:00 PM in the 2:00 PM fixture                  | Massage ₱350/60 min                   | Two serving, two waiting, two staff positions.               |
| Sample Carwash         | Brgy. Basak, Mandaue City    | Open until 6:00 PM in the 2:00 PM fixture                  | Car wash ₱180/35 min                  | One serving, no waiting, one of two staff free.              |
| Sample Family Clinic   | Brgy. Centro, Mandaue City   | Open until 5:00 PM in the 2:00 PM fixture                  | Check-up ₱350/20 min                  | One serving, three waiting, one staff position.              |

## Required implementation checkpoints

- [x] Customer discovery, result, join, validation, and ticket states inventoried.
- [x] Merchant queue desk, store settings, and add-shop states inventoried.
- [x] Queue waiting, serving, completed, no-show, walk-in, and daily-reset transitions inventoried.
- [x] English and Bisaya language modes inventoried.
- [x] Real-time and four sample-clock options inventoried.
- [x] Enabled, already-joined, late, closed, full, no-staff, not-offered, and view-only join states inventoried.
- [x] Seed shop, service, hours, staffing, and queue fixtures recorded.

UI-001 is complete when this inventory remains the traceable reference for the proof-of-concept
reproduction work and new implementation differences are intentionally documented here.
