import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { findEvent, type SportEvent } from '@/data/events';

function formatDate(iso: string) {
  return new Date(iso + 'T00:00:00').toLocaleDateString('en-IN', {
    weekday: 'long', day: '2-digit', month: 'long', year: 'numeric',
  });
}

export function EventDetail() {
  const { id } = useParams();
  const [event, setEvent] = useState<SportEvent | null | 'loading'>('loading');

  useEffect(() => {
    if (!id) { setEvent(null); return; }
    setEvent(findEvent(id) ?? null);
  }, [id]);

  if (event === 'loading') {
    return <div className="max-w-3xl mx-auto px-4 py-16 text-center text-ink-500">Loading…</div>;
  }

  if (!event) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <p className="text-3xl mb-3">🤷</p>
        <p className="text-lg text-navy-900 font-semibold mb-2">Event not found.</p>
        <p className="text-sm text-ink-600 mb-6">
          It may only exist on a different browser, or it has been removed.
        </p>
        <Link
          to="/events"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-navy-700 hover:bg-navy-800 text-white text-sm font-semibold tracking-wide uppercase transition-colors"
        >
          Back to events
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-ink-50 min-h-[80vh]">
      <section className="bg-white border-b border-ink-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <Link to="/events" className="text-xs font-semibold tracking-wide uppercase text-ink-500 hover:text-navy-700">
            ← All events
          </Link>
          <div className="mt-4 flex items-center gap-2">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-navy-100 text-navy-800 text-[10px] font-bold tracking-wide uppercase">
              {event.sport}
            </span>
          </div>
          <h1
            className="mt-3 text-3xl sm:text-4xl text-navy-900"
            style={{ fontFamily: '"Plus Jakarta Sans", Inter, system-ui, sans-serif', fontWeight: 700, letterSpacing: '-0.02em' }}
          >
            {event.title}
          </h1>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="rounded-lg border border-ink-200 bg-white p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Stat label="When"      value={`${formatDate(event.date)} · ${event.time}`} />
            <Stat label="Where"     value={event.venue} />
            <Stat label="Organiser" value={event.organiser} />
            <Stat label="Contact"   value={event.contact} link />
          </div>

          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-ink-500 mb-1.5">
              About this event
            </p>
            <p className="text-base text-ink-800 leading-relaxed whitespace-pre-line">
              {event.description}
            </p>
          </div>

          <p className="text-xs text-ink-400 pt-2 border-t border-ink-100">
            Posted {new Date(event.postedAt).toLocaleString('en-IN')}
          </p>
        </div>
      </section>
    </div>
  );
}

function Stat({ label, value, link }: { label: string; value: string; link?: boolean }) {
  return (
    <div>
      <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-ink-500 mb-1">{label}</p>
      {link && (value.includes('@') || value.startsWith('+')) ? (
        <a
          href={value.includes('@') ? `mailto:${value}` : `tel:${value}`}
          className="text-base text-navy-700 hover:text-saffron-600 underline-offset-2 hover:underline break-words"
        >
          {value}
        </a>
      ) : (
        <p className="text-base text-ink-800 break-words">{value}</p>
      )}
    </div>
  );
}
