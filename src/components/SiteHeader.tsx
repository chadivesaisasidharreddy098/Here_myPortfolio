import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { identity } from '../data/universe';
import { downloadResumePdf } from '../utils/cvPdf';

const primaryNav = [
  { label: 'Focus', to: '/#focus' },
  { label: 'Projects', to: '/projects' },
  { label: 'CTIaaS', to: '/ctiaas' },
  { label: 'Skills', to: '/#skills' },
  { label: 'Resume', to: '/resume' },
  { label: 'Contact', to: '/contact' },
];

const indexDirectory = [
  { num: '01', label: 'Home', sub: 'Intro, Headline & Quick Actions', to: '/' },
  { num: '02', label: 'About Me', sub: 'Background, Education & Internship', to: '/#about' },
  { num: '03', label: 'Core Focus', sub: 'AI, Security, APIs & Cloud Domains', to: '/#focus' },
  { num: '04', label: 'Projects', sub: 'CTIaaS, FintechAPI & Holistic Fit', to: '/projects' },
  { num: '05', label: 'CTIaaS Deep Dive', sub: '6-Agent Threat Intelligence Pipeline', to: '/ctiaas' },
  { num: '06', label: 'Technical Skills', sub: 'Python, AI, MuleSoft, AWS & More', to: '/#skills' },
  { num: '07', label: 'Resume / CV', sub: 'View, Print or Download PDF', to: '/resume' },
  { num: '08', label: 'Contact', sub: 'Email, Phone, GitHub & LinkedIn', to: '/contact' },
];

export function SiteHeader() {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleNav = (to: string) => {
    setMenuOpen(false);
    if (to.startsWith('/#')) {
      const sectionId = to.slice(2);
      if (location.pathname !== '/') {
        navigate('/', { state: { scrollTo: sectionId } });
      } else {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }
    navigate(to);
  };

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${scrolled
          ? 'border-b border-rule bg-canvas/90 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
          }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:h-18 sm:px-8 lg:px-12">
          <Link to="/" data-cursor="HOME" className="flex items-center gap-3 text-ink" aria-label={`${identity.fullName} — Home`}>
            <span className="font-mono-idx text-xs font-medium tracking-[0.22em] text-accent">
              {identity.monogram}
            </span>
            <span className="h-3.5 w-px bg-rule" aria-hidden="true" />
            <span className="font-mono-idx text-[11px] tracking-[0.14em] text-muted uppercase">
              {identity.shortBrand}
            </span>
          </Link>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
            {primaryNav.map((item) => {
              const isActive = !item.to.startsWith('/#') && location.pathname === item.to;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNav(item.to)}
                  data-cursor="GO"
                  className={`editorial-underline font-mono-idx text-[11px] tracking-[0.16em] uppercase transition-colors ${isActive ? 'text-accent' : 'text-muted hover:text-ink'
                    }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              data-cursor={theme === 'dark' ? 'LIGHT' : 'DARK'}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-rule text-muted transition-colors hover:border-strong hover:text-ink"
            >
              {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              data-cursor={menuOpen ? 'CLOSE' : 'MENU'}
              aria-expanded={menuOpen}
              aria-controls="fullscreen-directory"
              className="inline-flex h-9 items-center gap-2 rounded-full border border-rule px-4 font-mono-idx text-[11px] tracking-[0.18em] text-ink uppercase transition-colors hover:border-strong"
            >
              <span>{menuOpen ? 'Close' : 'Menu'}</span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="fullscreen-directory"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[60] flex flex-col bg-canvas paper-grain"
          >
            <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between border-b border-rule px-4 sm:h-18 sm:px-8 lg:px-12">
              <span className="font-mono-idx text-[11px] tracking-[0.18em] text-muted uppercase">
                {identity.fullName}
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-9 items-center gap-2 rounded-full border border-rule px-4 font-mono-idx text-[11px] tracking-[0.18em] text-ink uppercase transition-colors hover:border-strong"
              >
                <X className="h-3.5 w-3.5" />
                <span>Close</span>
              </button>
            </div>

            <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 overflow-y-auto px-4 py-8 sm:px-8 sm:py-12 lg:grid-cols-12 lg:px-12 lg:py-14">
              <div className="divide-y divide-rule border-t border-b border-rule lg:col-span-8">
                {indexDirectory.map((entry, idx) => (
                  <motion.button
                    key={entry.num}
                    type="button"
                    onClick={() => handleNav(entry.to)}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.03 * idx, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="group flex w-full items-baseline justify-between gap-4 py-4 text-left transition-colors sm:py-5"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-5">
                      <span className="font-mono-idx text-xs text-accent">{entry.num}</span>
                      <div>
                        <span className="block font-display text-2xl font-light text-ink transition-transform duration-300 group-hover:translate-x-2 sm:text-4xl">
                          {entry.label}
                        </span>
                        <span className="mt-0.5 block text-xs text-muted">{entry.sub}</span>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-subtle transition-colors group-hover:text-accent" />
                  </motion.button>
                ))}
              </div>

              <div className="mt-10 flex flex-col justify-between gap-8 lg:col-span-4 lg:mt-0 lg:pl-12">
                <div>
                  <p className="font-mono-idx text-[10px] tracking-[0.2em] text-subtle uppercase">
                    Profile
                  </p>
                  <p className="mt-3 font-display text-2xl text-ink">{identity.fullName}</p>
                  <p className="mt-1 text-sm text-muted">
                    {identity.degree} · {identity.specialization}
                  </p>
                  <p className="mt-0.5 text-sm text-muted">{identity.university}</p>
                  <p className="mt-1 font-mono-idx text-xs text-subtle">{identity.phone}</p>
                  <p className="mt-0.5 font-mono-idx text-xs text-subtle">{identity.email}</p>

                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      void downloadResumePdf();
                    }}
                    className="mt-6 inline-flex items-center gap-2 border-b border-strong pb-1 font-mono-idx text-xs tracking-[0.16em] text-ink uppercase transition-colors hover:border-accent hover:text-accent"
                  >
                    <span>Download Resume (PDF)</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="border-t border-rule pt-6">
                  <p className="font-mono-idx text-[10px] tracking-[0.2em] text-subtle uppercase">
                    Connect
                  </p>
                  <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
                    {Object.values(identity.profiles).map((p) => (
                      <a key={p.label} href={p.url} target="_blank" rel="noreferrer" className="editorial-underline hover:text-ink">
                        {p.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
