import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { loadEvents, SPORT_CATEGORIES, type SportEvent, type SportCategory } from '@/data/events';

function startOfWeek(d: Date): Date {
  const out = new Date(d);
  out.setHours(0, 0, 0, 0);
  out.setDate(out.getDate() - out.getDay()); // Sunday start
  return out;
}

function addDays(d: Date, n: number): Date {
  const out = new Date(d);
  out.setDate(out.getDate() + n);
  return out;
}

function isoDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function isSameYear(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear();
}

function formatRange(start: Date, end: Date): string {
  const startStr = start.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
  const endStr = end.toLocaleDateString('en-IN', {
    month: 'short', day: 'numeric',
    ...(isSameYear(start, end) ? {} : { year: 'numeric' }),
  });
  return `${startStr} – ${endStr}, ${end.getFullYear()}`;
}

const DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function Events() {
  const [events, setEvents] = useState<SportEvent[]>([]);
  const [sport, setSport] = useState<SportCategory | 'all'>('all');
  const [query, setQuery] = useState('');
  const [weekStart, setWeekStart] = useState<Date>(() => startOfWeek(new Date()));

  useEffect(() => {
    setEvents(loadEvents());
  }, []);

  const weekEnd = useMemo(() => addDays(weekStart, 6), [weekStart]);

  const days = useMemo(
    () => Array.from({ length: 7 }, (_, i) => addDays(weekStart, i)),
    [weekStart],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return events.filter((e) => {
      if (sport !== 'all' && e.sport !== sport) return false;
      if (!q) return true;
      return (
        e.title.toLowerCase().includes(q) ||
        e.venue.toLowerCase().includes(q) ||
        e.organiser.toLowerCase().includes(q)
      );
    });
  }, [events, sport, query]);

  const eventsByDay = useMemo(() => {
    const map = new Map<string, SportEvent[]>();
    for (const d of days) map.set(isoDate(d), []);
    for (const e of filtered) {
      const list = map.get(e.date);
      if (list) list.push(e);
    }
    for (const list of map.values()) list.sort((a, b) => a.time.localeCompare(b.time));
    return map;
  }, [filtered, days]);

  const weekCount = useMemo(
    () => Array.from(eventsByDay.values()).reduce((sum, list) => sum + list.length, 0),
    [eventsByDay],
  );

  const todayIso = isoDate(new Date());

  return (
    <div className="bg-ink-50 min-h-[80vh]">
      <section className="bg-white border-b border-ink-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.3em] text-saffron-600 uppercase mb-2">
              Events
            </p>
            <h1
              className="text-3xl sm:text-4xl text-navy-900"
              style={{ fontFamily: '"Plus Jakarta Sans", Inter, system-ui, sans-serif', fontWeight: 700, letterSpacing: '-0.02em' }}
            >
              Gattuvaripalle event calendar
            </h1>
            <p className="text-sm text-ink-600 mt-2 max-w-xl">
              Stay updated with all sports and cultural happenings, week by week.
            </p>
          </div>
          <Link
            to="/events/post"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-saffron-500 hover:bg-saffron-600 text-white text-sm font-semibold tracking-wide uppercase shadow-sm transition-colors"
          >
            + Post event
          </Link>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-5">
        <div className="rounded-lg border border-ink-200 bg-white p-4 grid grid-cols-1 sm:grid-cols-[1fr_1fr_auto] gap-3 items-end">
          <label className="block">
            <span className="block text-[11px] font-semibold tracking-[0.2em] uppercase text-ink-500 mb-1.5">
              Filter by category
            </span>
            <select
              value={sport}
              onChange={(e) => setSport(e.target.value as SportCategory | 'all')}
              className="w-full px-3 py-2 rounded-md border border-ink-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-navy-500 focus:border-navy-500"
            >
              <option value="all">All categories</option>
              {SPORT_CATEGORIES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </label>
          <label className="block">
            <span className="block text-[11px] font-semibold tracking-[0.2em] uppercase text-ink-500 mb-1.5">
              Search events
            </span>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Title, venue or organiser…"
              className="w-full px-3 py-2 rounded-md border border-ink-300 text-sm focus:outline-none focus:ring-2 focus:ring-navy-500 focus:border-navy-500"
            />
          </label>
          <div className="flex sm:flex-col items-center justify-between sm:justify-center gap-1 px-5 py-3 rounded-md bg-gradient-to-br from-saffron-500 to-saffron-600 text-white min-w-[120px]">
            <span className="text-2xl sm:text-3xl font-bold leading-none">{weekCount}</span>
            <span className="text-[10px] font-semibold tracking-[0.15em] uppercase opacity-90">
              {weekCount === 1 ? 'Event this week' : 'Events this week'}
            </span>
          </div>
        </div>

        <div className="rounded-lg border border-ink-200 bg-white p-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 justify-between">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setWeekStart(addDays(weekStart, -7))}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-ink-200 bg-white hover:bg-ink-50 text-ink-700 text-xs font-semibold tracking-wide transition-colors"
            >
              <span aria-hidden>‹</span> Previous
            </button>
            <button
              type="button"
              onClick={() => setWeekStart(startOfWeek(new Date()))}
              className="inline-flex items-center px-4 py-2 rounded-md bg-saffron-500 hover:bg-saffron-600 text-white text-xs font-semibold tracking-wide uppercase transition-colors"
            >
              Today
            </button>
            <button
              type="button"
              onClick={() => setWeekStart(addDays(weekStart, 7))}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-ink-200 bg-white hover:bg-ink-50 text-ink-700 text-xs font-semibold tracking-wide transition-colors"
            >
              Next <span aria-hidden>›</span>
            </button>
          </div>
          <label className="relative inline-flex items-center self-center sm:self-auto px-4 py-2 rounded-md bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold cursor-pointer transition-colors">
            <span>{formatRange(weekStart, weekEnd)}</span>
            <svg aria-hidden="true" className="ml-2 w-4 h-4 opacity-80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <path d="M16 2v4M8 2v4M3 10h18" />
            </svg>
            <input
              type="date"
              value={isoDate(weekStart)}
              onChange={(e) => {
                if (e.target.value) setWeekStart(startOfWeek(new Date(e.target.value + 'T00:00:00')));
              }}
              className="absolute inset-0 opacity-0 cursor-pointer"
              aria-label="Jump to week containing date"
            />
          </label>
        </div>

        <div className="rounded-lg border border-ink-200 bg-white overflow-hidden">
          <div className="grid grid-cols-1 sm:grid-cols-7 divide-y sm:divide-y-0 sm:divide-x divide-ink-200">
            {days.map((d, i) => {
              const iso = isoDate(d);
              const items = eventsByDay.get(iso) ?? [];
              const isToday = iso === todayIso;
              return (
                <div key={iso} className="flex flex-col min-h-[160px] sm:min-h-[220px]">
                  <div className={`px-3 py-2.5 border-b border-ink-200 text-center ${isToday ? 'bg-saffron-50' : 'bg-ink-50'}`}>
                    <p className={`text-[10px] font-bold tracking-[0.2em] uppercase ${isToday ? 'text-saffron-700' : 'text-ink-500'}`}>
                      {DAY_LABELS[i]}
                    </p>
                    <p className={`text-xl font-bold leading-none mt-1 ${isToday ? 'text-saffron-600' : 'text-navy-900'}`}>
                      {d.getDate()}
                    </p>
                  </div>
                  <div className="flex-1 p-2 space-y-2">
                    {items.length === 0 ? (
                      <p className="text-center text-xs text-ink-400 italic py-6">No events</p>
                    ) : items.map((ev) => (
                      <Link
                        key={ev.id}
                        to={`/events/${ev.id}`}
                        className="block rounded-md border border-ink-200 hover:border-saffron-400 hover:shadow-sm bg-white p-2.5 transition-all"
                      >
                        <p className="text-[9px] font-bold tracking-wide uppercase text-saffron-700 mb-1">
                          {ev.sport}
                        </p>
                        <p className="text-xs font-semibold text-navy-900 leading-snug line-clamp-2 mb-1">
                          {ev.title}
                        </p>
                        <p className="text-[11px] text-ink-500">{ev.time} · {ev.venue}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {weekCount === 0 && (
          <div className="rounded-lg border-2 border-dashed border-ink-300 bg-white p-8 text-center">
            <p className="text-3xl mb-2">🗓️</p>
            <p className="text-sm text-ink-600 mb-4">
              Nothing on the village calendar for this week. Try a different week or be the first to post.
            </p>
            <Link
              to="/events/post"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-saffron-500 hover:bg-saffron-600 text-white text-sm font-semibold tracking-wide uppercase transition-colors"
            >
              Post event
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
