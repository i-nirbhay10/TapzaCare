export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function formatExperience(years: number, suffix = 'yrs exp'): string {
  return `${years}+ ${suffix}`;
}

export function formatBookingId(num: number): string {
  return `TZ-HYD-${String(num).padStart(4, '0')}`;
}
