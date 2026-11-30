import { fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it } from "vitest";

import type { DemoRole } from "@/features/demo-state";

import { DemoLocaleProvider } from "../_i18n/demo-locale-provider";
import { RoleTabs } from "./role-tabs";

function RoleTabsHarness() {
  const [role, setRole] = useState<DemoRole>("customer");

  return (
    <DemoLocaleProvider>
      <RoleTabs onRoleChange={setRole} selectedRole={role} />
      <div id={`${role}-role-panel`} role="tabpanel">
        {role}
      </div>
    </DemoLocaleProvider>
  );
}

describe("RoleTabs", () => {
  it("switches roles without navigation and exposes the selected tab", () => {
    render(<RoleTabsHarness />);

    const customer = screen.getByRole("tab", { name: "Kustomer ko" });
    const merchant = screen.getByRole("tab", { name: "Tag-iya ko sa shop" });

    expect(customer).toHaveAttribute("aria-selected", "true");
    expect(customer).toHaveAttribute("tabindex", "0");
    expect(merchant).toHaveAttribute("aria-selected", "false");
    expect(screen.getByRole("tabpanel")).toHaveTextContent("customer");

    fireEvent.click(merchant);

    expect(merchant).toHaveAttribute("aria-selected", "true");
    expect(merchant).toHaveAttribute("tabindex", "0");
    expect(customer).toHaveAttribute("tabindex", "-1");
    expect(screen.getByRole("tabpanel")).toHaveTextContent("merchant");
  });

  it("supports arrow, Home, and End keyboard navigation", () => {
    render(<RoleTabsHarness />);

    const customer = screen.getByRole("tab", { name: "Kustomer ko" });
    const merchant = screen.getByRole("tab", { name: "Tag-iya ko sa shop" });

    customer.focus();
    fireEvent.keyDown(customer, { key: "Tab" });
    expect(customer).toHaveFocus();
    expect(customer).toHaveAttribute("aria-selected", "true");

    fireEvent.keyDown(customer, { key: "ArrowRight" });
    expect(merchant).toHaveFocus();
    expect(merchant).toHaveAttribute("aria-selected", "true");

    fireEvent.keyDown(merchant, { key: "ArrowRight" });
    expect(customer).toHaveFocus();
    expect(customer).toHaveAttribute("aria-selected", "true");

    fireEvent.keyDown(customer, { key: "End" });
    expect(merchant).toHaveFocus();

    fireEvent.keyDown(merchant, { key: "Home" });
    expect(customer).toHaveFocus();

    fireEvent.keyDown(customer, { key: "ArrowLeft" });
    expect(merchant).toHaveFocus();
  });
});
