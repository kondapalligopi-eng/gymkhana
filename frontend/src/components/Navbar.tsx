import { Link, NavLink } from 'react-router-dom';

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `relative pb-1 text-sm font-medium transition-colors ${
    isActive
      ? 'text-navy-800 after:content-[""] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-0.5 after:bg-saffron-500'
      : 'text-ink-600 hover:text-navy-800'
  }`;

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-ink-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-baseline gap-1.5 group">
            <span
              className="text-lg sm:text-xl text-[#ea580c] group-hover:text-[#c2410c] transition-colors"
              style={{ fontFamily: '"Plus Jakarta Sans", Inter, system-ui, sans-serif', fontWeight: 700, letterSpacing: '-0.01em' }}
            >
              Gymkhana,
            </span>
            <span className="inline-flex items-baseline gap-1.5">
              <span aria-hidden="true" className="text-base sm:text-lg translate-y-[1px]">🌻</span>
              <span
                className="relative text-xl sm:text-2xl text-[#15803d] group-hover:text-[#166534] transition-colors"
                style={{ fontFamily: '"Yatra One", "Plus Jakarta Sans", system-ui, sans-serif', fontWeight: 400, letterSpacing: '0.01em' }}
              >
                Gattuvaripalle
                <span
                  aria-hidden="true"
                  className="absolute left-0 right-0 -bottom-0.5 h-[3px] rounded-full bg-gradient-to-r from-saffron-400 via-saffron-500 to-saffron-400"
                />
              </span>
              <span aria-hidden="true" className="text-base sm:text-lg translate-y-[1px]">🌻</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-7">
            <NavLink to="/" className={navLinkClass} end>Home</NavLink>
            <NavLink to="/events" className={navLinkClass}>Events</NavLink>
          </nav>

          <Link
            to="/events/post"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-md bg-saffron-500 hover:bg-saffron-600 text-white text-xs font-semibold tracking-wide uppercase shadow-sm transition-colors"
          >
            Post event
          </Link>
        </div>
      </div>
    </header>
  );
}
