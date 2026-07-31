import type { DomainEvent, EventBus } from "@brd-one/events";
import {
  ConflictError,
  ForbiddenError,
  NotFoundError,
  createAggregateId,
  createUuid,
  type AggregateId,
  type RequestContext,
  type Uuid,
} from "@brd-one/shared";

import type { WorkflowDefinition, WorkflowStep, WorkflowTransition } from "./definition.js";
import { calculateSlaDueAt } from "./sla.js";

export type WorkflowInstanceStatus = "active" | "completed" | "rejected" | "escalated" | "cancelled";

export type WorkflowHistoryEntry = {
  readonly fromStep: string | null;
  readonly toStep: string;
  readonly action: string;
  readonly actorId: string | null;
  readonly occurredAt: Date;
  readonly comment: string | null;
};

export type WorkflowInstance = {
  readonly instanceId: Uuid;
  readonly tenantId: string;
  readonly branchId: string | null;
  readonly definitionId: string;
  readonly definitionVersion: number;
  readonly aggregateType: string;
  readonly aggregateId: AggregateId;
  readonly currentStep: string;
  readonly currentStepStartedAt: Date;
  readonly currentStepDueAt: Date | null;
  readonly status: WorkflowInstanceStatus;
  readonly metadata: Record<string, unknown>;
  readonly history: readonly WorkflowHistoryEntry[];
};

export type StartWorkflowInput = {
  readonly definitionId: string;
  readonly aggregateType: string;
  readonly aggregateId?: AggregateId;
  readonly metadata?: Record<string, unknown>;
};

export type TransitionWorkflowInput = {
  readonly instanceId: Uuid;
  readonly action: string;
  readonly comment?: string;
};

export interface WorkflowInstanceRepository {
  save(instance: WorkflowInstance): Promise<WorkflowInstance>;
  findById(instanceId: Uuid): Promise<WorkflowInstance | null>;
}

export type WorkflowEngineOptions = {
  readonly definitions: readonly WorkflowDefinition[];
  readonly repository: WorkflowInstanceRepository;
  readonly eventBus?: EventBus;
  readonly clock?: () => Date;
};

export class WorkflowEngine {
  private readonly definitions: ReadonlyMap<string, WorkflowDefinition>;
  private readonly repository: WorkflowInstanceRepository;
  private readonly eventBus: EventBus | undefined;
  private readonly clock: () => Date;

  constructor(options: WorkflowEngineOptions) {
    this.definitions = new Map(options.definitions.map((definition) => [definition.id, definition]));
    this.repository = options.repository;
    this.eventBus = options.eventBus;
    this.clock = options.clock ?? (() => new Date());
  }

  async start(context: RequestContext, input: StartWorkflowInput): Promise<WorkflowInstance> {
    const definition = this.requireDefinition(input.definitionId);
    const initialStep = this.requireStep(definition, definition.initialStep);
    const now = this.clock();
    const instance: WorkflowInstance = {
      instanceId: createUuid(),
      tenantId: context.tenantId,
      branchId: context.branchId ?? null,
      definitionId: definition.id,
      definitionVersion: definition.version,
      aggregateType: input.aggregateType,
      aggregateId: input.aggregateId ?? createAggregateId(),
      currentStep: initialStep.code,
      currentStepStartedAt: now,
      currentStepDueAt: calculateSlaDueAt(now, initialStep.slaHours),
      status: initialStep.final ? "completed" : "active",
      metadata: input.metadata ?? {},
      history: [
        {
          fromStep: null,
          toStep: initialStep.code,
          action: "start",
          actorId: context.actorId ?? null,
          occurredAt: now,
          comment: null,
        },
      ],
    };

    const saved = await this.repository.save(instance);
    await this.publishWorkflowEvent(context, saved, "WorkflowStarted", { action: "start", toStep: initialStep.code });
    return saved;
  }

  async transition(context: RequestContext, input: TransitionWorkflowInput): Promise<WorkflowInstance> {
    const instance = await this.requireInstance(input.instanceId);
    this.assertTenantAccess(context, instance);

    if (instance.status !== "active" && instance.status !== "escalated") {
      throw new ConflictError(`Workflow instance ${instance.instanceId} is not active`);
    }

    const definition = this.requireDefinition(instance.definitionId);
    const transition = this.findTransition(definition, instance.currentStep, input.action);
    this.assertTransitionAllowed(context, transition);

    const targetStep = this.requireStep(definition, transition.to);
    const now = this.clock();
    const status = this.statusForStep(targetStep, input.action);
    const updated: WorkflowInstance = {
      ...instance,
      currentStep: targetStep.code,
      currentStepStartedAt: now,
      currentStepDueAt: calculateSlaDueAt(now, targetStep.slaHours),
      status,
      history: [
        ...instance.history,
        {
          fromStep: transition.from,
          toStep: transition.to,
          action: input.action,
          actorId: context.actorId ?? null,
          occurredAt: now,
          comment: input.comment ?? null,
        },
      ],
    };

    const saved = await this.repository.save(updated);
    await this.publishWorkflowEvent(context, saved, "WorkflowTransitioned", {
      action: input.action,
      fromStep: transition.from,
      toStep: transition.to,
      status,
    });
    return saved;
  }

  approve(context: RequestContext, instanceId: Uuid, comment?: string): Promise<WorkflowInstance> {
    return this.transition(context, buildTransitionInput(instanceId, "approve", comment));
  }

  reject(context: RequestContext, instanceId: Uuid, comment?: string): Promise<WorkflowInstance> {
    return this.transition(context, buildTransitionInput(instanceId, "reject", comment));
  }

  escalate(context: RequestContext, instanceId: Uuid, comment?: string): Promise<WorkflowInstance> {
    return this.transition(context, buildTransitionInput(instanceId, "escalate", comment));
  }

  private requireDefinition(definitionId: string): WorkflowDefinition {
    const definition = this.definitions.get(definitionId);
    if (!definition) {
      throw new NotFoundError(`Workflow definition not found: ${definitionId}`);
    }
    return definition;
  }

  private async requireInstance(instanceId: Uuid): Promise<WorkflowInstance> {
    const instance = await this.repository.findById(instanceId);
    if (!instance) {
      throw new NotFoundError(`Workflow instance not found: ${instanceId}`);
    }
    return instance;
  }

  private requireStep(definition: WorkflowDefinition, stepCode: string): WorkflowStep {
    const step = definition.steps[stepCode];
    if (!step) {
      throw new NotFoundError(`Workflow step not found: ${stepCode}`);
    }
    return step;
  }

  private findTransition(definition: WorkflowDefinition, fromStep: string, action: string): WorkflowTransition {
    const transition = definition.transitions.find((candidate) => candidate.from === fromStep && candidate.action === action);
    if (!transition) {
      throw new ConflictError(`Workflow ${definition.id} does not allow action ${action} from step ${fromStep}`);
    }
    return transition;
  }

  private assertTenantAccess(context: RequestContext, instance: WorkflowInstance): void {
    if (context.tenantId !== instance.tenantId) {
      throw new ForbiddenError("Workflow instance belongs to another tenant");
    }
    if (instance.branchId && context.permittedBranchIds.length > 0 && !context.permittedBranchIds.includes(instance.branchId as never)) {
      throw new ForbiddenError("Workflow instance belongs to a branch outside the request context");
    }
  }

  private assertTransitionAllowed(context: RequestContext, transition: WorkflowTransition): void {
    if (transition.roles.length === 0) {
      return;
    }
    const roles = new Set(context.roles.map((role) => role.toLowerCase()));
    if (!transition.roles.some((role) => roles.has(role.toLowerCase()))) {
      throw new ForbiddenError(`Transition ${transition.action} requires one of: ${transition.roles.join(", ")}`);
    }
  }

  private statusForStep(step: WorkflowStep, action: string): WorkflowInstanceStatus {
    if (step.final) {
      return action === "reject" ? "rejected" : "completed";
    }
    if (action === "escalate") {
      return "escalated";
    }
    return "active";
  }

  private async publishWorkflowEvent(
    context: RequestContext,
    instance: WorkflowInstance,
    eventName: string,
    payload: Record<string, unknown>,
  ): Promise<void> {
    if (!this.eventBus) {
      return;
    }

    const event: DomainEvent = {
      eventId: createUuid(),
      eventName,
      aggregateType: "WorkflowInstance",
      aggregateId: instance.aggregateId,
      tenantId: context.tenantId,
      branchId: context.branchId ?? null,
      occurredAt: this.clock(),
      actorId: context.actorId ?? null,
      correlationId: createUuid(),
      causationId: null,
      payload: {
        instanceId: instance.instanceId,
        definitionId: instance.definitionId,
        currentStep: instance.currentStep,
        ...payload,
      },
      schemaVersion: 1,
    };

    await this.eventBus.publish(event);
  }
}

const buildTransitionInput = (instanceId: Uuid, action: string, comment?: string): TransitionWorkflowInput =>
  comment === undefined ? { instanceId, action } : { instanceId, action, comment };
