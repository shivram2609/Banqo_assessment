export function assertPositiveInt(value: unknown, fieldName: string): number {
  if (typeof value !== "number" || !Number.isInteger(value) || value <= 0) {
    throw new Error(`${fieldName} must be a positive integer (in cents)`);
  }
  return value;
}

export function roundCents(value: number): number {
  return Math.round(value);
}
