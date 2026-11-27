import type { Metadata } from "next";

import { DemoExperience } from "./_components/demo-experience";

export const metadata: Metadata = {
  title: "Local demo",
  description: "The in-code reproduction surface for the Pila proof of concept.",
};

export default function DemoPage() {
  return <DemoExperience />;
}
