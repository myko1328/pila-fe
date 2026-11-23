import type { Metadata } from "next";

import { RouteArea } from "@/app/_components/route-area";

export const metadata: Metadata = {
  title: "Administration",
  description: "The reserved foundation route for future Pila administration tools.",
};

export default function AdminPage() {
  return (
    <RouteArea
      area="admin"
      title="Administration"
      description="This route is reserved for future platform administration. It intentionally contains no administrative operations or business API calls."
    />
  );
}
