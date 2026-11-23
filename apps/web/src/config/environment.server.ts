import "server-only";

import { parseWebServerEnvironment } from "./environment.schema";

export const serverEnvironment = parseWebServerEnvironment(process.env);
