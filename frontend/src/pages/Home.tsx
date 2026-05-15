import { Link } from 'react-router-dom';
import { EVENT_CATEGORIES } from '@/data/studentBodies';

export function Home() {
  return (
    <div>
      <section className="bg-stadium text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-8 items-center">
          <div>
            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.3em] text-saffron-300 uppercase mb-2">
              Gattuvaripalle · sports & culturals
            </p>
            <h2
              className="text-3xl sm:text-4xl text-white mb-3"
              style={{ fontFamily: '"Plus Jakarta Sans", Inter, system-ui, sans-serif', fontWeight: 700, letterSpacing: '-0.02em' }}
            >
              Post and discover sports and cultural events in our village.
            </h2>
            <p className="text-base text-ink-100/85 leading-relaxed max-w-2xl mb-6">
              From a Sunday gully-cricket match to the Sankranti cultural night —
              add it to the Gymkhana board so the whole village can show up.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                to="/events/post"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-saffron-500 hover:bg-saffron-600 text-white text-sm font-semibold tracking-wide uppercase shadow-lg transition-colors"
              >
                Post event
              </Link>
              <Link
                to="/events"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md border border-white/30 text-white hover:bg-white/10 text-sm font-semibold tracking-wide uppercase transition-colors"
              >
                Browse events
              </Link>
            </div>
          </div>

          <div className="hidden lg:flex justify-end">
            <div className="relative w-60 h-60">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-saffron-400/40 via-navy-400/30 to-court-300/30 blur-3xl" />
              <div className="relative h-full flex items-center justify-center text-[140px] drop-shadow-2xl">
                🏏
              </div>
              <span className="absolute top-3 right-2 text-4xl drop-shadow-2xl">🥁</span>
              <span className="absolute bottom-4 left-2 text-3xl drop-shadow-2xl">⚽</span>
              <span className="absolute top-1/2 left-0 text-3xl drop-shadow-2xl">🎭</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-ink-700 mb-6">
            What you can post:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-3xl">
            {EVENT_CATEGORIES.map((b) => (
              <div
                key={b.name}
                className="group rounded-lg border border-ink-200 bg-white hover:border-saffron-300 hover:shadow-md transition-all p-5 flex items-center gap-4"
                title={b.blurb}
              >
                <div className={`w-14 h-14 shrink-0 rounded-full bg-gradient-to-br ${b.tint} flex items-center justify-center text-3xl`}>
                  <span aria-hidden="true">{b.emoji}</span>
                </div>
                <div>
                  <p className="text-base font-semibold text-navy-900 leading-tight">
                    {b.name}
                  </p>
                  <p className="text-xs text-ink-500 mt-0.5">{b.blurb}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
