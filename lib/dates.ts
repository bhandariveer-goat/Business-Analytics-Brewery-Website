export function addDays(d: Date, days: number) {
  const x = new Date(d);
  x.setDate(x.getDate() + days);
  return x;
}

export function addMonths(d: Date, months: number) {
  const x = new Date(d);
  x.setMonth(x.getMonth() + months);
  return x;
}

/** Skips Saturdays and Sundays. */
export function addBusinessDays(d: Date, days: number) {
  const x = new Date(d);
  let left = days;
  while (left > 0) {
    x.setDate(x.getDate() + 1);
    const day = x.getDay();
    if (day !== 0 && day !== 6) left -= 1;
  }
  return x;
}

export function formatDate(d: Date | string, opts: Intl.DateTimeFormatOptions = { weekday: "long", month: "long", day: "numeric" }) {
  return new Date(d).toLocaleDateString("en-US", opts);
}

export function shortDate(d: Date | string) {
  return formatDate(d, { weekday: "short", month: "short", day: "numeric" });
}

/** Club boxes leave the brewery on the 15th. First box: the next 15th at least 5 days out. */
export function firstClubShipDate(from = new Date()) {
  const x = new Date(from.getFullYear(), from.getMonth(), 15);
  if (x.getTime() - from.getTime() < 5 * 86400000) x.setMonth(x.getMonth() + 1);
  return x;
}

/** Age in whole years on a given day. */
export function ageOn(dob: string, on = new Date()) {
  const b = new Date(dob + "T00:00:00");
  if (Number.isNaN(b.getTime())) return NaN;
  let age = on.getFullYear() - b.getFullYear();
  const m = on.getMonth() - b.getMonth();
  if (m < 0 || (m === 0 && on.getDate() < b.getDate())) age -= 1;
  return age;
}

export function toISODate(d: Date) {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}
