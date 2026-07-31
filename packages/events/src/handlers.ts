import type { EventName } from "@brd-one/shared";

import type { DomainEvent, EventBus, EventHandler, EventSubscription } from "./types.js";

export type EventPayloadMap = Record<string, Record<string, unknown>>;

export type TypedDomainEvent<
  TPayloadMap extends EventPayloadMap,
  TEventName extends keyof TPayloadMap & string,
> = DomainEvent<TPayloadMap[TEventName], TEventName>;

export type TypedEventHandlers<TPayloadMap extends EventPayloadMap> = {
  readonly [TEventName in keyof TPayloadMap & string]?: EventHandler<TypedDomainEvent<TPayloadMap, TEventName>>;
};

export class HandlerRegistry<TPayloadMap extends EventPayloadMap = Record<EventName, Record<string, unknown>>> {
  private readonly handlers = new Map<string, Set<EventHandler<DomainEvent>>>();

  register<TEventName extends keyof TPayloadMap & string>(
    eventName: TEventName,
    handler: EventHandler<TypedDomainEvent<TPayloadMap, TEventName>>,
  ): EventSubscription {
    const handlers = this.handlers.get(eventName) ?? new Set<EventHandler<DomainEvent>>();
    handlers.add(handler as EventHandler<DomainEvent>);
    this.handlers.set(eventName, handlers);

    return {
      unsubscribe: () => {
        handlers.delete(handler as EventHandler<DomainEvent>);
        if (handlers.size === 0) {
          this.handlers.delete(eventName);
        }
      },
    };
  }

  registerMany(handlers: TypedEventHandlers<TPayloadMap>): readonly EventSubscription[] {
    return Object.entries(handlers).map(([eventName, handler]) =>
      this.register(eventName as keyof TPayloadMap & string, handler as EventHandler<TypedDomainEvent<TPayloadMap, keyof TPayloadMap & string>>),
    );
  }

  attachTo(bus: EventBus): readonly EventSubscription[] {
    return [...this.handlers.entries()].flatMap(([eventName, handlers]) =>
      [...handlers].map((handler) => bus.subscribe(eventName, handler)),
    );
  }
}
