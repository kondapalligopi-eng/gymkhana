// Event store for the Gattuvaripalle village Gymkhana board.
// Source of truth lives in localStorage so visitors can post their own events
// without a backend. A small set of seed events ships with the build so the
// page is never empty on first load.

export type SportCategory =
  // sports
  | 'Cricket'
  | 'Kabaddi'
  | 'Kho-Kho'
  | 'Volleyball'
  | 'Football'
  | 'Athletics'
  | 'Carrom'
  | 'Chess'
  // culturals
  | 'Folk Dance'
  | 'Drama'
  | 'Music'
  | 'Harikatha'
  | 'Festival'
  | 'Other';

export const SPORT_CATEGORIES: SportCategory[] = [
  'Cricket', 'Kabaddi', 'Kho-Kho', 'Volleyball', 'Football',
  'Athletics', 'Carrom', 'Chess',
  'Folk Dance', 'Drama', 'Music', 'Harikatha', 'Festival', 'Other',
];

export type SportEvent = {
  id: string;
  title: string;
  sport: SportCategory;
  venue: string;
  date: string;        // ISO yyyy-mm-dd
  time: string;        // HH:MM (24h)
  organiser: string;
  contact: string;
  description: string;
  postedAt: string;    // ISO timestamp
};

const STORAGE_KEY = 'gymkhana.events.v2';
const LEGACY_KEYS = ['gymkhana.events.v1'];

export const SEED_EVENTS: SportEvent[] = [
  {
    id: 'seed-village-cricket-cup',
    title: 'Gattuvaripalle Village Cricket Cup — Opening Match',
    sport: 'Cricket',
    venue: 'Village Cricket Ground (near temple)',
    date: '2026-06-12',
    time: '15:30',
    organiser: 'Youth Sports Club, Gattuvaripalle',
    contact: '+91-98765-43210',
    description:
      'Opening fixture of the annual village cricket cup between East-side XI and West-side XI. Tape-ball tournament, 10 overs a side. All villagers welcome to cheer.',
    postedAt: '2026-05-10T09:00:00.000Z',
  },
  {
    id: 'seed-kabaddi-night',
    title: 'Kabaddi Tournament Under Lights',
    sport: 'Kabaddi',
    venue: 'Panchayat ground',
    date: '2026-06-21',
    time: '19:00',
    organiser: 'Village Kabaddi Sangham',
    contact: '+91-90000-12345',
    description:
      'Knock-out kabaddi tournament between teams from Gattuvaripalle and neighbouring villages. Trophy and cash prize for the winning team. Entry free for spectators.',
    postedAt: '2026-05-12T11:30:00.000Z',
  },
  {
    id: 'seed-sankranti-cultural-night',
    title: 'Sankranti Cultural Night — Folk Dance & Harikatha',
    sport: 'Folk Dance',
    venue: 'Village community hall',
    date: '2026-05-30',
    time: '18:30',
    organiser: 'Gattuvaripalle Mahila Mandali',
    contact: 'cultural@gattuvaripalle.example',
    description:
      'Evening of folk dance, harikatha and traditional music to celebrate the season. Children\'s performances followed by a community dinner. Bring the whole family.',
    postedAt: '2026-05-08T14:15:00.000Z',
  },
];

function isBrowser() {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

export function loadEvents(): SportEvent[] {
  if (!isBrowser()) return SEED_EVENTS;
  try {
    for (const key of LEGACY_KEYS) window.localStorage.removeItem(key);
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_EVENTS));
      return SEED_EVENTS;
    }
    const parsed = JSON.parse(raw) as SportEvent[];
    if (!Array.isArray(parsed)) return SEED_EVENTS;
    return parsed;
  } catch {
    return SEED_EVENTS;
  }
}

export function saveEvent(event: Omit<SportEvent, 'id' | 'postedAt'>): SportEvent {
  const full: SportEvent = {
    ...event,
    id: `evt-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    postedAt: new Date().toISOString(),
  };
  if (isBrowser()) {
    const current = loadEvents();
    const next = [full, ...current];
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }
  return full;
}

export function deleteEvent(id: string): void {
  if (!isBrowser()) return;
  const next = loadEvents().filter((e) => e.id !== id);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
}

export function findEvent(id: string): SportEvent | undefined {
  return loadEvents().find((e) => e.id === id);
}
