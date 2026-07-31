import { z } from "zod";

const RUPEE_PATTERN = /^-?\d+(?:\.\d{1,2})?$/;

export type MoneyJson = {
  readonly currency: "INR";
  readonly paise: string;
  readonly amount: string;
};

export class INRMoney {
  readonly currency = "INR" as const;
  readonly paise: bigint;

  private constructor(paise: bigint) {
    this.paise = paise;
  }

  static fromPaise(paise: bigint | number | string): INRMoney {
    return new INRMoney(BigInt(paise));
  }

  static fromRupees(amount: string | number): INRMoney {
    const normalized = typeof amount === "number" ? amount.toFixed(2) : amount.trim();
    if (!RUPEE_PATTERN.test(normalized)) {
      throw new Error("INR amount must be a decimal string with at most two fraction digits");
    }

    const negative = normalized.startsWith("-");
    const unsigned = negative ? normalized.slice(1) : normalized;
    const [rupees = "0", fraction = ""] = unsigned.split(".");
    const paise = BigInt(rupees) * 100n + BigInt(fraction.padEnd(2, "0"));
    return new INRMoney(negative ? -paise : paise);
  }

  add(other: INRMoney): INRMoney {
    return new INRMoney(this.paise + other.paise);
  }

  subtract(other: INRMoney): INRMoney {
    return new INRMoney(this.paise - other.paise);
  }

  multiply(multiplier: bigint | number): INRMoney {
    return new INRMoney(this.paise * BigInt(multiplier));
  }

  isNegative(): boolean {
    return this.paise < 0n;
  }

  toRupeesDecimal(): string {
    const negative = this.paise < 0n;
    const absolute = negative ? -this.paise : this.paise;
    const rupees = absolute / 100n;
    const paise = absolute % 100n;
    return `${negative ? "-" : ""}${rupees.toString()}.${paise.toString().padStart(2, "0")}`;
  }

  toJSON(): MoneyJson {
    return {
      currency: this.currency,
      paise: this.paise.toString(),
      amount: this.toRupeesDecimal(),
    };
  }
}

export const inrMoneySchema = z
  .union([
    z.string().regex(RUPEE_PATTERN),
    z.object({
      currency: z.literal("INR"),
      paise: z.union([z.string().regex(/^-?\d+$/), z.bigint()]),
    }),
  ])
  .transform((value) => {
    if (typeof value === "string") {
      return INRMoney.fromRupees(value);
    }

    return INRMoney.fromPaise(value.paise);
  });
