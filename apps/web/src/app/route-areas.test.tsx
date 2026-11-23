import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import AdminPage from "./admin/page";
import CustomerPage from "./customer/page";
import MerchantPage from "./merchant/page";

const routeAreas = [
  { component: CustomerPage, heading: "Customer queue" },
  { component: MerchantPage, heading: "Merchant workspace" },
  { component: AdminPage, heading: "Administration" },
] as const;

describe("application route areas", () => {
  it.each(routeAreas)("renders the $heading foundation shell", ({ component: Page, heading }) => {
    render(<Page />);

    expect(screen.getByRole("heading", { level: 1, name: heading })).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("Route shell ready");
    expect(screen.getByRole("link", { name: "Pila home" })).toHaveAttribute("href", "/");
  });
});
