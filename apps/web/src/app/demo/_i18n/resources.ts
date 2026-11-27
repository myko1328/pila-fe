export const demoResources = {
  ceb: {
    translation: {
      actions: {
        originalReference: "Ablihi ang orihinal nga reference",
        roadmap: "Tan-awa ang plano sa implementasyon",
      },
      demo: {
        eyebrow: "Lokal nga reproduction sa proof of concept",
        heading: "Dinhi magsugod ang Pila demo.",
        intro:
          "Kini ang dedikadong Next.js page diin kopyahon ang linked Claude artifact, feature matag feature. Aktibo na ang eksaktong mga kolor, type hierarchy, responsive frame, ug pinulongan; ang ubang controls ug mock interactions moabot sa nahibiling UI sprint.",
      },
      footer: {
        implemented: "Na-implement:",
        summary: "eksaktong visual foundation, Pila header, ug pinulongan",
        next: "Sunod: customer ug merchant role tabs",
      },
      header: {
        status: "Demo · sa kini nga tab ra",
        statusLabel: "Status sa demo: sa kini nga tab ra",
        tagline: "Pangita og serbisyo, tan-awa ang pila, kuha og numero.",
      },
      language: {
        bisaya: "Bisaya",
        english: "English",
        selectorLabel: "Pilia ang pinulongan",
      },
      palette: {
        ariaLabel: "Na-implement nga theme roles",
        background: "Background",
        primary: "Pangunang cyan",
        success: "Malampuson",
        surface: "Surface",
        warning: "Pasidaan",
      },
      roles: {
        ariaLabel: "Preview sa role",
        customer: "Kustomer ko",
        merchant: "Tag-iya ko sa shop",
      },
      shop: {
        helper: "Ang helper copy klarong mabasa nga dili makigkompetensya sa queue statistics.",
        name: "Sample Gupitan Express",
        price: "Gupit · ₱100 · 20 min",
        sample: "Sample",
        stats: {
          estimate: "Gibanabana nga hulat",
          estimateValue: "25m",
          spots: "Nahabilin nga lugar",
          spotsValue: "5",
          waiting: "Naghulat",
          waitingValue: "1",
        },
      },
    },
  },
  en: {
    translation: {
      actions: {
        originalReference: "Open original reference",
        roadmap: "View implementation plan",
      },
      demo: {
        eyebrow: "Local proof-of-concept reproduction",
        heading: "The Pila demo starts here.",
        intro:
          "This is the dedicated Next.js page where the linked Claude artifact will be reproduced feature by feature. Its exact colors, type hierarchy, responsive frame, and language state are now active; the remaining controls and mock interactions arrive in the rest of the UI sprint.",
      },
      footer: {
        implemented: "Implemented:",
        summary: "exact visual foundation, Pila header, and language state",
        next: "Next: customer and merchant role tabs",
      },
      header: {
        status: "Demo · this tab only",
        statusLabel: "Demo status: this tab only",
        tagline: "Find a service, check the line, take a number.",
      },
      language: {
        bisaya: "Bisaya",
        english: "English",
        selectorLabel: "Choose language",
      },
      palette: {
        ariaLabel: "Implemented theme roles",
        background: "Background",
        primary: "Primary cyan",
        success: "Success",
        surface: "Surface",
        warning: "Warning",
      },
      roles: {
        ariaLabel: "Role preview",
        customer: "I'm a customer",
        merchant: "I run a shop",
      },
      shop: {
        helper: "Helper copy stays readable without competing with queue statistics.",
        name: "Sample Gupitan Express",
        price: "Haircut · ₱100 · 20 min",
        sample: "Sample",
        stats: {
          estimate: "Est. wait",
          estimateValue: "25m",
          spots: "Spots left",
          spotsValue: "5",
          waiting: "Waiting",
          waitingValue: "1",
        },
      },
    },
  },
} as const;

export type DemoLocale = keyof typeof demoResources;

export const defaultDemoLocale: DemoLocale = "ceb";
