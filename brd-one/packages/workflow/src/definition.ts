import { ValidationError } from "@brd-one/shared";

export type WorkflowStepType = "start" | "task" | "approval" | "system" | "end";

export type WorkflowStep = {
  readonly code: string;
  readonly name: string;
  readonly type: WorkflowStepType;
  readonly roles: readonly string[];
  readonly slaHours?: number;
  readonly final?: boolean;
};

export type WorkflowTransition = {
  readonly from: string;
  readonly to: string;
  readonly action: string;
  readonly roles: readonly string[];
  readonly label?: string;
};

export type WorkflowDefinition = {
  readonly id: string;
  readonly name: string;
  readonly version: number;
  readonly initialStep: string;
  readonly steps: Readonly<Record<string, WorkflowStep>>;
  readonly transitions: readonly WorkflowTransition[];
};

export class WorkflowDefinitionBuilder {
  private readonly id: string;
  private readonly name: string;
  private readonly version: number;
  private readonly steps = new Map<string, WorkflowStep>();
  private readonly transitions: WorkflowTransition[] = [];
  private initialStepCode: string | undefined;

  constructor(id: string, name: string, version = 1) {
    this.id = id;
    this.name = name;
    this.version = version;
  }

  step(step: WorkflowStep): this {
    if (this.steps.has(step.code)) {
      throw new ValidationError(`Duplicate workflow step: ${step.code}`);
    }
    this.steps.set(step.code, step);
    if (step.type === "start" && !this.initialStepCode) {
      this.initialStepCode = step.code;
    }
    return this;
  }

  initialStep(stepCode: string): this {
    this.initialStepCode = stepCode;
    return this;
  }

  transition(transition: WorkflowTransition): this {
    this.transitions.push(transition);
    return this;
  }

  build(): WorkflowDefinition {
    if (this.steps.size === 0) {
      throw new ValidationError(`Workflow ${this.id} must contain at least one step`);
    }
    if (!this.initialStepCode || !this.steps.has(this.initialStepCode)) {
      throw new ValidationError(`Workflow ${this.id} must define a valid initial step`);
    }

    for (const transition of this.transitions) {
      if (!this.steps.has(transition.from)) {
        throw new ValidationError(`Transition references unknown source step: ${transition.from}`);
      }
      if (!this.steps.has(transition.to)) {
        throw new ValidationError(`Transition references unknown target step: ${transition.to}`);
      }
    }

    return {
      id: this.id,
      name: this.name,
      version: this.version,
      initialStep: this.initialStepCode,
      steps: Object.fromEntries(this.steps.entries()),
      transitions: [...this.transitions],
    };
  }
}

export const defineWorkflow = (id: string, name: string, version = 1): WorkflowDefinitionBuilder =>
  new WorkflowDefinitionBuilder(id, name, version);
