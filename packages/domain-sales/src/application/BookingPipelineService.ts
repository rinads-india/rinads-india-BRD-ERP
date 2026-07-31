import type {
  BookingPipelineAction,
  BookingPipelineActor,
  BookingPipelineBooking,
  BookingPipelineFilters,
  BookingPipelineGhlStage,
  BookingPipelineListItem,
  BookingPipelineRecord,
  BookingPipelineStage,
  BookingPipelineStageCode,
  BookingPipelineStageStatus,
  BookingPipelineStageWorkspace,
  BookingPipelineStatus,
} from "../domain/models.js";
import type { BookingPipelineRepository, ServiceContext } from "../domain/ports.js";

export const bookingPipelineStageOrder = [
  "booking_verification",
  "clearance_allocation",
  "invoicing_accounts",
  "insurance_rto",
  "fitment_pdi",
  "delivery",
  "closed_won",
] as const satisfies readonly BookingPipelineStageCode[];

const stageLabels: Record<BookingPipelineStageCode, string> = {
  booking_verification: "Booking verification",
  clearance_allocation: "Clearance & allocation",
  invoicing_accounts: "Invoicing & accounts",
  insurance_rto: "Insurance & RTO",
  fitment_pdi: "Fitment & PDI",
  delivery: "Delivery",
  closed_won: "Closed won",
};

const stageStatusFor = (stageIndex: number, currentIndex: number): BookingPipelineStatus => {
  if (stageIndex < currentIndex) return "complete";
  if (stageIndex === currentIndex) return bookingPipelineStageOrder[stageIndex] === "closed_won" ? "approved" : "in_progress";
  return "pending";
};

const ghlStageStatusFor = (stageIndex: number, currentIndex: number): BookingPipelineStageStatus => {
  if (stageIndex < currentIndex) return "complete";
  if (stageIndex === currentIndex) return "current";
  return "pending";
};

const statusLabelFor = (stageCode: BookingPipelineStageCode, action: BookingPipelineAction): string => {
  if (action === "block") return `${stageLabels[stageCode]} blocked`;
  if (stageCode === "closed_won") return "Closed won";
  return `${stageLabels[stageCode]} in progress`;
};

function stageIndex(stageCode: BookingPipelineStageCode): number {
  const index = bookingPipelineStageOrder.indexOf(stageCode);

  if (index < 0) {
    throw new Error(`Unknown booking pipeline stage: ${stageCode}`);
  }

  return index;
}

function nextStage(currentStage: BookingPipelineStageCode, action: BookingPipelineAction): BookingPipelineStageCode {
  const index = stageIndex(currentStage);

  if (action === "block") {
    return currentStage;
  }

  if (action === "advance") {
    if (index >= bookingPipelineStageOrder.length - 1) {
      throw new Error("Booking pipeline is already at the final stage");
    }

    return bookingPipelineStageOrder[index + 1]!;
  }

  if (index === 0) {
    throw new Error("Booking pipeline is already at the first stage");
  }

  return bookingPipelineStageOrder[index - 1]!;
}

function updateStages(stages: readonly BookingPipelineStage[], targetStage: BookingPipelineStageCode): BookingPipelineStage[] {
  const currentIndex = stageIndex(targetStage);

  return stages.map((stage, index) => ({
    ...stage,
    status: stageStatusFor(index, currentIndex),
  }));
}

function updateGhlStages(
  stages: readonly BookingPipelineGhlStage[],
  targetStage: BookingPipelineStageCode,
  actor: BookingPipelineActor,
  action: BookingPipelineAction,
): BookingPipelineGhlStage[] {
  const now = new Date().toISOString();
  const currentIndex = stageIndex(targetStage);

  return stages.map((stage, index) => {
    const status = ghlStageStatusFor(index, currentIndex);
    const updatedStage: BookingPipelineGhlStage = {
      ...stage,
      status,
      owner: stage.code === targetStage && actor.name ? actor.name : stage.owner,
    };

    if (status === "current") {
      return {
        ...updatedStage,
        startedAt: stage.startedAt ?? now,
      };
    }

    if (status === "complete") {
      return {
        ...updatedStage,
        completedAt: stage.completedAt ?? now,
      };
    }

    if (stage.code === targetStage && action === "block") {
      return {
        ...updatedStage,
        blockers: ["Stage blocked for management review"],
      };
    }

    return updatedStage;
  });
}

function updateBooking(
  booking: BookingPipelineBooking,
  targetStage: BookingPipelineStageCode,
  action: BookingPipelineAction,
): BookingPipelineBooking {
  return {
    ...booking,
    currentStage: targetStage,
    status: statusLabelFor(targetStage, action),
    stages: updateStages(booking.stages, targetStage),
  };
}

function toListItem(record: BookingPipelineRecord): BookingPipelineListItem {
  const { booking } = record;
  const currentStage = booking.stages.find((stage) => stage.code === booking.currentStage);

  return {
    id: booking.id,
    customer: booking.customer.name,
    phone: booking.customer.phone,
    vehicle: `${booking.vehicle.model} ${booking.vehicle.variant}`,
    branch: booking.branch,
    amount: booking.amount,
    bookingDate: booking.bookingDate,
    expectedDelivery: booking.expectedDelivery,
    executive: booking.executive,
    currentStage: booking.currentStage,
    stageLabel: currentStage?.label ?? stageLabels[booking.currentStage],
    status: currentStage?.status ?? "in_progress",
    tatDays: booking.tatDays,
    sla: booking.sla,
    ageHours: 0,
    slaRisk: currentStage?.eta ?? "On track",
  };
}

export class BookingPipelineService {
  constructor(private readonly repository: BookingPipelineRepository) {}

  async getPipelineBooking(context: ServiceContext, id: string): Promise<BookingPipelineBooking | null> {
    const record = await this.repository.getPipelineBooking(context, id);
    return record?.booking ?? null;
  }

  async listPipelineBookings(
    context: ServiceContext,
    filters: BookingPipelineFilters = {},
  ): Promise<readonly BookingPipelineListItem[]> {
    const records = await this.repository.listPipelineBookings(context, filters);
    return records.map(toListItem);
  }

  async advanceStage(
    context: ServiceContext,
    bookingId: string,
    action: BookingPipelineAction,
    actor: BookingPipelineActor,
  ): Promise<BookingPipelineBooking> {
    const record = await this.repository.getPipelineBooking(context, bookingId);

    if (!record) {
      throw new Error(`Booking pipeline record not found: ${bookingId}`);
    }

    const fromStage = record.booking.currentStage;
    const toStage = nextStage(fromStage, action);
    const updatedRecord: BookingPipelineRecord = {
      booking: updateBooking(record.booking, toStage, action),
      detail: {
        ...record.detail,
        currentStage: toStage,
        ghlStages: updateGhlStages(record.detail.ghlStages, toStage, actor, action),
      },
    };

    await this.repository.savePipelineBooking(context, updatedRecord);
    const withActivity = await this.repository.appendPipelineActivity(context, bookingId, {
      action,
      actor,
      fromStage,
      toStage,
      at: new Date(),
    });

    return withActivity.booking;
  }

  async getStageWorkspace(
    context: ServiceContext,
    bookingId: string,
    stageCode: BookingPipelineStageCode,
  ): Promise<BookingPipelineStageWorkspace | null> {
    const record = await this.repository.getPipelineBooking(context, bookingId);

    if (!record) {
      return null;
    }

    const stage =
      record.detail.ghlStages.find((item) => item.code === stageCode) ??
      record.booking.stages.find((item) => item.code === stageCode);

    if (!stage) {
      throw new Error(`Stage ${stageCode} is not available for booking ${bookingId}`);
    }

    return {
      booking: record.booking,
      stage,
      detail: record.detail,
    };
  }
}
