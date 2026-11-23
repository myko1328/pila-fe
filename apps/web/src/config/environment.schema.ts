const DEFAULT_APP_URL = "http://localhost:3000";
const DEFAULT_API_BASE_URL = "http://localhost:4000";

type EnvironmentInput = Readonly<Record<string, string | undefined>>;

export type WebPublicEnvironment = Readonly<{
  appUrl: string;
}>;

export type WebServerEnvironment = Readonly<{
  apiBaseUrl: string;
}>;

export type WebEnvironment = Readonly<{
  public: WebPublicEnvironment;
  server: WebServerEnvironment;
}>;

function parseHttpUrl(name: string, value: string | undefined, fallback: string): string {
  const candidate = value || fallback;

  try {
    const url = new URL(candidate);

    if (url.protocol !== "http:" && url.protocol !== "https:") {
      throw new Error("unsupported protocol");
    }
  } catch {
    throw new Error(
      `Invalid Pila web environment:\n- ${name} must be an absolute HTTP or HTTPS URL; received ${candidate}.`,
    );
  }

  return candidate;
}

export function parseWebPublicEnvironment(input: EnvironmentInput): WebPublicEnvironment {
  return {
    appUrl: parseHttpUrl("NEXT_PUBLIC_APP_URL", input.NEXT_PUBLIC_APP_URL, DEFAULT_APP_URL),
  };
}

export function parseWebServerEnvironment(input: EnvironmentInput): WebServerEnvironment {
  return {
    apiBaseUrl: parseHttpUrl("API_BASE_URL", input.API_BASE_URL, DEFAULT_API_BASE_URL),
  };
}

export function validateWebEnvironment(input: EnvironmentInput): WebEnvironment {
  return {
    public: parseWebPublicEnvironment(input),
    server: parseWebServerEnvironment(input),
  };
}
