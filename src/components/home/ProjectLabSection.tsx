import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { projectsLab, type ProjectCaseStudy } from '../../data/universe';
import { SectionLabel } from './SectionLabel';

function VisualPlate({ project, hovered }: { project: ProjectCaseStudy; hovered: boolean }) {
  if (project.visualTone === 'monograph') {
    return (
      <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden border border-strong/20 bg-elevated p-5">
        <div className="flex items-center justify-between font-mono-idx text-[10px] tracking-[0.18em] text-subtle uppercase">
          <span>A0 → A5 · Pipeline</span>
          <span className="text-accent">● In Progress · Mar 2027</span>
        </div>
        <div className="my-auto grid grid-cols-3 gap-2 py-4 sm:grid-cols-6">
          {['A0', 'A1', 'A2', 'A3', 'A4', 'A5'].map((code, i) => (
            <motion.div
              key={code}
              animate={{ y: hovered ? (i % 2 === 0 ? -5 : 5) : 0 }}
              transition={{ duration: 0.4, delay: i * 0.03 }}
              className={`flex aspect-square items-center justify-center border font-mono-idx text-xs ${i === 0 ? 'border-accent bg-accent-soft text-accent' : 'border-rule text-muted'
                }`}
            >
              {code}
            </motion.div>
          ))}
        </div>
        <div className="flex justify-between font-mono-idx text-[10px] text-subtle">
          <span>Wazuh · VirusTotal · AbuseIPDB</span>
          <span>LangGraph / CrewAI</span>
        </div>
      </div>
    );
  }

  if (project.visualTone === 'editorial') {
    return (
      <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden border border-rule bg-subtle/60 p-6">
        <p className="font-mono-idx text-[10px] tracking-[0.2em] text-subtle uppercase">
          Mind · Body · Daily Rewards
        </p>
        <div>
          <p className={`font-display text-4xl font-light leading-none transition-transform duration-500 sm:text-5xl ${hovered ? 'translate-x-2 text-accent' : 'text-ink'}`}>
            Holistic Fit
          </p>
          <div className="mt-4 flex gap-3 font-mono-idx text-[10px] text-muted uppercase">
            <span>Fitness</span>
            <span>·</span>
            <span>Wellness</span>
            <span>·</span>
            <span>Gamified UX</span>
          </div>
        </div>
        <div className="h-px w-full bg-rule" />
      </div>
    );
  }

  if (project.visualTone === 'blueprint') {
    return (
      <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden border border-rule bg-canvas p-5">
        <div className="flex items-center justify-between font-mono-idx text-[10px] tracking-[0.16em] text-subtle uppercase">
          <span>MuleSoft · RAML 1.0</span>
          <span className="text-accent">● In Progress</span>
        </div>
        <div className="grid grid-cols-1 gap-2 py-3 font-mono-idx text-[10px] uppercase sm:grid-cols-3 sm:py-0">
          {['JWT Auth', 'RBAC Layer', 'BCrypt + MySQL'].map((layer, idx) => (
            <div
              key={layer}
              className={`border px-2 py-3 text-center transition-colors duration-300 sm:py-5 ${hovered && idx === 1 ? 'border-accent text-accent' : 'border-dashed border-rule text-muted'
                }`}
            >
              {layer}
            </div>
          ))}
        </div>
        <span className="font-mono-idx text-[10px] text-subtle">
          Secure Payment &amp; Transaction Workflows
        </span>
      </div>
    );
  }

  return (
    <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden border border-dashed border-rule bg-elevated/60 p-5">
      <span className="font-mono-idx text-[10px] tracking-[0.2em] text-subtle uppercase">
        Monograph Slot · {project.index}
      </span>
      <span className={`font-display text-5xl font-light transition-transform duration-500 ${hovered ? 'translate-x-2 text-ink' : 'text-outline opacity-60'}`}>
        {project.shortTitle}
      </span>
      <span className="font-mono-idx text-[10px] text-subtle">Editable Case Study</span>
    </div>
  );
}

export function ProjectLabSection() {
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  return (
    <section id="projects" className="scroll-mt-20 border-t border-rule py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <SectionLabel
          num="04"
          tag="Featured Work"
          title="Selected Projects"
          subtitle="Full-width case studies highlighting what I've designed and built—led by CTIaaS (In Progress · Est. March 2027), FintechAPI (In Progress), and Holistic Fit (2024)."
        />

        <div className="divide-y divide-rule border-t border-b border-rule">
          {projectsLab.map((project, idx) => {
            const isHovered = hoveredSlug === project.slug;
            const target = project.dedicatedRoute ?? `/projects/${project.slug}`;
            const isFeatured = idx === 0;

            return (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={() => setHoveredSlug(project.slug)}
                onMouseLeave={() => setHoveredSlug(null)}
                className={`group grid grid-cols-1 items-center gap-8 lg:grid-cols-12 ${isFeatured ? 'py-14 lg:py-20' : 'py-10 lg:py-14'
                  }`}
              >
                <div className={`lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-2 lg:pl-10' : 'lg:pr-10'}`}>
                  <div className="flex flex-wrap items-center gap-3 font-mono-idx text-[11px] tracking-[0.14em] uppercase">
                    <span className="text-accent">{project.index}</span>
                    <span className="h-px w-5 bg-rule" aria-hidden="true" />
                    <span className="text-muted">{project.discipline}</span>
                    <span className="h-px w-5 bg-rule" aria-hidden="true" />
                    <span className={project.status === 'In Progress' || project.status === 'Ongoing' ? 'font-medium text-accent' : 'text-subtle'}>
                      {project.status === 'In Progress' ? `● In Progress · ${project.year.includes('March 2027') ? 'Mar 2027' : 'Active'}` : project.status}
                    </span>
                  </div>

                  <h3 className={`mt-4 font-display font-light leading-[1.08] text-ink transition-transform duration-300 group-hover:translate-x-1 ${isFeatured ? 'text-4xl sm:text-5xl lg:text-[3.4rem]' : 'text-3xl sm:text-4xl'}`}>
                    <Link to={target} data-cursor="CASE STUDY">
                      {project.title}
                    </Link>
                  </h3>

                  <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">
                    {project.tagline}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono-idx text-[11px] text-subtle">
                    {project.stack.slice(0, isFeatured ? 7 : 5).map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-6">
                    <Link
                      to={target}
                      data-cursor="OPEN"
                      className="editorial-underline font-mono-idx text-xs tracking-[0.16em] text-ink uppercase hover:text-accent"
                    >
                      <span>{isFeatured ? 'Explore Full CTIaaS Project' : 'View Case Study'}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono-idx text-[11px] tracking-[0.14em] text-subtle uppercase transition-colors hover:text-ink"
                    >
                      GitHub ↗
                    </a>
                  </div>
                </div>

                <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <Link to={target} data-cursor="VIEW" className="block">
                    <VisualPlate project={project} hovered={isHovered} />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-10 flex justify-end">
          <Link
            to="/projects"
            data-cursor="ALL"
            className="editorial-underline font-mono-idx text-xs tracking-[0.18em] text-ink uppercase hover:text-accent"
          >
            <span>View All Projects</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
