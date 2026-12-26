import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { identity } from '../data/universe';

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-rule bg-canvas">
      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8 sm:py-14 lg:px-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono-idx text-[10px] tracking-[0.22em] text-accent uppercase">
              {identity.tagline} · {identity.location}
            </p>
            <p className="mt-3 font-display text-3xl font-light text-ink sm:text-4xl">
              {identity.fullName}
            </p>
            <p className="mt-1 text-sm text-muted">
              {identity.subtitle} · {identity.university}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 font-mono-idx text-[11px] tracking-[0.14em] text-muted uppercase">
            <Link to="/projects" className="editorial-underline hover:text-ink">Projects</Link>
            <Link to="/ctiaas" className="editorial-underline hover:text-ink">CTIaaS</Link>
            <Link to="/resume" className="editorial-underline hover:text-ink">Resume</Link>
            <Link to="/contact" className="editorial-underline hover:text-ink">Contact</Link>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-rule pt-6 font-mono-idx text-[11px] text-subtle sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span>© {year} {identity.fullName}</span>
            <span className="hidden sm:inline">·</span>
            <a href={identity.profiles.github.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-ink">
              GitHub <ArrowUpRight className="h-3 w-3" />
            </a>
            <a href={identity.profiles.linkedin.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-ink">
              LinkedIn <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 self-start text-muted transition-colors hover:text-accent sm:self-auto"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
