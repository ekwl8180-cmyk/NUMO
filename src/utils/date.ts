export function localDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function daysAgo(key: string, from = new Date()) {
  const [year, month, day] = key.split('-').map(Number);
  const [currentYear, currentMonth, currentDay] = localDateKey(from).split('-').map(Number);
  return Math.round((Date.UTC(currentYear, currentMonth - 1, currentDay) - Date.UTC(year, month - 1, day)) / 86_400_000);
}
