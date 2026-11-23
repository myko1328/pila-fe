import type { Metadata } from "next";

import { RouteArea } from "@/app/_components/route-area";

export const metadata: Metadata = {
  title: "Merchant",
  description: "The foundation route for Pila's merchant workspace.",
};

export default function MerchantPage() {
  return (
    <RouteArea
      area="merchant"
      title="Merchant workspace"
      description="This route will become the daily queue desk and shop-configuration experience. It contains no production merchant behavior yet."
    />
  );
}
