import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { identity, projectsLab } from '../data/universe';

const disciplines = [
  'All',
  'Agentic AI & Security',
  'MuleSoft & FinTech API',
  'Product & Well-Being',
] as const;

export function ProjectsPage() {
  usePageMeta('Project Laboratory', `Engineering and research case studies by ${identity.fullName} — CTIaaS, FintechAPI, and Holistic Fit.`);
  const [filter, setFilter] = useState<(typeof disciplines)[number]>('All');
  const shown = filter === 'All' ? projectsLab : projectsLab.filter((p) => p.discipline === filter);

  return (
    <div className="paper-grain pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <header className="border-b border-strong pb-10 sm:pb-12">
          <p className="font-mono-idx text-[10px] tracking-[0.22em] text-accent uppercase">Selected Work</p>
          <h1 className="mt-4 font-display text-[clamp(2.4rem,6vw,5.4rem)] font-light leading-[1.02] text-ink">Projects</h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">
            Case studies across Agentic AI, MuleSoft &amp; FinTech APIs, and product design: <strong className="font-medium text-ink">CTIaaS</strong> (In Progress · Est. March 2027), <strong className="font-medium text-ink">FintechAPI</strong> (In Progress), and <strong className="font-medium text-ink">Holistic Fit</strong> (2024).
          </p>
        </header>

        <div className="my-10 flex flex-wrap gap-x-6 gap-y-3 border-b border-rule pb-5">
          {disciplines.map((d) => (
            <button key={d} type="button" onClick={() => setFilter(d)} className={`font-mono-idx text-[11px] tracking-[0.14em] uppercase transition-colors ${filter === d ? 'text-accent' : 'text-muted hover:text-ink'}`}>
              {d}
            </button>
          ))}
        </div>

        <div className="divide-y divide-rule border-b border-rule">
          {shown.map((project) => {
            const dest = project.dedicatedRoute ?? `/projects/${project.slug}`;
            return (
              <article key={project.slug} className="group grid grid-cols-1 gap-6 py-12 lg:grid-cols-12 lg:items-baseline">
                <div className="lg:col-span-2">
                  <span className="font-display text-4xl font-light text-accent">{project.index}</span>
                  <p className="mt-1 font-mono-idx text-[10px] tracking-[0.14em] text-subtle uppercase">{project.status}</p>
                </div>
                <div className="lg:col-span-7">
                  <p className="font-mono-idx text-[10px] tracking-[0.16em] text-muted uppercase">{project.discipline} · {project.year}</p>
                  <h2 className="mt-2 font-display text-3xl font-light leading-tight text-ink sm:text-4xl">
                    <Link to={dest} data-cursor="OPEN">{project.title}</Link>
                  </h2>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{project.tagline}</p>
                  <p className="mt-4 font-mono-idx text-[11px] text-subtle">{project.stack.join(' · ')}</p>
                </div>
                <div className="flex flex-col items-start gap-3 lg:col-span-3 lg:items-end">
                  <Link to={dest} className="editorial-underline font-mono-idx text-xs tracking-[0.14em] text-ink uppercase hover:text-accent">
                    <span>Open Monograph</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  <a href={project.githubUrl} target="_blank" rel="noreferrer" className="font-mono-idx text-[11px] text-subtle uppercase hover:text-ink">GitHub ↗</a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
