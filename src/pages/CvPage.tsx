import { FileDown, Printer } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { credentialsList, identity, projectsLab, techCategories, techTools } from '../data/universe';
import { downloadResumePdf } from '../utils/cvPdf';

export function CvPage() {
  usePageMeta('Resume', `Resume of ${identity.fullName} — MCA (Generative AI), AI, Cloud & API Developer.`);

  return (
    <div className="paper-grain pt-24 pb-20 sm:pt-32 sm:pb-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-8 lg:px-12">
        <div className="no-print mb-10 border-b border-strong pb-8 sm:mb-12 sm:pb-10">
          <p className="font-mono-idx text-[10px] tracking-[0.22em] text-accent uppercase">Resume</p>
          <h1 className="mt-3 font-display text-[clamp(2.4rem,5.5vw,4.8rem)] font-light leading-[1.02] text-ink">
            Resume / CV
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
            Always synced with your latest verified skills, internship, education, certifications, and active projects.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <button
              type="button"
              onClick={() => void downloadResumePdf()}
              data-cursor="PDF"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-ink px-6 py-3 font-mono-idx text-xs tracking-[0.16em] text-canvas uppercase transition-colors hover:bg-accent sm:w-auto"
            >
              <FileDown className="h-3.5 w-3.5" />
              <span>Download Resume (PDF)</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              data-cursor="PRINT"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-strong/40 px-6 py-3 font-mono-idx text-xs tracking-[0.16em] text-ink uppercase transition-colors hover:border-accent hover:text-accent sm:w-auto"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / Save PDF</span>
            </button>
          </div>
        </div>

        <article className="print-sheet border border-rule bg-elevated p-5 sm:p-12">
          <header className="border-b-2 border-strong pb-6">
            <h2 className="font-display text-3xl font-normal text-ink sm:text-5xl">{identity.fullName}</h2>
            <p className="mt-2 text-sm text-muted sm:text-base">{identity.subtitle} · {identity.university}</p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 break-all font-mono-idx text-[11px] text-muted">
              <span>{identity.phone}</span>
              <span>{identity.email}</span>
              <span>{identity.profiles.linkedin.handle}</span>
              <span>{identity.profiles.github.handle}</span>
            </div>
          </header>

          <div className="mt-8 space-y-8 text-sm sm:mt-9 sm:space-y-9">
            <section className="avoid-break">
              <h3 className="border-b border-rule pb-1.5 font-mono-idx text-[10px] tracking-[0.2em] text-accent uppercase">Summary</h3>
              <p className="mt-3 leading-relaxed text-muted">{identity.summary}</p>
            </section>

            <section className="avoid-break">
              <h3 className="border-b border-rule pb-1.5 font-mono-idx text-[10px] tracking-[0.2em] text-accent uppercase">Technical Skills</h3>
              <dl className="mt-3 space-y-2">
                {techCategories.map((cat) => {
                  const list = techTools.filter((t) => t.category === cat.id).map((t) => t.name);
                  return (
                    <div key={cat.id} className="grid grid-cols-1 gap-1 sm:grid-cols-12">
                      <dt className="font-mono-idx text-[11px] text-ink uppercase sm:col-span-3">{cat.label}</dt>
                      <dd className="text-muted sm:col-span-9">{list.join(', ')}</dd>
                    </div>
                  );
                })}
              </dl>
            </section>

            <section className="avoid-break">
              <h3 className="border-b border-rule pb-1.5 font-mono-idx text-[10px] tracking-[0.2em] text-accent uppercase">Projects</h3>
              <div className="mt-4 space-y-4">
                {projectsLab.map((p) => (
                  <div key={p.slug}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-semibold text-ink">
                        {p.title}{' '}
                        <span className="font-mono-idx text-[10px] font-normal text-accent">[{p.status}]</span>
                      </h4>
                      <span className="font-mono-idx text-[11px] text-subtle">{p.year}</span>
                    </div>
                    <p className="mt-1 text-muted">{p.tagline}</p>
                    <p className="mt-0.5 font-mono-idx text-[11px] text-subtle">{p.stack.join(' · ')}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="avoid-break">
              <h3 className="border-b border-rule pb-1.5 font-mono-idx text-[10px] tracking-[0.2em] text-accent uppercase">Internship Experience</h3>
              <div className="mt-4 space-y-4">
                {identity.experience.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-display text-2xl font-normal text-ink">{exp.role}</h4>
                      <span className="font-mono-idx text-xs text-subtle">{exp.duration}</span>
                    </div>
                    <p className="text-sm italic text-muted">{exp.organization}</p>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">
                      {exp.highlights.map((h) => (<li key={h}>{h}</li>))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section className="avoid-break">
              <h3 className="border-b border-rule pb-1.5 font-mono-idx text-[10px] tracking-[0.2em] text-accent uppercase">Education</h3>
              <div className="mt-4 space-y-5">
                {identity.education.map((edu) => (
                  <div key={edu.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-display text-2xl font-normal text-ink">{edu.degree}</h4>
                      <span className="font-mono-idx text-xs text-subtle">{edu.period}</span>
                    </div>
                    <p className="text-sm italic text-muted">{edu.specialization} · {edu.institution}</p>
                    <p className="mt-1 font-mono-idx text-[11px] text-subtle">{edu.grade} · {edu.highlight}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="avoid-break">
              <h3 className="border-b border-rule pb-1.5 font-mono-idx text-[10px] tracking-[0.2em] text-accent uppercase">Certifications, Workshops &amp; Seminars</h3>
              <ul className="mt-3 space-y-1.5 text-muted">
                {credentialsList.map((c) => (
                  <li key={c.id}>
                    <span className="font-mono-idx text-[10px] uppercase text-subtle">[{c.type}]</span>{' '}
                    <span className="text-ink">{c.title}</span> — {c.issuer}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </article>
      </div>
    </div>
  );
}
