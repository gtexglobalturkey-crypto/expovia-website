// Date-only publication keys use the Istanbul calendar, independent of the visitor's timezone.
const istanbulDate = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Europe/Istanbul', year: 'numeric', month: '2-digit', day: '2-digit'
});

export function istanbulDay(now = new Date()) {
  const parts = Object.fromEntries(istanbulDate.formatToParts(now).map(({ type, value }) => [type, value]));
  return `${parts.year}-${parts.month}-${parts.day}`;
}

export function partitionNews(articles, today) {
  const earliest = new Date(`${today}T00:00:00Z`);
  earliest.setUTCDate(earliest.getUTCDate() - 6);
  const cutoff = earliest.toISOString().slice(0, 10);
  const sorted = [...articles].sort((a, b) => b.date.localeCompare(a.date));
  return {
    recent: sorted.filter(a => a.date >= cutoff && a.date <= today),
    archive: sorted.filter(a => a.date < cutoff)
  };
}

export function filterNews(articles, { year = '', month = '', fair = '', category = 'all' } = {}) {
  return articles.filter(a => (!year || a.date.slice(0, 4) === year)
    && (!month || a.date.slice(5, 7) === month)
    && (!fair || a.fair.slug === fair)
    && (category === 'all' || a.category === category));
}

export const ARCHIVE_PAGE_SIZE = 12;
export function archivePage(articles, requestedPage) {
  const total = Math.max(1, Math.ceil(articles.length / ARCHIVE_PAGE_SIZE));
  const page = Math.min(Math.max(1, requestedPage), total);
  return { total, page, items: articles.slice((page - 1) * ARCHIVE_PAGE_SIZE, page * ARCHIVE_PAGE_SIZE) };
}
