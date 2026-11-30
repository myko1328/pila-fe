import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import {
  createInitialDemoState,
  DemoStateProvider,
  demoStateReducer,
  formatClockTime,
  formatPeso,
  localizeService,
  resolveDemoLocale,
  selectCustomerShop,
  selectEmployeesForShop,
  selectMerchantShop,
  selectScheduleForShop,
  selectService,
  selectShopQueueMetrics,
  selectTicketsForShop,
  useDemoState,
} from ".";

describe("demo fixtures and selectors", () => {
  it("keeps every fixture relationship valid", () => {
    const state = createInitialDemoState();
    const { employees, schedules, services, shops, tickets } = state.fixtures;

    for (const shop of Object.values(shops)) {
      expect(schedules[shop.scheduleId]).toBeDefined();
      expect(services[shop.primaryService.serviceId]).toBeDefined();
      for (const offer of shop.services) {
        expect(services[offer.serviceId]).toBeDefined();
      }
    }

    for (const employee of Object.values(employees)) {
      expect(shops[employee.shopId]).toBeDefined();
      for (const serviceId of employee.serviceIds) {
        expect(services[serviceId]).toBeDefined();
      }
    }

    for (const ticket of Object.values(tickets)) {
      expect(shops[ticket.shopId]).toBeDefined();
      expect(services[ticket.serviceId]).toBeDefined();
      if (ticket.employeeId) {
        expect(employees[ticket.employeeId]).toBeDefined();
      }
    }
  });

  it("selects customer and merchant summaries from normalized fixture state", () => {
    const state = createInitialDemoState();
    const customerShop = selectCustomerShop(state);
    const merchantShop = selectMerchantShop(state);

    expect(customerShop.name).toBe("Sample Gupitan Express");
    expect(selectService(state).name).toEqual({ ceb: "Gupit", en: "Haircut" });
    expect(selectScheduleForShop(state, customerShop).weekday.closesAt).toBe("20:00");
    expect(selectTicketsForShop(state, customerShop)).toHaveLength(3);
    expect(selectEmployeesForShop(state, customerShop)).toHaveLength(2);
    expect(selectShopQueueMetrics(state, customerShop)).toEqual({
      availableStaff: 0,
      estimatedWaitMinutes: 25,
      onDutyStaff: 2,
      serving: 2,
      spotsLeft: 5,
      waiting: 1,
    });
    expect(selectShopQueueMetrics(state, merchantShop)).toEqual({
      availableStaff: 0,
      estimatedWaitMinutes: 45,
      onDutyStaff: 2,
      serving: 2,
      spotsLeft: 5,
      waiting: 3,
    });
  });

  it("formats fixture values for both supported locales", () => {
    const service = selectService(createInitialDemoState());

    expect(localizeService(service, "ceb")).toBe("Gupit");
    expect(localizeService(service, "en")).toBe("Haircut");
    expect(resolveDemoLocale("en")).toBe("en");
    expect(resolveDemoLocale("ceb-PH")).toBe("ceb");
    expect(formatPeso(12_000)).toBe("₱120");
    expect(formatClockTime("09:30")).toBe("9:30 AM");
    expect(formatClockTime("12:00")).toBe("12:00 PM");
    expect(formatClockTime("00:15")).toBe("12:15 AM");
  });
});

describe("demo state reducer", () => {
  it("updates each local selection without mutating fixture data", () => {
    const initial = createInitialDemoState();
    const merchant = demoStateReducer(initial, { role: "merchant", type: "select-role" });
    const service = demoStateReducer(merchant, { serviceId: "massage", type: "select-service" });
    const customerShop = demoStateReducer(service, {
      shopId: "sample-hilot-spa",
      type: "select-customer-shop",
    });
    const merchantShop = demoStateReducer(customerShop, {
      shopId: "sample-carwash",
      type: "select-merchant-shop",
    });

    expect(initial.selectedRole).toBe("customer");
    expect(merchant.selectedRole).toBe("merchant");
    expect(service.selectedServiceId).toBe("massage");
    expect(customerShop.customerShopId).toBe("sample-hilot-spa");
    expect(merchantShop.merchantShopId).toBe("sample-carwash");
    expect(merchantShop.fixtures).toBe(initial.fixtures);
  });
});

function StoreProbe() {
  const { dispatch, state } = useDemoState();

  return (
    <>
      <output>{state.selectedRole}</output>
      <button onClick={() => dispatch({ role: "merchant", type: "select-role" })} type="button">
        Select merchant
      </button>
    </>
  );
}

describe("DemoStateProvider", () => {
  it("provides isolated reducer-backed local state", () => {
    render(
      <DemoStateProvider>
        <StoreProbe />
      </DemoStateProvider>,
    );

    expect(screen.getByText("customer")).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Select merchant" }));
    expect(screen.getByText("merchant")).toBeVisible();
  });

  it("rejects consumers outside the provider", () => {
    expect(() => render(<StoreProbe />)).toThrow(
      "useDemoState must be used inside DemoStateProvider",
    );
  });
});
