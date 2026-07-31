export type AppErrorOptions = {
  readonly code: string;
  readonly message: string;
  readonly statusCode: number;
  readonly details?: unknown;
  readonly cause?: unknown;
  readonly expose?: boolean;
};

export class AppError extends Error {
  readonly code: string;
  readonly statusCode: number;
  readonly details: unknown | undefined;
  readonly expose: boolean;

  constructor(options: AppErrorOptions) {
    super(options.message, { cause: options.cause });
    this.name = new.target.name;
    this.code = options.code;
    this.statusCode = options.statusCode;
    this.details = options.details;
    this.expose = options.expose ?? options.statusCode < 500;
  }

  toJSON(): Record<string, unknown> {
    return {
      name: this.name,
      code: this.code,
      message: this.message,
      statusCode: this.statusCode,
      details: this.details,
    };
  }
}

export class ValidationError extends AppError {
  constructor(message = "Validation failed", details?: unknown) {
    super({ code: "VALIDATION_ERROR", message, statusCode: 400, details });
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = "Authentication is required", details?: unknown) {
    super({ code: "UNAUTHORIZED", message, statusCode: 401, details });
  }
}

export class ForbiddenError extends AppError {
  constructor(message = "Access is forbidden", details?: unknown) {
    super({ code: "FORBIDDEN", message, statusCode: 403, details });
  }
}

export class NotFoundError extends AppError {
  constructor(message = "Resource was not found", details?: unknown) {
    super({ code: "NOT_FOUND", message, statusCode: 404, details });
  }
}

export class ConflictError extends AppError {
  constructor(message = "Resource conflict", details?: unknown) {
    super({ code: "CONFLICT", message, statusCode: 409, details });
  }
}
