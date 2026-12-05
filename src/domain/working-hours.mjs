const DAY = 24 * 60;
export const localMinutes = value => {
  const [hours, minutes] = value.slice(0, 5).split(':').map(Number);
  return hours * 60 + minutes;
};

export function isOutsideWorkingHours(weekly, date, start, end) {
  if (!weekly || !date || !start || !end) return false;
  const day = new Date(date + 'T00:00:00Z').getUTCDay();
  const from = localMinutes(start);
  const endMinute = localMinutes(end);
  const until = endMinute <= from ? endMinute + DAY : endMinute;
  if (!Number.isFinite(day + from + until)) return false;

  const windows = [-1, 0, 1].flatMap(offset =>
    (weekly[(day + offset + 7) % 7] || []).map(([a, b]) => {
      const first = localMinutes(a);
      const last = localMinutes(b);
      return [first + offset * DAY, last + (last < first ? DAY : 0) + offset * DAY];
    })
  ).sort((a, b) => a[0] - b[0]);

  let covered = from;
  for (const [a, b] of windows) {
    if (a > covered) break;
    covered = Math.max(covered, b);
    if (covered >= until) return false;
  }
  return true;
}

export function rateEffectiveOn(periods, date, base) {
  let latest;
  for (const period of periods || []) {
    if (period.effective_on <= date && (!latest || period.effective_on > latest.effective_on)) latest = period;
  }
  return Number(latest?.hourly_rate ?? base) || 0;
}
