import type {
  DailyHours,
  DemoLocale,
  DemoState,
  EmployeeFixture,
  ScheduleFixture,
  ServiceFixture,
  ShopFixture,
  ShopServiceFixture,
  TicketFixture,
} from "./types";

const serviceOrder = ["haircut", "shave", "massage", "car-wash", "check-up"] as const;

export type ServiceAvailability = {
  openShopCount: number;
  service: ServiceFixture;
};

export type CustomerShopResult = {
  isOpen: boolean;
  metrics: ShopQueueMetrics;
  offer: ShopServiceFixture;
  schedule: ScheduleFixture;
  shop: ShopFixture;
  status: ShopAvailabilityStatus;
};

export type ShopAvailabilityStatus = "closed" | "full" | "no-qualified-staff" | "open" | "too-late";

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

function clockMinutes(time: string): number {
  const [hours = "0", minutes = "0"] = time.split(":");
  return Number(hours) * 60 + Number(minutes);
}

export function isOpenAt(hours: DailyHours, time: string): boolean {
  const current = clockMinutes(time);
  return current >= clockMinutes(hours.opensAt) && current < clockMinutes(hours.closesAt);
}

export function selectServiceAvailability(state: DemoState): ServiceAvailability[] {
  return serviceOrder.map((serviceId) => {
    const openShopCount = Object.values(state.fixtures.shops).filter((shop) => {
      const offersService = shop.services.some((offer) => offer.serviceId === serviceId);
      const schedule = selectScheduleForShop(state, shop);

      return offersService && isOpenAt(schedule.weekday, state.sampleTime);
    }).length;

    return { openShopCount, service: state.fixtures.services[serviceId] };
  });
}

export function selectCustomerShopResults(state: DemoState): CustomerShopResult[] {
  return Object.values(state.fixtures.shops)
    .flatMap((shop) => {
      const offer = shop.services.find(
        (shopService) => shopService.serviceId === state.selectedServiceId,
      );

      if (!offer) {
        return [];
      }

      const schedule = selectScheduleForShop(state, shop);
      const metrics = selectShopQueueMetrics(state, shop);
      const isOpen = isOpenAt(schedule.weekday, state.sampleTime);
      const hasQualifiedStaff = selectEmployeesForShop(state, shop).some(
        (employee) => employee.onDuty && employee.serviceIds.includes(state.selectedServiceId),
      );
      const status = resolveShopAvailabilityStatus({
        closesAt: schedule.weekday.closesAt,
        durationMinutes: offer.durationMinutes,
        hasQualifiedStaff,
        isOpen,
        sampleTime: state.sampleTime,
        spotsLeft: metrics.spotsLeft,
      });

      return [
        {
          isOpen,
          metrics,
          offer,
          schedule,
          shop,
          status,
        },
      ];
    })
    .sort(
      (left, right) =>
        Number(right.status === "open") - Number(left.status === "open") ||
        left.metrics.estimatedWaitMinutes - right.metrics.estimatedWaitMinutes,
    );
}

type AvailabilityInput = {
  closesAt: string;
  durationMinutes: number;
  hasQualifiedStaff: boolean;
  isOpen: boolean;
  sampleTime: string;
  spotsLeft: number;
};

export function resolveShopAvailabilityStatus({
  closesAt,
  durationMinutes,
  hasQualifiedStaff,
  isOpen,
  sampleTime,
  spotsLeft,
}: AvailabilityInput): ShopAvailabilityStatus {
  if (!isOpen) {
    return "closed";
  }

  if (spotsLeft === 0) {
    return "full";
  }

  if (!hasQualifiedStaff) {
    return "no-qualified-staff";
  }

  if (clockMinutes(sampleTime) > clockMinutes(closesAt) - durationMinutes) {
    return "too-late";
  }

  return "open";
}

export function formatCutoffTime(closesAt: string, durationMinutes: number): string {
  const cutoff = clockMinutes(closesAt) - durationMinutes;
  const hours = Math.floor(cutoff / 60);
  const minutes = cutoff % 60;

  return formatClockTime(`${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`);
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
