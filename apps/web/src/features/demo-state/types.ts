export type DemoLocale = "ceb" | "en";
export type DemoRole = "customer" | "merchant";
export type SampleClock = "real-time" | "10:00" | "14:00" | "18:45" | "20:30";

export type ServiceId = "car-wash" | "check-up" | "haircut" | "massage" | "shave";
export type ShopId =
  | "family-clinic"
  | "gupitan-express"
  | "sample-barbershop"
  | "sample-carwash"
  | "sample-hilot-spa";
export type EmployeeId =
  | "ben"
  | "carlo"
  | "dr-ana"
  | "jessa"
  | "jun"
  | "liza"
  | "mario"
  | "nina"
  | "rhea"
  | "tony";
export type ScheduleId =
  | "carwash-hours"
  | "clinic-hours"
  | "evening-hours"
  | "spa-hours"
  | "standard-hours";
export type TicketId = "b02" | "b03" | "b04" | "b05" | "b06" | "g01" | "g02" | "g03";

export type LocalizedText = Record<DemoLocale, string>;

export type ServiceFixture = {
  id: ServiceId;
  name: LocalizedText;
};

export type ShopServiceFixture = {
  durationMinutes: number;
  priceCentavos: number;
  serviceId: ServiceId;
};

export type ShopFixture = {
  address: string;
  estimatedWaitMinutes: number;
  id: ShopId;
  name: string;
  primaryService: ShopServiceFixture;
  scheduleId: ScheduleId;
  services: ShopServiceFixture[];
  waitingCapacity: number;
};

export type EmployeeFixture = {
  id: EmployeeId;
  name: string;
  onDuty: boolean;
  serviceIds: ServiceId[];
  shopId: ShopId;
};

export type DailyHours = {
  closesAt: string;
  opensAt: string;
};

export type ScheduleFixture = {
  id: ScheduleId;
  weekday: DailyHours;
  weekend: DailyHours | null;
};

export type TicketStatus = "serving" | "waiting";

export type TicketFixture = {
  customerName: string;
  employeeId: EmployeeId | null;
  id: TicketId;
  number: string;
  serviceId: ServiceId;
  shopId: ShopId;
  status: TicketStatus;
};

export type DemoFixtures = {
  employees: Record<EmployeeId, EmployeeFixture>;
  schedules: Record<ScheduleId, ScheduleFixture>;
  services: Record<ServiceId, ServiceFixture>;
  shops: Record<ShopId, ShopFixture>;
  tickets: Record<TicketId, TicketFixture>;
};

export type DemoState = {
  customerShopId: ShopId;
  fixtures: DemoFixtures;
  merchantShopId: ShopId;
  sampleClock: SampleClock;
  sampleTime: string;
  selectedRole: DemoRole;
  selectedServiceId: ServiceId;
};
