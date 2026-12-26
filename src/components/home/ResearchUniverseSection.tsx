import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { focusDomains } from '../../data/universe';
import { SectionLabel } from './SectionLabel';

export function ResearchUniverseSection() {
  const [activeId, setActiveId] = useState<string>(focusDomains[0].id);
  const activeDomain = focusDomains.find((d) => d.id === activeId) ?? focusDomains[0];

  return (
    <section
      id="focus"
      className="scroll-mt-20 border-t border-rule bg-subtle/45 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <SectionLabel
          num="03"
          tag="Interactive Map"
          title="Core Focus Areas"
          subtitle="Six connected areas where I build, learn, and ship—spanning Generative AI, multi-agent systems, security, API integration, and cloud deployment. Tap any node to explore."
        />

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="relative mx-auto aspect-square w-full max-w-[300px] sm:max-w-[500px]">
              <svg
                viewBox="0 0 100 100"
                className="h-full w-full overflow-visible"
                role="img"
                aria-label="Interactive map of six core technical focus areas"
              >
                <circle cx="50" cy="50" r="42" fill="none" stroke="var(--rule)" strokeWidth="0.35" strokeDasharray="1.5 1.8" />
                <circle cx="50" cy="50" r="28" fill="none" stroke="var(--rule)" strokeWidth="0.3" />
                <circle cx="50" cy="50" r="14" fill="none" stroke="var(--rule)" strokeWidth="0.3" />
                <line x1="50" y1="4" x2="50" y2="96" stroke="var(--rule)" strokeWidth="0.25" />
                <line x1="4" y1="50" x2="96" y2="50" stroke="var(--rule)" strokeWidth="0.25" />
                {focusDomains.map((d) => {
                  const isActive = d.id === activeId;
                  return (
                    <line
                      key={`line-${d.id}`}
                      x1="50"
                      y1="50"
                      x2={d.coords.x}
                      y2={d.coords.y}
                      stroke={isActive ? 'var(--accent)' : 'var(--rule)'}
                      strokeWidth={isActive ? '0.65' : '0.3'}
                      className="transition-all duration-300"
                    />
                  );
                })}
                <circle cx="50" cy="50" r="3.2" fill="var(--bg)" stroke="var(--rule-strong)" strokeWidth="0.5" />
                <circle cx="50" cy="50" r="1.2" fill="var(--accent)" />
              </svg>

              {focusDomains.map((domain) => {
                const isActive = domain.id === activeId;
                return (
                  <button
                    key={domain.id}
                    type="button"
                    onClick={() => setActiveId(domain.id)}
                    data-cursor="OPEN"
                    aria-pressed={isActive}
                    aria-label={`${domain.code} ${domain.title}`}
                    style={{ left: `${domain.coords.x}%`, top: `${domain.coords.y}%` }}
                    className={`group absolute -translate-x-1/2 -translate-y-1/2 rounded-full border px-2.5 py-1.5 transition-all duration-300 sm:px-3 ${
                      isActive
                        ? 'z-20 scale-105 border-accent bg-elevated text-ink shadow-md'
                        : 'z-10 border-rule bg-canvas/95 text-muted hover:border-strong hover:text-ink'
                    }`}
                  >
                    <span className="flex items-center gap-1.5 whitespace-nowrap">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${isActive ? 'bg-accent dot-pulse' : 'bg-rule-strong/40 group-hover:bg-accent'
                          }`}
                      />
                      <span className="font-mono-idx text-[10px] tracking-[0.08em] uppercase">
                        {domain.code}
                        <span className="hidden sm:inline"> · {domain.shortLabel}</span>
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:gap-3">
              {focusDomains.map((domain) => {
                const isActive = domain.id === activeId;
                return (
                  <button
                    key={`tab-${domain.id}`}
                    type="button"
                    onClick={() => setActiveId(domain.id)}
                    className={`border px-3 py-2 text-left font-mono-idx text-[10px] tracking-[0.12em] uppercase transition-colors sm:border-0 sm:border-b sm:px-0 sm:py-0 sm:pb-1 sm:text-[11px] sm:tracking-[0.14em] ${isActive
                      ? 'border-accent bg-accent-soft text-accent sm:bg-transparent'
                      : 'border-rule text-muted hover:border-strong hover:text-ink sm:border-transparent sm:hover:border-rule'
                      }`}
                  >
                    <span className="mr-1.5 text-subtle sm:hidden">{domain.code}</span>
                    {domain.title}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-6">
            <AnimatePresence mode="wait">
              <motion.article
                key={activeDomain.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                className="border-t border-strong pt-7"
              >
                <span className="font-mono-idx text-xs tracking-[0.18em] text-accent uppercase">
                  {activeDomain.code} · {activeDomain.axis}
                </span>

                <h3 className="mt-4 font-display text-3xl font-light leading-tight text-ink sm:text-5xl">
                  {activeDomain.title}
                </h3>

                <p className="mt-3 font-display text-xl italic text-muted">
                  “{activeDomain.headline}”
                </p>

                <p className="mt-5 text-[15px] leading-relaxed text-muted">
                  {activeDomain.summary}
                </p>

                <div className="mt-8 grid grid-cols-1 gap-8 border-t border-rule pt-7 sm:grid-cols-2">
                  <div>
                    <h4 className="font-mono-idx text-[10px] tracking-[0.2em] text-subtle uppercase">
                      What I Build &amp; Apply
                    </h4>
                    <ul className="mt-3 space-y-2.5 text-sm text-ink">
                      {activeDomain.capabilities.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-mono-idx text-[10px] tracking-[0.2em] text-subtle uppercase">
                      Key Tools
                    </h4>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {activeDomain.tools.map((tool) => (
                        <span
                          key={tool}
                          className="border border-rule bg-elevated px-2.5 py-1 font-mono-idx text-[11px] text-ink"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-6 border-t border-rule pt-5">
                  {activeDomain.relatedWork.map((link) => (
                    <Link
                      key={link.label}
                      to={link.to}
                      data-cursor="OPEN"
                      className="editorial-underline font-mono-idx text-xs tracking-[0.14em] text-ink uppercase hover:text-accent"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  ))}
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
