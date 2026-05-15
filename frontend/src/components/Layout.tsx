import { Outlet, Link } from 'react-router-dom';
import { Navbar } from './Navbar';

export function Layout() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-navy-900 text-ink-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-[1.5fr_1fr_1fr] gap-8">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.3em] text-saffron-300 uppercase mb-2">
              Village sports & culturals
            </p>
            <p className="mb-2 flex items-baseline gap-1.5">
              <span
                className="text-2xl text-[#fb923c]"
                style={{ fontFamily: '"Plus Jakarta Sans", Inter, system-ui, sans-serif', fontWeight: 700, letterSpacing: '-0.01em' }}
              >
                Gymkhana,
              </span>
              <span className="inline-flex items-baseline gap-1.5">
                <span aria-hidden="true" className="text-xl sm:text-2xl translate-y-[1px]">🌻</span>
                <span
                  className="relative text-2xl sm:text-3xl text-[#4ade80]"
                  style={{ fontFamily: '"Yatra One", "Plus Jakarta Sans", system-ui, sans-serif', fontWeight: 400, letterSpacing: '0.01em' }}
                >
                  Gattuvaripalle
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-[3px] rounded-full bg-gradient-to-r from-saffron-400 via-saffron-500 to-saffron-400"
                  />
                </span>
                <span aria-hidden="true" className="text-xl sm:text-2xl translate-y-[1px]">🌻</span>
              </span>
            </p>
            <p className="text-sm text-ink-200/85 leading-relaxed max-w-sm mt-3">
              A community noticeboard for sports tournaments,
              festivals and cultural nights happening around the village.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white mb-3">Explore</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/events" className="text-ink-200 hover:text-saffron-300 transition-colors">Events</Link></li>
              <li><Link to="/events/post" className="text-ink-200 hover:text-saffron-300 transition-colors">Post event</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white mb-3">Categories</h3>
            <ul className="space-y-2 text-sm text-ink-200/85">
              <li>🏏 Sports — cricket, kabaddi, kho-kho, volleyball</li>
              <li>🥁 Culturals — folk, drama, harikatha, music</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-navy-800/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-ink-200/60">
            <p>© {new Date().getFullYear()} Gymkhana, Gattuvaripalle.</p>
            <p>By the village, for the village.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
