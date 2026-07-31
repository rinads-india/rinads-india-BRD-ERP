import type { Database } from "../client.js";
import { DrizzleBookingRepository } from "./drizzle-booking-repository.js";
import { DrizzleCustomerRepository } from "./drizzle-customer-repository.js";
import { DrizzleLeadRepository } from "./drizzle-lead-repository.js";

export * from "./common.js";
export * from "./drizzle-booking-repository.js";
export * from "./drizzle-customer-repository.js";
export * from "./drizzle-lead-repository.js";
export * from "./tenant-session.js";

export function createDrizzleRepositories(db: Database) {
  return {
    leadRepository: new DrizzleLeadRepository(db),
    customerRepository: new DrizzleCustomerRepository(db),
    bookingRepository: new DrizzleBookingRepository(db),
  };
}
