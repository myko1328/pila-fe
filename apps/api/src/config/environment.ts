const DEFAULT_API_HOST = "0.0.0.0";
const DEFAULT_API_PORT = 4000;
const NODE_ENVIRONMENTS = ["development", "production", "test"] as const;

export type ApiEnvironment = Readonly<{
  host: string;
  nodeEnv: (typeof NODE_ENVIRONMENTS)[number];
  port: number;
}>;

type EnvironmentInput = Readonly<Record<string, string | undefined>>;

export function resolvePort(value?: string): number {
  if (value === undefined || value === "") {
    return DEFAULT_API_PORT;
  }

  const port = Number(value);

  if (!Number.isInteger(port) || port < 0 || port > 65_535) {
    throw new Error(`PORT must be an integer between 0 and 65535; received ${value}.`);
  }

  return port;
}

export function parseApiEnvironment(input: EnvironmentInput): ApiEnvironment {
  const issues: string[] = [];
  const host = input.API_HOST?.trim() || DEFAULT_API_HOST;
  const nodeEnv = input.NODE_ENV ?? "development";
  let port = DEFAULT_API_PORT;

  if (input.API_HOST !== undefined && input.API_HOST.trim() === "") {
    issues.push("API_HOST must not be empty when it is provided.");
  }

  if (!NODE_ENVIRONMENTS.some((value) => value === nodeEnv)) {
    issues.push(`NODE_ENV must be one of ${NODE_ENVIRONMENTS.join(", ")}; received ${nodeEnv}.`);
  }

  try {
    port = resolvePort(input.PORT);
  } catch (error: unknown) {
    issues.push(error instanceof Error ? error.message : "PORT is invalid.");
  }

  if (issues.length > 0) {
    throw new Error(`Invalid Pila API environment:\n- ${issues.join("\n- ")}`);
  }

  return {
    host,
    nodeEnv: nodeEnv as ApiEnvironment["nodeEnv"],
    port,
  };
}

export const apiEnvironment = parseApiEnvironment(process.env);
