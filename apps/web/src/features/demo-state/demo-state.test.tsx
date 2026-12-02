import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import {
  clockTimeFromDate,
  createInitialDemoState,
  DemoStateProvider,
  demoStateReducer,
  formatClockTime,
  formatCutoffTime,
  formatPeso,
  isOpenAt,
  localizeService,
  resolveDemoLocale,
  resolveSampleClockTime,
  resolveShopAvailabilityStatus,
  selectCustomerShop,
  selectCustomerShopResults,
  selectEmployeesForShop,
  selectMerchantShop,
  selectScheduleForShop,
  selectService,
  selectServiceAvailability,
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
      estimatedWaitMinutes: 15,
      onDutyStaff: 2,
      serving: 2,
      spotsLeft: 5,
      waiting: 1,
    });
    expect(selectShopQueueMetrics(state, merchantShop)).toEqual({
      availableStaff: 0,
      estimatedWaitMinutes: 40,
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
    expect(formatCutoffTime("19:00", 25)).toBe("6:35 PM");
    const localMorning = new Date(2026, 11, 2, 7, 5);
    expect(clockTimeFromDate(localMorning)).toBe("07:05");
    expect(resolveSampleClockTime("real-time", localMorning)).toBe("07:05");
    expect(resolveSampleClockTime("18:45", localMorning)).toBe("18:45");
  });

  it("derives canonical open-shop counts from services and schedules", () => {
    const state = createInitialDemoState();

    expect(selectServiceAvailability(state).map(({ openShopCount }) => openShopCount)).toEqual([
      2, 1, 1, 1, 1,
    ]);
    expect(
      selectCustomerShopResults(state).map(({ metrics, shop }) => [
        shop.name,
        metrics.estimatedWaitMinutes,
      ]),
    ).toEqual([
      ["Sample Gupitan Express", 15],
      ["Sample Barbershop", 40],
    ]);
    expect(isOpenAt({ closesAt: "19:00", opensAt: "09:00" }, "18:59")).toBe(true);
    expect(isOpenAt({ closesAt: "19:00", opensAt: "09:00" }, "19:00")).toBe(false);

    state.sampleTime = "18:45";
    expect(selectServiceAvailability(state).map(({ openShopCount }) => openShopCount)).toEqual([
      2, 1, 1, 0, 0,
    ]);
    state.sampleTime = "20:30";
    expect(selectServiceAvailability(state).map(({ openShopCount }) => openShopCount)).toEqual([
      0, 0, 1, 0, 0,
    ]);
  });

  it("resolves every shop availability variant in priority order", () => {
    const available = {
      closesAt: "19:00",
      durationMinutes: 25,
      hasQualifiedStaff: true,
      isOpen: true,
      sampleTime: "14:00",
      spotsLeft: 5,
    };

    expect(resolveShopAvailabilityStatus(available)).toBe("open");
    expect(resolveShopAvailabilityStatus({ ...available, isOpen: false, spotsLeft: 0 })).toBe(
      "closed",
    );
    expect(resolveShopAvailabilityStatus({ ...available, spotsLeft: 0 })).toBe("full");
    expect(resolveShopAvailabilityStatus({ ...available, hasQualifiedStaff: false })).toBe(
      "no-qualified-staff",
    );
    expect(resolveShopAvailabilityStatus({ ...available, sampleTime: "18:45" })).toBe("too-late");
    expect(resolveShopAvailabilityStatus({ ...available, sampleTime: "18:35" })).toBe("open");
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
    const sampleClock = demoStateReducer(merchantShop, {
      sampleClock: "18:45",
      sampleTime: "18:45",
      type: "select-sample-clock",
    });

    expect(initial.selectedRole).toBe("customer");
    expect(merchant.selectedRole).toBe("merchant");
    expect(service.selectedServiceId).toBe("massage");
    expect(service.customerShopId).toBe("sample-hilot-spa");
    expect(customerShop.customerShopId).toBe("sample-hilot-spa");
    expect(merchantShop.merchantShopId).toBe("sample-carwash");
    expect(sampleClock.sampleClock).toBe("18:45");
    expect(sampleClock.sampleTime).toBe("18:45");
    expect(merchantShop.fixtures).toBe(initial.fixtures);

    const stateWithoutOffers = structuredClone(initial);
    for (const shop of Object.values(stateWithoutOffers.fixtures.shops)) {
      shop.services = [];
    }
    const unmatchedService = demoStateReducer(stateWithoutOffers, {
      serviceId: "massage",
      type: "select-service",
    });
    expect(unmatchedService.customerShopId).toBe(initial.customerShopId);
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
