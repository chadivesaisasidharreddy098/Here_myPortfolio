import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, FileDown } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { careerTimeline, credentialsList, identity } from '../data/universe';
import { OrbitalSculpture } from '../components/OrbitalSculpture';
import { SectionLabel } from '../components/home/SectionLabel';
import { ResearchUniverseSection } from '../components/home/ResearchUniverseSection';
import { ProjectLabSection } from '../components/home/ProjectLabSection';
import { TechnologyArsenalSection } from '../components/home/TechnologyArsenalSection';
import { CurrentlyBuildingSection } from '../components/home/CurrentlyBuildingSection';
import { downloadResumePdf } from '../utils/cvPdf';

export function HomePage() {
  usePageMeta(
    'AI, Cloud & API Developer',
    `${identity.fullName} — MCA (Generative AI) student at ${identity.university}. Building CTIaaS, FintechAPI (MuleSoft & REST), and modern AI/cloud solutions.`
  );

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="paper-grain">
      {/* 01 — INTRODUCTION */}
      <section
        id="introduction"
        className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-20 pb-8 sm:pt-24 sm:pb-12"
      >
        <div className="pointer-events-none absolute top-1/2 right-[-24%] h-[320px] w-[320px] -translate-y-1/2 opacity-30 sm:right-[-6%] sm:h-[560px] sm:w-[560px] sm:opacity-60 lg:right-[2%] lg:h-[640px] lg:w-[640px] lg:opacity-75">
          <OrbitalSculpture className="h-full w-full" />
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-2 px-4 sm:gap-4 sm:px-8 lg:px-12">
          <div className="flex items-center gap-2.5 font-mono-idx text-[10px] tracking-[0.18em] text-muted uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-accent dot-pulse" aria-hidden="true" />
            <span>{identity.location}</span>
          </div>
          <p className="font-mono-idx text-[10px] tracking-[0.14em] text-subtle uppercase">
            {identity.university} · {identity.expectedGraduation}
          </p>
        </div>

        <div className="relative z-10 mx-auto my-auto w-full max-w-[1440px] px-4 py-8 sm:px-8 sm:py-12 lg:px-12">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="font-mono-idx text-[10px] tracking-[0.18em] text-accent uppercase sm:text-[11px] sm:tracking-[0.22em]"
          >
            {identity.subtitle}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-4xl font-display text-[clamp(2.4rem,7.2vw,6.8rem)] font-light leading-[0.98] tracking-[-0.02em] text-ink sm:mt-5"
          >
            {identity.heroStatement}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 border-t border-rule pt-6 sm:mt-10 sm:pt-7"
          >
            <p className="font-display text-[clamp(1.75rem,4.6vw,4.2rem)] font-normal leading-[1.06] tracking-tight text-ink">
              {identity.fullName}
            </p>
            <p className="mt-2 font-mono-idx text-[11px] tracking-[0.1em] text-muted uppercase sm:text-xs sm:tracking-[0.14em]">
              {identity.statusLine}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
          >
            <button
              type="button"
              onClick={scrollToProjects}
              data-cursor="WORK"
              className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-ink px-7 py-3.5 font-mono-idx text-xs font-medium tracking-[0.16em] text-canvas uppercase transition-colors hover:bg-accent sm:w-auto"
            >
              <span>Explore My Work</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => void downloadResumePdf()}
              data-cursor="PDF"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-strong/40 bg-canvas/85 px-6 py-3.5 font-mono-idx text-xs tracking-[0.16em] text-ink uppercase backdrop-blur-sm transition-colors hover:border-accent hover:text-accent sm:w-auto"
            >
              <FileDown className="h-3.5 w-3.5" />
              <span>Download Resume (PDF)</span>
            </button>
          </motion.div>
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between border-t border-rule/70 px-4 pt-4 font-mono-idx text-[10px] tracking-[0.16em] text-subtle uppercase sm:px-8 sm:pt-5 sm:tracking-[0.2em] lg:px-12">
          <span>AI · Cloud · API Integration</span>
          <span>Scroll ↓</span>
        </div>
      </section>

      {/* 02 — ABOUT ME */}
      <section id="about" className="scroll-mt-20 border-t border-rule py-16 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <SectionLabel num="02" tag="Profile" title="About Me" />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-8 lg:col-span-5 lg:space-y-10">
              <blockquote className="font-display text-2xl font-light italic leading-[1.24] text-ink sm:text-4xl">
                “{identity.about.pullQuote}”
              </blockquote>

              <figure className="mx-auto max-w-[260px] sm:max-w-[300px] lg:mx-0">
                <div className="aspect-[4/5] overflow-hidden border border-rule bg-subtle p-1.5">
                  <img
                    src={identity.photoPath}
                    alt={`${identity.fullName} — Portrait`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="mt-2.5 text-center font-mono-idx text-[10px] tracking-[0.12em] text-subtle uppercase lg:text-left">
                  {identity.fullName} · {identity.university}
                </figcaption>
              </figure>
            </div>

            <div className="flex flex-col justify-between lg:col-span-6 lg:col-start-7">
              <div className="space-y-6 text-[15.5px] leading-[1.82] text-muted sm:text-[16px]">
                {identity.about.paragraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 0
                        ? 'first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-6xl first-letter:font-light first-letter:leading-[0.82] first-letter:text-accent'
                        : ''
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <dl className="mt-12 divide-y divide-rule border-t border-b border-rule">
                {identity.about.pillars.map((pillar) => (
                  <div key={pillar.label} className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:items-baseline">
                    <dt className="font-mono-idx text-[10px] tracking-[0.18em] text-accent uppercase sm:col-span-4">
                      {pillar.label}
                    </dt>
                    <dd className="text-sm text-ink sm:col-span-8">{pillar.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* 03 — CORE FOCUS AREAS */}
      <ResearchUniverseSection />

      {/* 04 — SELECTED PROJECTS */}
      <ProjectLabSection />

      {/* 05 — TECHNICAL SKILLS */}
      <TechnologyArsenalSection />

      {/* 06 — EXPERIENCE & EDUCATION */}
      <section id="journey" className="scroll-mt-20 border-t border-rule py-20 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <SectionLabel
            num="06"
            tag="Timeline"
            title="Experience & Education"
            subtitle="From undergraduate AR/VR foundations and an AICTE & Google AI-ML Virtual Internship to my MCA in Generative AI and active builds."
          />

          <div className="relative">
            <div className="grid grid-cols-1 gap-0 border-l border-rule pl-6 lg:flex lg:snap-x lg:snap-mandatory lg:gap-0 lg:overflow-x-auto lg:border-t lg:border-l-0 lg:pl-0 lg:pb-6">
              {careerTimeline.map((entry, idx) => (
                <motion.article
                  key={entry.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className="relative flex flex-col justify-between border-b border-rule py-7 lg:w-[360px] lg:shrink-0 lg:snap-start lg:border-r lg:border-b-0 lg:px-7 lg:pt-10 lg:pb-6"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[29px] top-8 h-2.5 w-2.5 rounded-full border-2 border-canvas lg:-top-[5px] lg:left-7 ${
                      entry.status === 'Current' ? 'bg-accent dot-pulse' : 'bg-rule-strong/35'
                    }`}
                  />
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono-idx text-[10px] tracking-[0.16em] uppercase">
                      <span className={entry.status === 'Current' ? 'text-accent' : 'text-subtle'}>{entry.period}</span>
                      <span className="text-subtle">{entry.phase}</span>
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-light leading-tight text-ink sm:text-3xl">{entry.title}</h3>
                    <p className="mt-1.5 text-xs font-medium text-muted">{entry.institution}</p>
                    <p className="mt-4 text-sm leading-relaxed text-muted">{entry.description}</p>
                  </div>
                  <p className="mt-6 font-mono-idx text-[10px] tracking-[0.14em] text-subtle uppercase">
                    {entry.status}
                  </p>
                </motion.article>
              ))}
            </div>
            <p className="mt-2 hidden text-right font-mono-idx text-[10px] tracking-[0.16em] text-subtle uppercase lg:block">
              Scroll horizontally →
            </p>
          </div>
        </div>
      </section>

      {/* 07 — CURRENTLY BUILDING */}
      <CurrentlyBuildingSection />

      {/* 08 — CERTIFICATIONS, WORKSHOPS & SEMINARS */}
      <section id="credentials" className="scroll-mt-20 border-t border-rule py-20 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <SectionLabel
            num="08"
            tag="Verified Credentials"
            title="Certifications & Workshops"
            subtitle="Certified by IBM, Google/Coursera, Infosys Springboard, and LinkedIn Learning, alongside attended technical sessions and seminars."
          />

          <div className="divide-y divide-rule border-t border-b border-rule">
            {credentialsList.map((item) => (
              <article key={item.id} className="grid grid-cols-1 gap-3 py-6 sm:py-7 lg:grid-cols-12 lg:items-baseline">
                <div className="flex items-center gap-3 lg:col-span-3">
                  <span className="font-mono-idx text-xs text-accent">{item.index}</span>
                  <span className="font-mono-idx text-[10px] tracking-[0.16em] text-subtle uppercase">{item.type}</span>
                </div>
                <div className="lg:col-span-6">
                  <h3 className="font-display text-2xl font-light text-ink">{item.title}</h3>
                  <p className="mt-1 text-sm text-muted">{item.issuer}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-subtle">{item.detail}</p>
                </div>
                <div className="lg:col-span-3 lg:text-right">
                  <span className="font-mono-idx text-xs text-muted">{item.date}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 09 — CONTACT */}
      <section id="contact" className="scroll-mt-20 border-t border-rule bg-subtle/35 py-20 sm:py-32 lg:py-36">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <p className="font-mono-idx text-[10px] tracking-[0.22em] text-accent uppercase">
            09 · Let&apos;s Connect
          </p>

          <h2 className="mt-4 max-w-4xl font-display text-[clamp(2.25rem,6.5vw,5.8rem)] font-light leading-[1.04] tracking-tight text-ink sm:mt-5">
            Let&apos;s build something meaningful together.
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-10 border-t border-rule pt-8 sm:mt-14 sm:pt-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-mono-idx text-[10px] tracking-[0.2em] text-subtle uppercase">
                Email &amp; Phone
              </p>
              <a
                href={`mailto:${identity.email}`}
                data-cursor="EMAIL"
                className="editorial-underline mt-2 break-all font-display text-2xl font-light text-ink hover:text-accent sm:text-4xl"
              >
                {identity.email}
              </a>
              <p className="mt-2 font-mono-idx text-xs text-muted">{identity.phone}</p>

              <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-4">
                <Link
                  to="/contact"
                  data-cursor="WRITE"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 font-mono-idx text-xs tracking-[0.16em] text-canvas uppercase transition-colors hover:bg-accent sm:w-auto"
                >
                  <span>Send a Message</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>

                <button
                  type="button"
                  onClick={() => void downloadResumePdf()}
                  data-cursor="PDF"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-strong/40 px-6 py-3 font-mono-idx text-xs tracking-[0.16em] text-ink uppercase transition-colors hover:border-accent hover:text-accent sm:w-auto"
                >
                  <FileDown className="h-3.5 w-3.5" />
                  <span>Download Resume (PDF)</span>
                </button>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6 lg:col-span-5 lg:col-start-8">
              <div className="divide-y divide-rule border-t border-b border-rule">
                {Object.values(identity.profiles).map((profile) => (
                  <a
                    key={profile.label}
                    href={profile.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex flex-col gap-1 py-4 text-sm transition-colors hover:text-accent sm:flex-row sm:items-center sm:justify-between"
                  >
                    <span className="font-mono-idx text-xs tracking-[0.14em] uppercase">{profile.label}</span>
                    <span className="inline-flex items-center gap-1.5 break-all text-xs text-muted group-hover:text-accent">
                      <span>{profile.handle}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
