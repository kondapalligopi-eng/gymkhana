import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { saveEvent, SPORT_CATEGORIES, type SportCategory } from '@/data/events';

export function PostEvent() {
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [sport, setSport] = useState<SportCategory>('Cricket');
  const [venue, setVenue] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [organiser, setOrganiser] = useState('');
  const [contact, setContact] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!title.trim() || !venue.trim() || !date || !time || !organiser.trim() || !contact.trim() || !description.trim()) {
      setError('Please fill in every field — they all show up on the event card.');
      return;
    }

    const event = saveEvent({
      title: title.trim(),
      sport,
      venue: venue.trim(),
      date,
      time,
      organiser: organiser.trim(),
      contact: contact.trim(),
      description: description.trim(),
    });
    navigate(`/events/${event.id}`);
  }

  return (
    <div className="bg-ink-50 min-h-[80vh]">
      <section className="bg-white border-b border-ink-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.3em] text-saffron-600 uppercase mb-2">
            New listing
          </p>
          <h1
            className="text-3xl sm:text-4xl text-navy-900"
            style={{ fontFamily: '"Plus Jakarta Sans", Inter, system-ui, sans-serif', fontWeight: 700, letterSpacing: '-0.02em' }}
          >
            Post a village event
          </h1>
          <p className="text-sm text-ink-600 mt-2">
            Sports tournament, festival, drama, harikatha — add it to the village board so everyone knows when and where.
          </p>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <form onSubmit={handleSubmit} className="rounded-lg border border-ink-200 bg-white p-6 sm:p-8 space-y-5">
          {error && (
            <div className="rounded-md border border-red-200 bg-red-50 text-red-800 text-sm px-4 py-3">
              {error}
            </div>
          )}

          <Field label="Event title" hint="e.g. Inter-village kabaddi final">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Inter-village kabaddi final"
              className="w-full px-3 py-2 rounded-md border border-ink-300 text-sm focus:outline-none focus:ring-2 focus:ring-navy-500 focus:border-navy-500"
            />
          </Field>

          <Field label="Category" hint="Sport or cultural type">
            <select
              value={sport}
              onChange={(e) => setSport(e.target.value as SportCategory)}
              className="w-full px-3 py-2 rounded-md border border-ink-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-navy-500 focus:border-navy-500"
            >
              {SPORT_CATEGORIES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </Field>

          <Field label="Venue" hint="e.g. Village cricket ground, Panchayat hall, community hall">
            <input
              type="text"
              value={venue}
              onChange={(e) => setVenue(e.target.value)}
              placeholder="Village cricket ground"
              className="w-full px-3 py-2 rounded-md border border-ink-300 text-sm focus:outline-none focus:ring-2 focus:ring-navy-500 focus:border-navy-500"
            />
          </Field>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Field label="Date">
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2 rounded-md border border-ink-300 text-sm focus:outline-none focus:ring-2 focus:ring-navy-500 focus:border-navy-500"
              />
            </Field>
            <Field label="Start time">
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full px-3 py-2 rounded-md border border-ink-300 text-sm focus:outline-none focus:ring-2 focus:ring-navy-500 focus:border-navy-500"
              />
            </Field>
          </div>

          <Field label="Organiser" hint="Your club, mandali, or who's running it">
            <input
              type="text"
              value={organiser}
              onChange={(e) => setOrganiser(e.target.value)}
              placeholder="Youth Sports Club, Gattuvaripalle"
              className="w-full px-3 py-2 rounded-md border border-ink-300 text-sm focus:outline-none focus:ring-2 focus:ring-navy-500 focus:border-navy-500"
            />
          </Field>

          <Field label="Contact" hint="Phone or email for questions/registrations">
            <input
              type="text"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="+91-98765-43210"
              className="w-full px-3 py-2 rounded-md border border-ink-300 text-sm focus:outline-none focus:ring-2 focus:ring-navy-500 focus:border-navy-500"
            />
          </Field>

          <Field label="Description" hint="Format, rules, prizes, registration deadline">
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={5}
              placeholder="Tape-ball, 10 overs a side, knockout. Teams report by 3 PM. Trophy for the winner."
              className="w-full px-3 py-2 rounded-md border border-ink-300 text-sm focus:outline-none focus:ring-2 focus:ring-navy-500 focus:border-navy-500 resize-y"
            />
          </Field>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigate('/events')}
              className="px-5 py-2.5 rounded-md text-sm font-semibold text-ink-700 hover:bg-ink-100 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-md bg-saffron-500 hover:bg-saffron-600 text-white text-sm font-semibold tracking-wide uppercase shadow-sm transition-colors"
            >
              Publish event
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-sm font-semibold text-navy-900 mb-1">{label}</span>
      {hint && <span className="block text-xs text-ink-500 mb-1.5">{hint}</span>}
      {children}
    </label>
  );
}
