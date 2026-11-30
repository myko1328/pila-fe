import type {
  DemoLocale,
  DemoState,
  EmployeeFixture,
  ServiceFixture,
  ShopFixture,
  TicketFixture,
} from "./types";

export type ShopQueueMetrics = {
  availableStaff: number;
  estimatedWaitMinutes: number;
  onDutyStaff: number;
  serving: number;
  spotsLeft: number;
  waiting: number;
};

export function selectCustomerShop(state: DemoState): ShopFixture {
  return state.fixtures.shops[state.customerShopId];
}

export function selectMerchantShop(state: DemoState): ShopFixture {
  return state.fixtures.shops[state.merchantShopId];
}

export function selectService(state: DemoState): ServiceFixture {
  return state.fixtures.services[state.selectedServiceId];
}

export function selectScheduleForShop(state: DemoState, shop: ShopFixture) {
  return state.fixtures.schedules[shop.scheduleId];
}

export function selectTicketsForShop(state: DemoState, shop: ShopFixture): TicketFixture[] {
  return Object.values(state.fixtures.tickets).filter((ticket) => ticket.shopId === shop.id);
}

export function selectEmployeesForShop(state: DemoState, shop: ShopFixture): EmployeeFixture[] {
  return Object.values(state.fixtures.employees).filter((employee) => employee.shopId === shop.id);
}

export function selectShopQueueMetrics(state: DemoState, shop: ShopFixture): ShopQueueMetrics {
  const tickets = selectTicketsForShop(state, shop);
  const employees = selectEmployeesForShop(state, shop);
  const waiting = tickets.filter((ticket) => ticket.status === "waiting").length;
  const serving = tickets.filter((ticket) => ticket.status === "serving").length;
  const onDutyStaff = employees.filter((employee) => employee.onDuty).length;

  return {
    availableStaff: Math.max(0, onDutyStaff - serving),
    estimatedWaitMinutes: shop.estimatedWaitMinutes,
    onDutyStaff,
    serving,
    spotsLeft: Math.max(0, shop.waitingCapacity - waiting),
    waiting,
  };
}

export function localizeService(service: ServiceFixture, locale: DemoLocale): string {
  return service.name[locale];
}

export function formatPeso(priceCentavos: number): string {
  return `₱${priceCentavos / 100}`;
}

export function formatClockTime(time: string): string {
  const [hourText, minute] = time.split(":") as [string, string];
  const hour = Number(hourText);
  const period = hour >= 12 ? "PM" : "AM";
  const displayHour = hour % 12 || 12;

  return `${displayHour}:${minute} ${period}`;
}

export function resolveDemoLocale(language: string): DemoLocale {
  return language === "en" ? "en" : "ceb";
}
