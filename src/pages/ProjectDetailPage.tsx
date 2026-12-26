import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { projectsLab } from '../data/universe';
import { usePageMeta } from '../hooks/usePageMeta';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = projectsLab.find((p) => p.slug === slug);
  usePageMeta(project ? project.title : 'Case Study Not Found', project?.tagline);

  if (!project) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-40 text-center">
        <p className="font-mono-idx text-xs text-accent uppercase">404</p>
        <h1 className="mt-3 font-display text-4xl font-light text-ink">Case Study Not Found</h1>
        <Link to="/projects" className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-mono-idx text-xs tracking-[0.16em] text-canvas uppercase">
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Laboratory</span>
        </Link>
      </div>
    );
  }

  if (project.dedicatedRoute) return <Navigate to={project.dedicatedRoute} replace />;

  return (
    <div className="paper-grain pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-5xl px-4 sm:px-8 lg:px-12">
        <Link to="/projects" className="inline-flex items-center gap-2 font-mono-idx text-[11px] tracking-[0.16em] text-muted uppercase hover:text-accent">
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>All Projects</span>
        </Link>
        <header className="mt-8 border-b border-strong pb-10">
          <p className="font-mono-idx text-[11px] tracking-[0.18em] text-accent uppercase">Case Study {project.index} · {project.discipline} · {project.status}</p>
          <h1 className="mt-4 font-display text-4xl font-light leading-tight text-ink sm:text-5xl">{project.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{project.tagline}</p>
        </header>
        <div className="mt-12 space-y-12">
          <section className="grid grid-cols-1 gap-8 border-b border-rule pb-12 md:grid-cols-2">
            <div>
              <h2 className="font-mono-idx text-[10px] tracking-[0.18em] text-accent uppercase">Objective</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink">{project.objective}</p>
            </div>
            <div>
              <h2 className="font-mono-idx text-[10px] tracking-[0.18em] text-subtle uppercase">Problem Statement</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">{project.problemStatement}</p>
            </div>
          </section>
          <section className="border-b border-rule pb-12">
            <h2 className="font-mono-idx text-[10px] tracking-[0.18em] text-accent uppercase">Proposed Solution &amp; Architecture</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">{project.proposedSolution}</p>
            <div className="mt-5 border border-dashed border-rule bg-elevated p-5 font-mono-idx text-xs leading-relaxed text-ink">{project.architectureSummary}</div>
          </section>
          <section className="grid grid-cols-1 gap-8 border-b border-rule pb-12 md:grid-cols-2">
            <div>
              <h2 className="font-mono-idx text-[10px] tracking-[0.18em] text-subtle uppercase">Technology Stack</h2>
              <p className="mt-3 font-mono-idx text-xs leading-relaxed text-ink">{project.stack.join('  ·  ')}</p>
            </div>
            <div>
              <h2 className="font-mono-idx text-[10px] tracking-[0.18em] text-subtle uppercase">Planned Deliverables</h2>
              <ul className="mt-3 space-y-1.5 text-sm text-muted">
                {project.deliverables.map((d) => (<li key={d}>— {d}</li>))}
              </ul>
            </div>
          </section>
          <a href={project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-mono-idx text-xs tracking-[0.16em] text-canvas uppercase transition-colors hover:bg-accent">
            <span>{project.githubPlaceholder ? 'GitHub (Placeholder URL)' : 'View Repository'}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
