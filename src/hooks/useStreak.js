export function computeNewStreak(currentCount, lastActivityDate, today) {
  if (lastActivityDate === today) return { count: currentCount, lastActivityDate: today };

  const last = new Date(lastActivityDate);
  const now = new Date(today);
  const diffDays = Math.round((now - last) / (1000 * 60 * 60 * 24));

  if (diffDays === 1) return { count: currentCount + 1, lastActivityDate: today };
  return { count: 1, lastActivityDate: today };
}

export function todayISO() {
  return new Date().toISOString().slice(0, 10);
}
