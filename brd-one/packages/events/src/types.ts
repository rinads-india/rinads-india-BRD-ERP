import type { AggregateId, BranchId, EventName, TenantId, UserId, Uuid } from "@brd-one/shared";

export type DomainEventPayload = Record<string, unknown>;

export type DomainEvent<TPayload extends DomainEventPayload = DomainEventPayload, TEventName extends string = EventName | string> = {
  readonly eventId: Uuid;
  readonly eventName: TEventName;
  readonly aggregateType: string;
  readonly aggregateId: AggregateId;
  readonly tenantId: TenantId;
  readonly branchId: BranchId | null;
  readonly occurredAt: Date;
  readonly actorId: UserId | null;
  readonly correlationId: Uuid | null;
  readonly causationId: Uuid | null;
  readonly payload: TPayload;
  readonly schemaVersion: number;
};

export type EventHandler<TEvent extends DomainEvent = DomainEvent> = (event: TEvent) => Promise<void> | void;

export type EventSubscription = {
  readonly unsubscribe: () => void;
};

export interface EventBus {
  publish<TEvent extends DomainEvent>(event: TEvent): Promise<void>;
  subscribe<TEvent extends DomainEvent>(eventName: TEvent["eventName"] | "*", handler: EventHandler<TEvent>): EventSubscription;
}
