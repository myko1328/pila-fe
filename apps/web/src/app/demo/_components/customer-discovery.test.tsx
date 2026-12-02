import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createInitialDemoState, type DemoState, DemoStateProvider } from "@/features/demo-state";

import { DemoLocaleProvider } from "../_i18n/demo-locale-provider";
import { CustomerDiscovery } from "./customer-discovery";

function renderDiscovery(configure: (state: DemoState) => void) {
  const state = structuredClone(createInitialDemoState());
  configure(state);

  render(
    <DemoLocaleProvider>
      <DemoStateProvider initialState={state}>
        <CustomerDiscovery />
      </DemoStateProvider>
    </DemoLocaleProvider>,
  );
}

function shopCard(name: RegExp) {
  const heading = screen.getByRole("heading", { level: 3, name });
  const card = heading.closest("article");

  if (!card) {
    throw new Error(`Missing shop card for ${name}`);
  }

  return within(card);
}

describe("CustomerDiscovery availability variants", () => {
  it("disables closed shops, hides their wait estimate, and shows the all-closed prompt", () => {
    renderDiscovery((state) => {
      state.sampleTime = "20:30";
    });

    const gupitan = shopCard(/Sample Gupitan Express/);
    expect(gupitan.getByText("Sirado", { exact: true })).toBeVisible();
    expect(gupitan.getByText("—")).toBeVisible();
    expect(gupitan.getByRole("button", { name: "Sirado karon" })).toBeDisabled();
    expect(screen.getByText("Sirado ang tanang shop karon.")).toBeVisible();
  });

  it("explains full and no-qualified-staff states and blocks joining", () => {
    renderDiscovery((state) => {
      state.fixtures.shops["sample-barbershop"].waitingCapacity = 3;
    });

    const fullShop = shopCard(/Sample Barbershop/);
    expect(fullShop.getByText("Puno", { exact: true })).toBeVisible();
    expect(fullShop.getByText("Puno na ang pila.")).toBeVisible();
    expect(fullShop.getByRole("button", { name: "Puno na ang pila" })).toBeDisabled();

    renderDiscovery((state) => {
      state.selectedServiceId = "massage";
      state.fixtures.employees.jessa.onDuty = false;
    });

    const unstaffedShop = shopCard(/Sample Hilot & Spa/);
    expect(unstaffedShop.getByText("Walay staff", { exact: true })).toBeVisible();
    expect(
      unstaffedShop.getByText("Walay naka-duty nga staff para niini nga serbisyo."),
    ).toBeVisible();
    expect(unstaffedShop.getByRole("button", { name: "Walay available nga staff" })).toBeDisabled();
  });

  it("keeps an open shop joinable while blocking a shop past its service cutoff", () => {
    renderDiscovery((state) => {
      state.sampleTime = "18:45";
    });

    expect(
      shopCard(/Sample Gupitan Express/).getByRole("button", { name: "Apil sa pila" }),
    ).toBeEnabled();

    const lateShop = shopCard(/Sample Barbershop/);
    expect(lateShop.getByText("Hapit magsira", { exact: true })).toBeVisible();
    expect(lateShop.getByText("Ulahi na aron mahuman sa dili pa magsira.")).toBeVisible();
    expect(lateShop.getByRole("button", { name: "Ulahi na sa pag-apil" })).toBeDisabled();
  });
});
