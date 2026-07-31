import type {
  BookingPipelineAction,
  BookingPipelineActor,
  BookingPipelineFilters,
  BookingPipelineRecord,
  BookingPipelineRepository,
  BookingPipelineStage,
  BookingPipelineStageCode,
  BookingPipelineStageStatus,
  BookingPipelineStatus,
  ServiceContext,
} from '@brd-one/domain-sales';
import { bookingPipelineDetail, bookingsList, pipelineBooking } from '@/lib/fixtures/booking-pipeline';

const stageOrder: readonly BookingPipelineStageCode[] = [
  'booking_verification',
  'clearance_allocation',
  'invoicing_accounts',
  'insurance_rto',
  'fitment_pdi',
  'delivery',
  'closed_won',
];

const stageStatusFor = (stageCode: BookingPipelineStageCode, currentStage: BookingPipelineStageCode): BookingPipelineStatus => {
  const stageIndex = stageOrder.indexOf(stageCode);
  const currentIndex = stageOrder.indexOf(currentStage);

  if (stageIndex < currentIndex) return 'complete';
  if (stageIndex === currentIndex) return stageCode === 'closed_won' ? 'approved' : 'in_progress';
  return 'pending';
};

const clone = <T>(value: T): T => structuredClone(value);

function stagesFor(currentStage: BookingPipelineStageCode): BookingPipelineStage[] {
  return pipelineBooking.stages.map((stage) => ({
    ...stage,
    status: stageStatusFor(stage.code, currentStage),
  }));
}

function buildRecord(seed: (typeof bookingsList)[number]): BookingPipelineRecord {
  const booking = {
    ...clone(pipelineBooking),
    id: seed.id,
    customer: {
      ...pipelineBooking.customer,
      name: seed.customer,
      phone: seed.phone,
      email: `${seed.customer.toLowerCase().replace(/[^a-z0-9]+/g, '.').replace(/\.$/, '')}@example.in`,
    },
    vehicle: {
      ...pipelineBooking.vehicle,
      model: seed.vehicle.split(' ')[0] ?? pipelineBooking.vehicle.model,
      variant: seed.vehicle,
      preferred: seed.vehicle,
    },
    bookingDate: seed.bookingDate,
    expectedDelivery: seed.expectedDelivery,
    amount: seed.amount,
    executive: seed.executive,
    branch: seed.branch,
    currentStage: seed.currentStage,
    status: seed.stageLabel,
    sla: seed.sla,
    tatDays: seed.tatDays,
    stages: stagesFor(seed.currentStage),
  };
  const detail = {
    ...clone(bookingPipelineDetail),
    bookingId: seed.id,
    currentStage: seed.currentStage,
    ghlStages: bookingPipelineDetail.ghlStages.map((stage) => {
      const status: BookingPipelineStageStatus =
        stageOrder.indexOf(stage.code) < stageOrder.indexOf(seed.currentStage)
          ? 'complete'
          : stage.code === seed.currentStage
            ? 'current'
            : 'pending';

      return {
        ...stage,
        status,
      };
    }),
  };

  return { booking, detail };
}

function matchesFilters(record: BookingPipelineRecord, filters: BookingPipelineFilters = {}): boolean {
  const query = filters.query?.trim().toLowerCase();

  if (filters.stage && record.booking.currentStage !== filters.stage) return false;
  if (filters.status && !record.booking.stages.some((stage) => stage.code === record.booking.currentStage && stage.status === filters.status)) {
    return false;
  }
  if (filters.branch && record.booking.branch !== filters.branch) return false;
  if (!query) return true;

  return [
    record.booking.id,
    record.booking.customer.name,
    record.booking.customer.phone,
    record.booking.vehicle.preferred,
    record.booking.branch,
    record.booking.executive,
  ]
    .join(' ')
    .toLowerCase()
    .includes(query);
}

function formatActivity(
  action: BookingPipelineAction,
  actor: BookingPipelineActor,
  fromStage: BookingPipelineStageCode,
  toStage: BookingPipelineStageCode,
  at: Date,
) {
  const time = new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    timeZone: 'Asia/Kolkata',
  }).format(at);

  return {
    time,
    title:
      action === 'block'
        ? `Blocked ${toStage.replace(/_/g, ' ')} for review`
        : `${action === 'advance' ? 'Advanced' : 'Reopened'} from ${fromStage.replace(/_/g, ' ')} to ${toStage.replace(/_/g, ' ')}`,
    actor: actor.name,
  };
}

export class InMemoryBookingPipelineRepository implements BookingPipelineRepository {
  private readonly records = new Map<string, BookingPipelineRecord>();

  constructor(seedRecords: readonly BookingPipelineRecord[] = bookingsList.map(buildRecord)) {
    for (const record of seedRecords) {
      this.records.set(record.booking.id, clone(record));
    }
  }

  async getPipelineBooking(_context: ServiceContext, id: string): Promise<BookingPipelineRecord | null> {
    const record = this.records.get(id);
    return record ? clone(record) : null;
  }

  async listPipelineBookings(
    _context: ServiceContext,
    filters: BookingPipelineFilters = {},
  ): Promise<readonly BookingPipelineRecord[]> {
    return Array.from(this.records.values()).filter((record) => matchesFilters(record, filters)).map(clone);
  }

  async savePipelineBooking(_context: ServiceContext, record: BookingPipelineRecord): Promise<BookingPipelineRecord> {
    this.records.set(record.booking.id, clone(record));
    return clone(record);
  }

  async appendPipelineActivity(
    _context: ServiceContext,
    bookingId: string,
    activity: {
      readonly action: BookingPipelineAction;
      readonly actor: BookingPipelineActor;
      readonly fromStage: BookingPipelineStageCode;
      readonly toStage: BookingPipelineStageCode;
      readonly at: Date;
    },
  ): Promise<BookingPipelineRecord> {
    const existing = this.records.get(bookingId);

    if (!existing) {
      throw new Error(`Booking pipeline record not found: ${bookingId}`);
    }

    const nextActivity = formatActivity(
      activity.action,
      activity.actor,
      activity.fromStage,
      activity.toStage,
      activity.at,
    );
    const updated: BookingPipelineRecord = {
      booking: {
        ...existing.booking,
        activities: [nextActivity, ...existing.booking.activities],
      },
      detail: {
        ...existing.detail,
        activityFeed: [
          {
            at: activity.at.toISOString(),
            actor: activity.actor.name,
            event: nextActivity.title,
          },
          ...((Array.isArray(existing.detail.activityFeed) ? existing.detail.activityFeed : []) as readonly object[]),
        ],
      },
    };

    this.records.set(bookingId, clone(updated));
    return clone(updated);
  }
}
