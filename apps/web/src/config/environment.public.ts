import { parseWebPublicEnvironment } from "./environment.schema";

export const publicEnvironment = parseWebPublicEnvironment({
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
});
