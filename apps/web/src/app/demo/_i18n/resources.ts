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
        summary: "visual foundation, role tabs, UI primitives, ug typed mock state",
        next: "Kompleto ang Sprint 2 · sunod: customer discovery UI",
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
      primitives: {
        actionsLabel: "Mga state sa button",
        availableLabel: "Naka-duty nga staff",
        badgeDefault: "Default",
        badgeError: "Sayop",
        badgeSuccess: "Bukas",
        badgeWarning: "Hapit mapuno",
        customerName: "Juan",
        dangerAction: "Kuhaa",
        disabledAction: "Dili mahimo",
        errorLabel: "Sayop nga value",
        eyebrow: "Shared component system",
        fieldError: "Isulod ang hustong value.",
        fieldSuccess: "Andam na gamiton.",
        fieldsLabel: "Mga state sa field",
        heading: "Reusable UI primitives",
        intro:
          "Usa ka parehas nga component layer ang nagdumala sa controls, cards, status, ug queue metrics sa customer ug merchant screens.",
        nameHint: "Pangalan lang; ayaw iapil ang sensitibong detalye.",
        nameLabel: "Ngalan sa kustomer",
        primaryAction: "Pangunang aksyon",
        ready: "Andam",
        secondaryAction: "Ikaduhang aksyon",
        statusLabel: "Mga badge ug metric",
        successLabel: "Sakto nga value",
        validValue: "Gupit",
        waitHelper: "Base sa sample queue",
        waitingLabel: "Naghulat",
        waitLabel: "Gibanabana nga hulat",
      },
      roles: {
        ariaLabel: "Pilia ang role",
        customer: "Kustomer ko",
        merchant: "Tag-iya ko sa shop",
      },
      merchant: {
        eyebrow: "Shop",
        intro:
          "Andam na ang merchant role shell. Ang queue desk ug shop settings moabot sa ilang gitakdang UI sprints.",
        summary: "Bukas hangtod {{closesAt}} · {{onDuty}} ang naka-duty",
      },
      shop: {
        helper: "Ang helper copy klarong mabasa nga dili makigkompetensya sa queue statistics.",
        price: "{{service}} · {{price}} · {{duration}} min",
        sample: "Sample",
        stats: {
          estimate: "Gibanabana nga hulat",
          spots: "Nahabilin nga lugar",
          waiting: "Naghulat",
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
        summary: "visual foundation, role tabs, UI primitives, and typed mock state",
        next: "Sprint 2 complete · next: customer discovery UI",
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
      primitives: {
        actionsLabel: "Button states",
        availableLabel: "On-duty staff",
        badgeDefault: "Default",
        badgeError: "Error",
        badgeSuccess: "Open",
        badgeWarning: "Almost full",
        customerName: "Juan",
        dangerAction: "Remove",
        disabledAction: "Unavailable",
        errorLabel: "Invalid value",
        eyebrow: "Shared component system",
        fieldError: "Enter a valid value.",
        fieldSuccess: "Ready to use.",
        fieldsLabel: "Field states",
        heading: "Reusable UI primitives",
        intro:
          "One consistent component layer now powers controls, cards, status, and queue metrics across customer and merchant screens.",
        nameHint: "First name only; do not include sensitive details.",
        nameLabel: "Customer name",
        primaryAction: "Primary action",
        ready: "Ready",
        secondaryAction: "Secondary action",
        statusLabel: "Badge and metric states",
        successLabel: "Valid value",
        validValue: "Haircut",
        waitHelper: "Based on the sample queue",
        waitingLabel: "Waiting",
        waitLabel: "Estimated wait",
      },
      roles: {
        ariaLabel: "Choose role",
        customer: "I'm a customer",
        merchant: "I run a shop",
      },
      merchant: {
        eyebrow: "Shop",
        intro:
          "The merchant role shell is ready. Its queue desk and shop settings arrive in their scheduled UI sprints.",
        summary: "Open until {{closesAt}} · {{onDuty}} on duty",
      },
      shop: {
        helper: "Helper copy stays readable without competing with queue statistics.",
        price: "{{service}} · {{price}} · {{duration}} min",
        sample: "Sample",
        stats: {
          estimate: "Est. wait",
          spots: "Spots left",
          waiting: "Waiting",
        },
      },
    },
  },
} as const;

export type DemoLocale = keyof typeof demoResources;

export const defaultDemoLocale: DemoLocale = "ceb";
