export type Period = { key: string; title: string; months: number | null; rec?: boolean };

export const PERIODS: Period[] = [
  { key: '3', title: 'Last 3 months', months: 3 },
  { key: '6', title: 'Last 6 months', months: 6, rec: true },
  { key: '12', title: 'Last 12 months', months: 12 },
];

export function ymd(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function monthsAgo(n: number): Date {
  const d = new Date();
  d.setMonth(d.getMonth() - n);
  return d;
}

function monthLabel(d: Date): string {
  return d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
}

export function periodSub(p: Period): string {
  if (p.months === null) return 'Every record you have saved';
  return `${monthLabel(monthsAgo(p.months))} – ${monthLabel(new Date())}`;
}

export function rangeFor(p: Period): { from: string; to: string } | undefined {
  if (p.months === null) return undefined;
  return { from: ymd(monthsAgo(p.months)), to: ymd(new Date()) };
}