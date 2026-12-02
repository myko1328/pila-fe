export type ChangelogEntry = {
  date: string;
  displayDate: string;
  items: string[];
  sprint: string;
  summary: string;
  title: string;
};

export const changelogEntries: ChangelogEntry[] = [
  {
    date: "2026-12-02",
    displayDate: "December 2, 2026",
    items: [
      "Added deterministic open, closed, full, no-qualified-staff, and too-late-to-finish shop states.",
      "Connected each state to its own badge, customer message, wait-time treatment, and join-button behavior.",
      "Kept join actions available only when a shop can accept and finish the selected service.",
      "Added unit coverage for availability priority and boundary-time behavior.",
      "Added the proof-of-concept sample clock with real time, 10:00 AM, 2:00 PM, 6:45 PM, and 8:30 PM presets.",
      "Connected every clock choice to service counts, shop availability, cutoff messages, and join-button behavior.",
    ],
    sprint: "Sprint 3",
    summary:
      "Shop cards now explain whether a customer can join, while the sample clock makes every time-based state directly reviewable.",
    title: "Availability states and sample clock completed",
  },
  {
    date: "2026-12-01",
    displayDate: "December 1, 2026",
    items: [
      "Added the bilingual customer service selector with fixture-derived open-shop counts.",
      "Matched the artifact service selector with Haircut, Shave, Massage, Car wash, and Check-up.",
      "Connected service selection to the typed demo store and matching sample-shop preview.",
      "Translated the artifact customer layout into React with ordered shop availability cards, queue metrics, map links, cutoff times, and join actions.",
      "Moved implementation updates out of the demo footer and into this dedicated changelog.",
    ],
    sprint: "Sprint 3",
    summary:
      "Customer discovery is underway, beginning with a responsive service selector backed by the local proof-of-concept fixtures.",
    title: "Customer service discovery begins",
  },
  {
    date: "2026-11-30",
    displayDate: "November 30, 2026",
    items: [
      "Completed the exact color tokens, typography hierarchy, responsive frame, and Pila header.",
      "Added English and Bisaya language state plus accessible customer and merchant role tabs.",
      "Created reusable UI primitives and normalized fixtures for shops, services, schedules, employees, and tickets.",
      "Finished Sprint 2 with complete unit, component, build, and Playwright verification.",
    ],
    sprint: "Sprint 2",
    summary:
      "The proof-of-concept foundation now has a faithful visual system, bilingual navigation, accessible roles, and typed mock state.",
    title: "Interactive UI foundation completed",
  },
  {
    date: "2026-11-15",
    displayDate: "November 15, 2026",
    items: [
      "Established the pnpm monorepo with separate Next.js web and Express API applications.",
      "Added strict TypeScript, Biome, Vitest, React Testing Library, Playwright, and CI checks.",
      "Created typed environment boundaries, the shared application shell, and the Express API proxy.",
      "Prepared and verified the Cloudflare Workers deployment workflow for the frontend.",
    ],
    sprint: "Sprint 1",
    summary:
      "Pila started with a deployable frontend, an independently runnable API shell, and automated quality gates.",
    title: "Project foundation established",
  },
];
