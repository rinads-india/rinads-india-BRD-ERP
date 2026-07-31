import { and, asc, desc, eq, isNull, lte, or, sql } from "drizzle-orm";
import type {
  DomainEvent,
  OutboxBatchOptions,
  OutboxRecord,
  OutboxRepository,
} from "@brd-one/events";

import type { Database } from "../client.js";
import { domainEvents, eventOutbox } from "../schema/index.js";
import { asRecord, requireRow } from "../adapters/common.js";

export type DrizzleOutboxStoreAppendOptions = {
  readonly topic?: string;
  readonly partitionKey?: string | null;
  readonly headers?: Record<string, string>;
};

type DomainEventRow = typeof domainEvents.$inferSelect;
type EventOutboxRow = typeof eventOutbox.$inferSelect;

const asStringRecord = (value: unknown): Record<string, string> =>
  Object.fromEntries(
    Object.entries(asRecord(value)).map(([key, entry]) => [key, String(entry)]),
  );

const serializeDomainEvent = (event: DomainEvent): Record<string, unknown> => ({
  ...event,
  occurredAt: event.occurredAt.toISOString(),
});

const reviveDomainEvent = (
  outboxPayload: unknown,
  domainEvent: DomainEventRow | null,
  outbox: EventOutboxRow,
): DomainEvent => {
  const payload = asRecord(outboxPayload);
  const occurredAt = payload.occurredAt
    ? new Date(String(payload.occurredAt))
    : (domainEvent?.occurredAt ?? outbox.createdAt);

  return {
    eventId: String(payload.eventId ?? domainEvent?.eventId ?? outbox.domainEventId) as DomainEvent["eventId"],
    eventName: String(payload.eventName ?? domainEvent?.eventType ?? outbox.topic),
    aggregateType: String(payload.aggregateType ?? domainEvent?.aggregateType ?? "unknown"),
    aggregateId: String(payload.aggregateId ?? domainEvent?.aggregateId ?? outbox.domainEventId) as DomainEvent["aggregateId"],
    tenantId: String(payload.tenantId ?? domainEvent?.tenantId ?? outbox.tenantId) as DomainEvent["tenantId"],
    branchId: (payload.branchId ?? domainEvent?.branchId ?? outbox.branchId ?? null) as DomainEvent["branchId"],
    occurredAt,
    actorId: (payload.actorId ?? null) as DomainEvent["actorId"],
    correlationId: (payload.correlationId ?? domainEvent?.correlationId ?? null) as DomainEvent["correlationId"],
    causationId: (payload.causationId ?? domainEvent?.causationId ?? null) as DomainEvent["causationId"],
    payload: asRecord(payload.payload ?? domainEvent?.payload ?? {}),
    schemaVersion: Number(payload.schemaVersion ?? domainEvent?.eventVersion ?? 1),
  };
};

export class DrizzleOutboxStore implements OutboxRepository {
  constructor(private readonly db: Database) {}

  async append(
    event: DomainEvent,
    options: DrizzleOutboxStoreAppendOptions = {},
  ): Promise<OutboxRecord> {
    const topic = options.topic ?? event.eventName;
    const partitionKey = options.partitionKey ?? event.aggregateId;
    const headers = {
      ...(options.headers ?? {}),
      eventName: event.eventName,
      aggregateType: event.aggregateType,
      schemaVersion: String(event.schemaVersion),
    };

    const [lastEvent] = await this.db
      .select({ sequenceNumber: domainEvents.sequenceNumber })
      .from(domainEvents)
      .where(
        and(
          eq(domainEvents.aggregateType, event.aggregateType),
          eq(domainEvents.aggregateId, event.aggregateId),
        ),
      )
      .orderBy(desc(domainEvents.sequenceNumber))
      .limit(1);
    const sequenceNumber = (lastEvent?.sequenceNumber ?? 0) + 1;

    await this.db.insert(domainEvents).values({
      tenantId: event.tenantId,
      branchId: event.branchId,
      eventId: event.eventId,
      aggregateType: event.aggregateType,
      aggregateId: event.aggregateId,
      eventType: event.eventName,
      eventVersion: event.schemaVersion,
      sequenceNumber,
      payload: event.payload,
      headers,
      correlationId: event.correlationId,
      causationId: event.causationId,
      occurredAt: event.occurredAt,
      createdBy: event.actorId,
      updatedBy: event.actorId,
    });

    const [outbox] = await this.db
      .insert(eventOutbox)
      .values({
        tenantId: event.tenantId,
        branchId: event.branchId,
        domainEventId: event.eventId,
        topic,
        partitionKey,
        payload: serializeDomainEvent(event),
        headers,
        status: "pending",
        attempts: 0,
        createdBy: event.actorId,
        updatedBy: event.actorId,
      })
      .returning();

    return this.toOutboxRecord(requireRow(outbox, `Outbox record for event ${event.eventId}`), event);
  }

  async listPending(options: OutboxBatchOptions): Promise<readonly OutboxRecord[]> {
    const rows = await this.db
      .select({
        outbox: eventOutbox,
        event: domainEvents,
      })
      .from(eventOutbox)
      .leftJoin(domainEvents, eq(eventOutbox.domainEventId, domainEvents.eventId))
      .where(
        and(
          isNull(eventOutbox.deletedAt),
          or(
            eq(eventOutbox.status, "pending"),
            and(
              eq(eventOutbox.status, "failed"),
              or(isNull(eventOutbox.nextAttemptAt), lte(eventOutbox.nextAttemptAt, options.now)),
            ),
          ),
        ),
      )
      .orderBy(asc(eventOutbox.nextAttemptAt), asc(eventOutbox.createdAt))
      .limit(options.limit);

    return rows.map(({ outbox, event }) =>
      this.toOutboxRecord(outbox, reviveDomainEvent(outbox.payload, event, outbox)),
    );
  }

  async markPublishing(recordId: string): Promise<void> {
    await this.db
      .update(eventOutbox)
      .set({
        status: "publishing",
        attempts: sql`${eventOutbox.attempts} + 1`,
        updatedAt: new Date(),
      })
      .where(eq(eventOutbox.id, recordId));
  }

  async markPublished(recordId: string, publishedAt: Date): Promise<void> {
    await this.db
      .update(eventOutbox)
      .set({
        status: "published",
        publishedAt,
        errorMessage: null,
        updatedAt: publishedAt,
      })
      .where(eq(eventOutbox.id, recordId));
  }

  async markFailed(recordId: string, error: Error, nextAttemptAt: Date): Promise<void> {
    await this.db
      .update(eventOutbox)
      .set({
        status: "failed",
        errorMessage: error.message.slice(0, 1000),
        nextAttemptAt,
        updatedAt: new Date(),
      })
      .where(eq(eventOutbox.id, recordId));
  }

  private toOutboxRecord(outbox: EventOutboxRow, event: DomainEvent): OutboxRecord {
    return {
      id: outbox.id,
      topic: outbox.topic,
      partitionKey: outbox.partitionKey,
      payload: event,
      headers: asStringRecord(outbox.headers),
      status: outbox.status as OutboxRecord["status"],
      attempts: outbox.attempts,
      nextAttemptAt: outbox.nextAttemptAt,
    };
  }
}
