import type { WordPressEvent } from '@/services/wordPressService';

export function centralDate(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(now);
  const value = (type: string) => parts.find(part => part.type === type)?.value;
  return `${value('year')}-${value('month')}-${value('day')}`;
}
export const eventDay = (event: WordPressEvent) => (event.event_date || event.date).slice(0, 10);
export const eventLastDay = (event: WordPressEvent) => event.event_end_date || eventDay(event);
export const isPastEvent = (event: WordPressEvent, today = centralDate()) => eventLastDay(event) < today;
export function selectEvents(events: WordPressEvent[], upcoming = true, today = centralDate()) {
  return events.filter(event => upcoming ? !isPastEvent(event, today) : isPastEvent(event, today)).sort((a, b) => {
    const order = `${eventDay(a)}T${a.event_time || '00:00'}`.localeCompare(`${eventDay(b)}T${b.event_time || '00:00'}`);
    return upcoming ? order : -order;
  });
}
export function formatEventDate(event: WordPressEvent) {
  const format = (day: string, options: Intl.DateTimeFormatOptions) => new Date(day + 'T12:00:00Z').toLocaleDateString('en-US', { timeZone: 'UTC', ...options });
  const full: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
  const first = eventDay(event), last = eventLastDay(event);
  if (last <= first) return format(first, full);
  if (first.slice(0, 4) !== last.slice(0, 4)) return `${format(first, full)} to ${format(last, full)}`;
  const start = format(first, { month: 'long', day: 'numeric' });
  return first.slice(0, 7) === last.slice(0, 7) ? `${start} to ${format(last, { day: 'numeric' })}, ${last.slice(0, 4)}` : `${start} to ${format(last, full)}`;
}
export function formatEventTime(event: WordPressEvent) {
  const format = (time: string) => {
    const [hour, minute] = time.split(':').map(Number);
    return `${hour % 12 || 12}:${String(minute).padStart(2, '0')} ${hour >= 12 ? 'PM' : 'AM'}`;
  };
  if (!event.event_time) return 'Time TBA';
  return `${format(event.event_time)}${event.event_end_time ? ' to ' + format(event.event_end_time) : ''} Central Time`;
}
