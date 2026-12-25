// Dates are interpreted in West Africa Time (UTC+1).
const annual = [
  ["new-year", "01-01", "Happy New Year"],
  ["workers-day", "05-01", "Happy Workers' Day"],
  ["democracy-day", "06-12", "Happy Democracy Day, Nigeria"],
  ["independence-day", "10-01", "Happy Independence Day, Nigeria"],
  ["christmas", "12-25", "Merry Christmas"],
];

// Add movable holidays here only after their local dates are confirmed.
const dated = [];

export function currentFestival(now = Date.now()) {
  const day = new Date(now + 60 * 60 * 1000).toISOString().slice(0, 10);
  const fixed = annual.find(([, date]) => date === day.slice(5));
  if (fixed) return { id: fixed[0], greeting: fixed[2] };
  return dated.find(({ start, end }) => day >= start && day <= end) ?? null;
}
