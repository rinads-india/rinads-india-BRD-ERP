import { z } from "zod";

export type IndianE164Phone = string & { readonly __brand: "IndianE164Phone" };

export const INDIAN_E164_PHONE_PATTERN = /^\+91[6-9]\d{9}$/;

export const indianPhoneSchema = z
  .string()
  .regex(INDIAN_E164_PHONE_PATTERN, "Expected an Indian E.164 mobile number, for example +919876543210")
  .transform((value) => value as IndianE164Phone);

export const normalizeIndianPhone = (value: string): IndianE164Phone => {
  const digits = value.replace(/\D/g, "");
  const withCountryCode = digits.length === 10 ? `91${digits}` : digits;
  return indianPhoneSchema.parse(`+${withCountryCode}`);
};

export const isIndianE164Phone = (value: string): value is IndianE164Phone => INDIAN_E164_PHONE_PATTERN.test(value);
