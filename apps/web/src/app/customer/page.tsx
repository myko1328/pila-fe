import type { Metadata } from "next";

import { RouteArea } from "@/app/_components/route-area";

export const metadata: Metadata = {
  title: "Customer",
  description: "The foundation route for Pila's customer queue experience.",
};

export default function CustomerPage() {
  return (
    <RouteArea
      area="customer"
      title="Customer queue"
      description="This route will become the service-discovery, queue-joining, and ticket-tracking experience. It contains no production queue behavior yet."
    />
  );
}
