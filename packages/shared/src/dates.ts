import { z } from "zod";

export const utcDateSchema = z.coerce.date().refine((value) => !Number.isNaN(value.getTime()), {
  message: "Expected a valid date",
});

export const nowUtc = (): Date => new Date();

export const toUtcIsoString = (date: Date): string => date.toISOString();

export const parseUtcDate = (value: string | number | Date): Date => utcDateSchema.parse(value);

export const addUtcHours = (date: Date, hours: number): Date => new Date(date.getTime() + hours * 60 * 60 * 1000);

export const addUtcDays = (date: Date, days: number): Date => addUtcHours(date, days * 24);

export const startOfUtcDay = (date: Date): Date =>
  new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));

export const endOfUtcDay = (date: Date): Date => new Date(startOfUtcDay(addUtcDays(date, 1)).getTime() - 1);

export const isPastUtc = (date: Date, reference: Date = nowUtc()): boolean => date.getTime() < reference.getTime();

export const differenceInWholeUtcHours = (from: Date, to: Date): number =>
  Math.trunc((to.getTime() - from.getTime()) / (60 * 60 * 1000));
