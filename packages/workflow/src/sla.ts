export type SlaClock = () => Date;

export type SlaStatus = {
  readonly dueAt: Date | null;
  readonly breached: boolean;
  readonly remainingMs: number | null;
  readonly breachedByMs: number | null;
};

export const calculateSlaDueAt = (startedAt: Date, slaHours?: number): Date | null => {
  if (slaHours === undefined) {
    return null;
  }
  return new Date(startedAt.getTime() + slaHours * 60 * 60 * 1000);
};

export const detectSlaBreach = (startedAt: Date, slaHours: number | undefined, now: Date = new Date()): SlaStatus => {
  const dueAt = calculateSlaDueAt(startedAt, slaHours);
  if (!dueAt) {
    return {
      dueAt: null,
      breached: false,
      remainingMs: null,
      breachedByMs: null,
    };
  }

  const delta = dueAt.getTime() - now.getTime();
  return {
    dueAt,
    breached: delta < 0,
    remainingMs: delta >= 0 ? delta : null,
    breachedByMs: delta < 0 ? Math.abs(delta) : null,
  };
};
