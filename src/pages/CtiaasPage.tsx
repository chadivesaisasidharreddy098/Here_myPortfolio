import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Image as ImageIcon } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { ctiaasDeepDive, identity } from '../data/universe';

export function CtiaasPage() {
  usePageMeta(
    'CTIaaS — Case Study',
    `${ctiaasDeepDive.title} — Flagship MCA project by ${identity.fullName}.`
  );

  const [selectedAgent, setSelectedAgent] = useState(ctiaasDeepDive.agents[0].code);
  const currentAgent =
    ctiaasDeepDive.agents.find((a) => a.code === selectedAgent) ?? ctiaasDeepDive.agents[0];

  return (
    <div className="paper-grain pt-24 pb-20 sm:pt-32 sm:pb-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <Link to="/projects" className="inline-flex items-center gap-2 font-mono-idx text-[11px] tracking-[0.16em] text-muted uppercase transition-colors hover:text-accent">
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>All Projects</span>
        </Link>

        <header className="mt-8 border-b border-strong pb-10 sm:pb-12">
          <div className="flex flex-wrap items-center gap-3 font-mono-idx text-[11px] tracking-[0.18em] uppercase sm:gap-4">
            <span className="inline-flex items-center gap-2 text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-accent dot-pulse" />
              {ctiaasDeepDive.status}
            </span>
            <span className="h-px w-5 bg-rule" />
            <span className="text-muted">{ctiaasDeepDive.type}</span>
          </div>

          <h1 className="mt-5 max-w-5xl font-display text-[clamp(2.1rem,5.8vw,5.2rem)] font-light leading-[1.04] tracking-tight text-ink sm:mt-6">
            {ctiaasDeepDive.title}
          </h1>

          <dl className="mt-8 grid grid-cols-1 gap-5 border-t border-rule pt-6 text-sm sm:mt-10 sm:grid-cols-3 sm:gap-6 sm:pt-7">
            <div>
              <dt className="font-mono-idx text-[10px] tracking-[0.18em] text-subtle uppercase">Institution</dt>
              <dd className="mt-1 text-ink">{ctiaasDeepDive.institution}</dd>
            </div>
            <div>
              <dt className="font-mono-idx text-[10px] tracking-[0.18em] text-subtle uppercase">Timeline</dt>
              <dd className="mt-1 text-ink">{ctiaasDeepDive.timeline}</dd>
            </div>
            <div>
              <dt className="font-mono-idx text-[10px] tracking-[0.18em] text-subtle uppercase">GitHub</dt>
              <dd className="mt-1">
                <a href={ctiaasDeepDive.githubUrl} target="_blank" rel="noreferrer" className="editorial-underline font-mono-idx text-xs uppercase text-ink hover:text-accent">
                  github.com/chadivesaisasidharreddy098 ↗
                </a>
              </dd>
            </div>
          </dl>
        </header>

        <section className="grid grid-cols-1 gap-10 border-b border-rule py-14 sm:py-16 lg:grid-cols-3 lg:gap-12">
          <div>
            <p className="font-mono-idx text-[10px] tracking-[0.2em] text-accent uppercase">01 · Goal</p>
            <p className="mt-3 text-[15px] leading-relaxed text-ink">{ctiaasDeepDive.objective}</p>
          </div>
          <div>
            <p className="font-mono-idx text-[10px] tracking-[0.2em] text-subtle uppercase">02 · Problem</p>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">{ctiaasDeepDive.problemStatement}</p>
          </div>
          <div>
            <p className="font-mono-idx text-[10px] tracking-[0.2em] text-subtle uppercase">03 · Solution</p>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">{ctiaasDeepDive.proposedSolution}</p>
          </div>
        </section>

        <section className="border-b border-rule py-16 sm:py-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-10">
            <div>
              <p className="font-mono-idx text-[10px] tracking-[0.2em] text-accent uppercase">
                04 · System Architecture
              </p>
              <h2 className="mt-2 font-display text-3xl font-light text-ink sm:text-5xl">
                Six-Agent Pipeline
              </h2>
            </div>
            <span className="font-mono-idx text-[10px] tracking-[0.14em] text-subtle uppercase">
              Tap any agent to inspect
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
            {ctiaasDeepDive.agents.map((agent, i) => {
              const active = agent.code === selectedAgent;
              return (
                <button
                  key={agent.code}
                  type="button"
                  onClick={() => setSelectedAgent(agent.code)}
                  data-cursor="INSPECT"
                  className={`flex flex-col justify-between border p-4 text-left transition-all duration-300 sm:p-5 ${
                    active ? 'border-accent bg-elevated shadow-sm' : 'border-rule bg-canvas hover:border-strong'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono-idx text-[10px]">
                    <span className={active ? 'text-accent' : 'text-subtle'}>{agent.code}</span>
                    <span className="text-subtle">0{i + 1}</span>
                  </div>
                  <div className="mt-5 sm:mt-6">
                    <h3 className="font-display text-lg font-normal leading-tight text-ink sm:text-xl">
                      {agent.name.replace(' Agent', '')}
                    </h3>
                    <p className="mt-1 font-mono-idx text-[10px] text-muted">{agent.tool}</p>
                  </div>
                </button>
              );
            })}
          </div>

          <motion.div
            key={currentAgent.code}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-6 grid grid-cols-1 gap-5 border border-rule bg-elevated p-5 sm:p-8 lg:grid-cols-12"
          >
            <div className="lg:col-span-4">
              <span className="font-mono-idx text-[10px] tracking-[0.18em] text-accent uppercase">
                {currentAgent.code} · {currentAgent.layer}
              </span>
              <h3 className="mt-2 font-display text-2xl font-light text-ink sm:text-3xl">{currentAgent.name}</h3>
              <p className="mt-1 font-mono-idx text-xs text-subtle">Stack: {currentAgent.tool}</p>
            </div>
            <div className="flex items-center lg:col-span-8">
              <p className="text-[15px] leading-relaxed text-muted">{currentAgent.role}</p>
            </div>
          </motion.div>

          <div className="mt-8 grid grid-cols-1 gap-2.5 border-t border-rule pt-8 font-mono-idx text-[11px] sm:grid-cols-3 lg:grid-cols-5">
            {['Wazuh / OSINT Intake', 'LangGraph Orchestrator', 'VirusTotal & AbuseIPDB', 'MySQL Storage', 'FastAPI / REST Output'].map((stage, idx) => (
              <div key={stage} className="flex items-center justify-between border border-dashed border-rule px-3.5 py-3 text-muted">
                <span>{stage}</span>
                {idx < 4 && <span className="text-accent">→</span>}
              </div>
            ))}
          </div>
        </section>

        <section className="border-b border-rule py-14 sm:py-16">
          <p className="font-mono-idx text-[10px] tracking-[0.2em] text-accent uppercase">05 · Tech Stack</p>
          <div className="mt-7 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5 lg:gap-8">
            {ctiaasDeepDive.stackGroups.map((group) => (
              <div key={group.label} className="border-t border-rule pt-4">
                <h3 className="font-mono-idx text-[10px] tracking-[0.16em] text-subtle uppercase">{group.label}</h3>
                <ul className="mt-3 space-y-1.5 text-sm text-ink">
                  {group.items.map((item) => (<li key={item}>{item}</li>))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="border-b border-rule py-14 sm:py-16">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <p className="font-mono-idx text-[10px] tracking-[0.2em] text-accent uppercase">06 · Progress</p>
              <h2 className="mt-2 font-display text-3xl font-light text-ink sm:text-4xl">Development Roadmap</h2>
            </div>
            <span className="font-mono-idx text-[11px] text-accent">● In Progress · Expected March 2027</span>
          </div>

          <div className="mt-8 divide-y divide-rule border-t border-b border-rule">
            {ctiaasDeepDive.progress.map((m) => (
              <div key={m.phase} className="grid grid-cols-1 gap-2 py-5 sm:py-6 lg:grid-cols-12 lg:items-baseline">
                <span className="font-mono-idx text-xs text-accent lg:col-span-1">{m.phase}</span>
                <h3 className="font-display text-xl font-light text-ink sm:text-2xl lg:col-span-4">{m.title}</h3>
                <p className="text-sm text-muted lg:col-span-5">{m.note}</p>
                <span className={`font-mono-idx text-[10px] tracking-[0.16em] uppercase lg:col-span-2 lg:text-right ${m.state === 'In Progress' ? 'text-accent' : 'text-subtle'}`}>
                  {m.state}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 gap-12 py-14 sm:py-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono-idx text-[10px] tracking-[0.2em] text-accent uppercase">07 · Screenshots</p>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {ctiaasDeepDive.screenshots.map((shot) => (
                <figure key={shot.label} className="border border-dashed border-rule bg-subtle/40">
                  <div className="flex aspect-[4/3] items-center justify-center text-subtle">
                    <ImageIcon className="h-6 w-6 stroke-[1.25]" />
                  </div>
                  <figcaption className="border-t border-dashed border-rule p-3">
                    <p className="font-mono-idx text-[10px] text-ink">{shot.label}</p>
                    <p className="mt-1 text-[11px] text-subtle">{shot.note}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <p className="font-mono-idx text-[10px] tracking-[0.2em] text-accent uppercase">08 · Next Enhancements</p>
            <ul className="mt-6 space-y-4 border-t border-rule pt-5">
              {ctiaasDeepDive.futureImprovements.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-muted">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <a
              href={ctiaasDeepDive.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 font-mono-idx text-xs tracking-[0.16em] text-canvas uppercase transition-colors hover:bg-accent sm:w-auto"
            >
              <span>View GitHub Profile</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
