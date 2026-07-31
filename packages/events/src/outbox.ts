import type { DomainEvent, EventBus } from "./types.js";

export type OutboxRecordStatus = "pending" | "publishing" | "published" | "failed";

export type OutboxRecord = {
  readonly id: string;
  readonly topic: string;
  readonly partitionKey: string | null;
  readonly payload: DomainEvent;
  readonly headers: Record<string, string>;
  readonly status: OutboxRecordStatus;
  readonly attempts: number;
  readonly nextAttemptAt: Date | null;
};

export type OutboxBatchOptions = {
  readonly limit: number;
  readonly now: Date;
};

export interface OutboxRepository {
  listPending(options: OutboxBatchOptions): Promise<readonly OutboxRecord[]>;
  markPublishing(recordId: string): Promise<void>;
  markPublished(recordId: string, publishedAt: Date): Promise<void>;
  markFailed(recordId: string, error: Error, nextAttemptAt: Date): Promise<void>;
}

export type OutboxPublisherOptions = {
  readonly repository: OutboxRepository;
  readonly eventBus: EventBus;
  readonly batchSize?: number;
  readonly retryDelayMs?: (attempts: number) => number;
  readonly clock?: () => Date;
};

export type OutboxPublishResult = {
  readonly attempted: number;
  readonly published: number;
  readonly failed: number;
};

export class OutboxPublisher {
  private readonly repository: OutboxRepository;
  private readonly eventBus: EventBus;
  private readonly batchSize: number;
  private readonly retryDelayMs: (attempts: number) => number;
  private readonly clock: () => Date;

  constructor(options: OutboxPublisherOptions) {
    this.repository = options.repository;
    this.eventBus = options.eventBus;
    this.batchSize = options.batchSize ?? 100;
    this.retryDelayMs = options.retryDelayMs ?? ((attempts) => Math.min(60_000, 1_000 * 2 ** attempts));
    this.clock = options.clock ?? (() => new Date());
  }

  async publishPending(): Promise<OutboxPublishResult> {
    const records = await this.repository.listPending({ limit: this.batchSize, now: this.clock() });
    let published = 0;
    let failed = 0;

    for (const record of records) {
      try {
        await this.repository.markPublishing(record.id);
        await this.eventBus.publish(record.payload);
        await this.repository.markPublished(record.id, this.clock());
        published += 1;
      } catch (error) {
        failed += 1;
        const normalizedError = error instanceof Error ? error : new Error(String(error));
        const nextAttemptAt = new Date(this.clock().getTime() + this.retryDelayMs(record.attempts + 1));
        await this.repository.markFailed(record.id, normalizedError, nextAttemptAt);
      }
    }

    return {
      attempted: records.length,
      published,
      failed,
    };
  }
}
