export const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export function formatINR(value: number) {
  return inrFormatter.format(value);
}

export function formatIndianPhone(value: string) {
  const digits = value.replace(/\D/g, '').slice(-10);

  if (digits.length !== 10) {
    return value;
  }

  return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
}

export function formatPercent(value: number) {
  return `${value.toFixed(1)}%`;
}
