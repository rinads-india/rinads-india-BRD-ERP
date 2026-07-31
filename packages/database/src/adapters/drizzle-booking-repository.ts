import { and, desc, eq } from "drizzle-orm";
import type {
  BookingEntity,
  BookingRepository,
  BookingcancelInput,
  BookingcollectamountInput,
  BookingconfirmInput,
  BookingcreatebookingInput,
  BookingcreateretailcommitmentInput,
  ServiceContext,
} from "@brd-one/domain-sales";

import type { Database } from "../client.js";
import {
  bookingAmounts,
  bookingCancellations,
  bookings,
  bookingStatusHistory,
  retailCommitments,
} from "../schema/index.js";
import {
  asDateOnly,
  asNullableDateOnly,
  asRecord,
  makeBusinessNumber,
  paiseToDecimalRupees,
  requireRow,
  tenantScopedConditions,
  tenantScopedWhere,
  toDomainEntity,
} from "./common.js";

type BookingRow = typeof bookings.$inferSelect;

function toBookingEntity(row: BookingRow, attributes: Record<string, unknown> = {}): BookingEntity {
  return toDomainEntity<BookingEntity>(row, row.status, row.bookingNumber, {
    ...attributes,
    bookingNumber: row.bookingNumber,
    enquiryId: row.enquiryId,
    quotationId: row.quotationId,
    customerId: row.customerId,
    salesExecutiveId: row.salesExecutiveId,
    teamLeadId: row.teamLeadId,
    bookingType: row.bookingType,
    brandCode: row.brandCode,
    modelCode: row.modelCode,
    variantId: row.variantId,
    colorId: row.colorId,
    fuelType: row.fuelType,
    transmission: row.transmission,
    bookingDate: row.bookingDate,
    expectedDeliveryDate: row.expectedDeliveryDate,
    committedDeliveryDate: row.committedDeliveryDate,
    priority: row.priority,
    bookingSource: row.bookingSource,
    allocationStatus: row.allocationStatus,
    allocatedVehicleId: row.allocatedVehicleId,
    financeRequired: row.financeRequired,
    insuranceRequired: row.insuranceRequired,
    exchangeEvaluationId: row.exchangeEvaluationId,
    onRoadAmount: row.onRoadAmount,
    remarks: row.remarks,
  });
}

export class DrizzleBookingRepository implements BookingRepository {
  constructor(private readonly db: Database) {}

  async list(context: ServiceContext): Promise<readonly BookingEntity[]> {
    const rows = await this.db
      .select()
      .from(bookings)
      .where(tenantScopedWhere(bookings, context))
      .orderBy(desc(bookings.createdAt))
      .limit(200);

    return rows.map((row) => toBookingEntity(row));
  }

  async getById(context: ServiceContext, bookingId: string): Promise<BookingEntity | null> {
    const [row] = await this.db
      .select()
      .from(bookings)
      .where(and(...tenantScopedConditions(bookings, context), eq(bookings.id, bookingId)))
      .limit(1);

    return row ? toBookingEntity(row) : null;
  }

  async createBooking(context: ServiceContext, input: BookingcreatebookingInput): Promise<BookingEntity> {
    const rawInput = asRecord(input);
    const brandCode = typeof rawInput.brandCode === "string" ? rawInput.brandCode : "MSIL";
    const modelCode = typeof rawInput.modelCode === "string" ? rawInput.modelCode : "UNKNOWN";
    const bookedAmount = paiseToDecimalRupees(input.bookedAmountPaise);

    const [row] = await this.db
      .insert(bookings)
      .values({
        tenantId: context.tenantId,
        branchId: context.branchId ?? null,
        bookingNumber: makeBusinessNumber("BK"),
        enquiryId: input.enquiryId,
        quotationId: input.quotationId,
        customerId: input.customerId,
        salesExecutiveId: context.actorId ?? null,
        bookingType: "retail",
        brandCode,
        modelCode,
        status: "booked",
        bookingDate: asDateOnly(),
        expectedDeliveryDate: asNullableDateOnly(input.expectedDeliveryDate),
        bookingSource: "showroom",
        allocationStatus: "pending",
        onRoadAmount: bookedAmount,
        remarks: typeof rawInput.remarks === "string" ? rawInput.remarks : null,
        metadata: { input },
        createdBy: context.actorId ?? null,
        updatedBy: context.actorId ?? null,
      })
      .returning();

    const booking = requireRow(row, "Created booking");

    await this.db.insert(bookingAmounts).values({
      tenantId: context.tenantId,
      branchId: booking.branchId,
      bookingId: booking.id,
      amountType: "booking_advance",
      amount: bookedAmount,
      taxAmount: "0.00",
      status: "received",
      receivedAt: new Date(),
      receivedBy: context.actorId ?? null,
      notes: "Initial booking amount captured with booking creation",
      createdBy: context.actorId ?? null,
      updatedBy: context.actorId ?? null,
    });

    return toBookingEntity(booking, { input });
  }

  async confirm(context: ServiceContext, input: BookingconfirmInput): Promise<BookingEntity> {
    return this.updateStatus(context, input.bookingId ?? input.id, input.status ?? "confirmed", input);
  }

  async cancel(context: ServiceContext, input: BookingcancelInput): Promise<BookingEntity> {
    const bookingId = input.bookingId ?? input.id;
    const booking = await this.updateStatus(context, bookingId, input.status ?? "cancelled", input);

    await this.db.insert(bookingCancellations).values({
      tenantId: context.tenantId,
      branchId: booking.branchId,
      bookingId: booking.id,
      cancellationNumber: makeBusinessNumber("CAN"),
      requestedBy: context.actorId ?? booking.id,
      reasonCategory: "customer_request",
      reasonCode: input.reason ?? "not_specified",
      refundAmount: input.amountPaise ? paiseToDecimalRupees(input.amountPaise) : "0.00",
      cancellationCharges: "0.00",
      approvalStatus: "pending",
      notes: input.remarks,
      createdBy: context.actorId ?? null,
      updatedBy: context.actorId ?? null,
    });

    return booking;
  }

  async collectAmount(
    context: ServiceContext,
    input: BookingcollectamountInput,
  ): Promise<BookingEntity> {
    const [booking] = await this.db
      .select()
      .from(bookings)
      .where(and(...tenantScopedConditions(bookings, context), eq(bookings.id, input.bookingId)))
      .limit(1);
    const existingBooking = requireRow(booking, `Booking ${input.bookingId}`);

    await this.db.insert(bookingAmounts).values({
      tenantId: context.tenantId,
      branchId: existingBooking.branchId,
      bookingId: input.bookingId,
      amountType: "receipt",
      amount: paiseToDecimalRupees(input.amountPaise),
      taxAmount: "0.00",
      paymentMode: input.mode,
      paymentReference: input.referenceNumber,
      receiptNumber: makeBusinessNumber("RCT"),
      receivedAt: new Date(),
      receivedBy: context.actorId ?? null,
      status: "received",
      createdBy: context.actorId ?? null,
      updatedBy: context.actorId ?? null,
    });

    return this.updateStatus(context, input.bookingId, "payment_collected", input);
  }

  async createRetailCommitment(
    context: ServiceContext,
    input: BookingcreateretailcommitmentInput,
  ): Promise<BookingEntity> {
    const bookingId = input.bookingId ?? input.id;
    const booking = await this.updateStatus(
      context,
      bookingId,
      input.status ?? "retail_commitment",
      input,
    );

    await this.db.insert(retailCommitments).values({
      tenantId: context.tenantId,
      branchId: booking.branchId,
      bookingId: booking.id,
      commitmentNumber: makeBusinessNumber("RC"),
      commitmentType: input.reason ?? "delivery_commitment",
      committedBy: context.actorId ?? booking.id,
      committedToCustomerAt: input.occurredAt,
      committedDeliveryDate: asNullableDateOnly(input.dueAt),
      promisedBenefit: input.remarks,
      estimatedCost: input.amountPaise ? paiseToDecimalRupees(input.amountPaise) : "0.00",
      ownerUserId: context.actorId ?? null,
      status: "open",
      createdBy: context.actorId ?? null,
      updatedBy: context.actorId ?? null,
    });

    return booking;
  }

  async updateById(
    context: ServiceContext,
    bookingId: string,
    input: Record<string, unknown>,
  ): Promise<BookingEntity> {
    const [row] = await this.db
      .update(bookings)
      .set({
        remarks: typeof input.remarks === "string" ? input.remarks : undefined,
        committedDeliveryDate:
          input.committedDeliveryDate instanceof Date
            ? asNullableDateOnly(input.committedDeliveryDate)
            : undefined,
        metadata: input,
        updatedAt: new Date(),
        updatedBy: context.actorId ?? null,
      })
      .where(and(...tenantScopedConditions(bookings, context), eq(bookings.id, bookingId)))
      .returning();

    return toBookingEntity(requireRow(row, `Booking ${bookingId}`), { input });
  }

  private async updateStatus(
    context: ServiceContext,
    bookingId: string | undefined,
    status: string,
    input: Record<string, unknown>,
  ): Promise<BookingEntity> {
    if (!bookingId) {
      throw new Error("Booking status update requires bookingId or id");
    }

    const [existing] = await this.db
      .select()
      .from(bookings)
      .where(and(...tenantScopedConditions(bookings, context), eq(bookings.id, bookingId)))
      .limit(1);
    const existingBooking = requireRow(existing, `Booking ${bookingId}`);

    const [row] = await this.db
      .update(bookings)
      .set({
        status,
        updatedAt: new Date(),
        updatedBy: context.actorId ?? null,
      })
      .where(and(...tenantScopedConditions(bookings, context), eq(bookings.id, bookingId)))
      .returning();

    await this.db.insert(bookingStatusHistory).values({
      tenantId: context.tenantId,
      branchId: existingBooking.branchId,
      bookingId,
      fromStatus: existingBooking.status,
      toStatus: status,
      changedBy: context.actorId ?? null,
      reasonCode: typeof input.reason === "string" ? input.reason : null,
      remarks: typeof input.remarks === "string" ? input.remarks : null,
      payload: input,
      createdBy: context.actorId ?? null,
      updatedBy: context.actorId ?? null,
    });

    return toBookingEntity(requireRow(row, `Booking ${bookingId}`), { input });
  }
}
