import { demoFixtures } from "./fixtures";
import type { DemoRole, DemoState, ServiceId, ShopId } from "./types";

export type DemoAction =
  | { role: DemoRole; type: "select-role" }
  | { serviceId: ServiceId; type: "select-service" }
  | { shopId: ShopId; type: "select-customer-shop" }
  | { shopId: ShopId; type: "select-merchant-shop" };

export function createInitialDemoState(): DemoState {
  return {
    customerShopId: "gupitan-express",
    fixtures: demoFixtures,
    merchantShopId: "sample-barbershop",
    selectedRole: "customer",
    selectedServiceId: "haircut",
  };
}

export function demoStateReducer(state: DemoState, action: DemoAction): DemoState {
  if (action.type === "select-role") {
    return { ...state, selectedRole: action.role };
  }

  if (action.type === "select-service") {
    return { ...state, selectedServiceId: action.serviceId };
  }

  if (action.type === "select-customer-shop") {
    return { ...state, customerShopId: action.shopId };
  }

  return { ...state, merchantShopId: action.shopId };
}
