import type { DomainEvent, EventBus, EventHandler, EventSubscription } from "./types.js";

export type OutboxSaveResult = {
  readonly outboxId: string;
};

export interface OutboxWriter {
  save(event: DomainEvent): Promise<OutboxSaveResult>;
}

export class InProcessEventBus implements EventBus {
  private readonly handlers = new Map<string, Set<EventHandler<DomainEvent>>>();
  private readonly outboxWriter: OutboxWriter | undefined;

  constructor(outboxWriter?: OutboxWriter) {
    this.outboxWriter = outboxWriter;
  }

  async publish<TEvent extends DomainEvent>(event: TEvent): Promise<void> {
    if (this.outboxWriter) {
      await this.outboxWriter.save(event);
    }

    const handlers = [
      ...(this.handlers.get(event.eventName) ?? new Set<EventHandler<DomainEvent>>()),
      ...(this.handlers.get("*") ?? new Set<EventHandler<DomainEvent>>()),
    ];

    await Promise.all(handlers.map((handler) => handler(event)));
  }

  subscribe<TEvent extends DomainEvent>(eventName: TEvent["eventName"] | "*", handler: EventHandler<TEvent>): EventSubscription {
    const key = String(eventName);
    const handlers = this.handlers.get(key) ?? new Set<EventHandler<DomainEvent>>();
    handlers.add(handler as EventHandler<DomainEvent>);
    this.handlers.set(key, handlers);

    return {
      unsubscribe: () => {
        handlers.delete(handler as EventHandler<DomainEvent>);
        if (handlers.size === 0) {
          this.handlers.delete(key);
        }
      },
    };
  }
}
