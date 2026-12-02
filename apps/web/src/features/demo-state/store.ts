import { demoFixtures } from "./fixtures";
import type { DemoRole, DemoState, SampleClock, ServiceId, ShopId } from "./types";

export type DemoAction =
  | { role: DemoRole; type: "select-role" }
  | { serviceId: ServiceId; type: "select-service" }
  | { shopId: ShopId; type: "select-customer-shop" }
  | { shopId: ShopId; type: "select-merchant-shop" }
  | { sampleClock: SampleClock; sampleTime: string; type: "select-sample-clock" };

export function clockTimeFromDate(date: Date): string {
  return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
}

export function resolveSampleClockTime(sampleClock: SampleClock, now = new Date()): string {
  return sampleClock === "real-time" ? clockTimeFromDate(now) : sampleClock;
}

export function createInitialDemoState(): DemoState {
  return {
    customerShopId: "gupitan-express",
    fixtures: demoFixtures,
    merchantShopId: "sample-barbershop",
    sampleClock: "14:00",
    sampleTime: "14:00",
    selectedRole: "customer",
    selectedServiceId: "haircut",
  };
}

export function demoStateReducer(state: DemoState, action: DemoAction): DemoState {
  if (action.type === "select-role") {
    return { ...state, selectedRole: action.role };
  }

  if (action.type === "select-service") {
    const matchingShop = Object.values(state.fixtures.shops).find((shop) =>
      shop.services.some((offer) => offer.serviceId === action.serviceId),
    );

    return {
      ...state,
      customerShopId: matchingShop?.id ?? state.customerShopId,
      selectedServiceId: action.serviceId,
    };
  }

  if (action.type === "select-customer-shop") {
    return { ...state, customerShopId: action.shopId };
  }

  if (action.type === "select-sample-clock") {
    return { ...state, sampleClock: action.sampleClock, sampleTime: action.sampleTime };
  }

  return { ...state, merchantShopId: action.shopId };
}
