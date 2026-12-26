import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { techCategories, techTools, type TechCategoryId, type TechTool } from '../../data/universe';
import { SectionLabel } from './SectionLabel';

export function TechnologyArsenalSection() {
  const [activeCategory, setActiveCategory] = useState<'all' | TechCategoryId>('all');
  const [selectedTool, setSelectedTool] = useState<TechTool>(techTools[0]);

  const visibleTools =
    activeCategory === 'all'
      ? techTools
      : techTools.filter((t) => t.category === activeCategory);

  const selectedCategoryMeta = techCategories.find((c) => c.id === selectedTool.category);

  return (
    <section
      id="skills"
      className="scroll-mt-20 border-t border-rule bg-subtle/35 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <SectionLabel
          num="05"
          tag="Interactive Stack"
          title="Technical Skills"
          subtitle="Real tools and technologies I use across AI, integration, backend security, databases, and cloud—no fake percentage bars. Pick a category or click any skill to see where I apply it."
        />

        <div
          className="mb-10 flex flex-wrap gap-x-6 gap-y-3 border-b border-rule pb-5"
          role="group"
          aria-label="Filter technologies by category"
        >
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            aria-pressed={activeCategory === 'all'}
            className={`font-mono-idx text-[11px] tracking-[0.16em] uppercase transition-colors ${
              activeCategory === 'all' ? 'text-accent' : 'text-muted hover:text-ink'
            }`}
          >
            All ({techTools.length})
          </button>
          {techCategories.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setActiveCategory(cat.id);
                  const first = techTools.find((t) => t.category === cat.id);
                  if (first) setSelectedTool(first);
                }}
                aria-pressed={active}
                className={`font-mono-idx text-[11px] tracking-[0.16em] uppercase transition-colors ${
                  active ? 'text-accent' : 'text-muted hover:text-ink'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2.5 sm:gap-x-7 sm:gap-y-4">
              {visibleTools.map((tool) => {
                const isSelected = selectedTool.name === tool.name;
                return (
                  <button
                    key={tool.name}
                    type="button"
                    onClick={() => setSelectedTool(tool)}
                    data-cursor="INSPECT"
                    className={`group relative text-left font-display text-2xl font-light leading-tight transition-all duration-300 sm:text-4xl lg:text-[3.35rem] ${
                      isSelected ? 'text-accent italic' : 'text-ink/80 hover:text-ink'
                    }`}
                  >
                    <span>{tool.name}</span>
                    <sup className="ml-1 font-mono-idx text-[9px] not-italic text-subtle">
                      {techCategories.find((c) => c.id === tool.category)?.index}
                    </sup>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="sticky top-28 border-t border-strong pt-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedTool.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="flex items-center justify-between font-mono-idx text-[10px] tracking-[0.18em] uppercase">
                    <span className="text-accent">
                      {selectedCategoryMeta?.index} · {selectedCategoryMeta?.label}
                    </span>
                    <span className="text-subtle">{selectedTool.status}</span>
                  </div>
                  <h3 className="mt-3 font-display text-4xl font-light text-ink">
                    {selectedTool.name}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted">{selectedTool.usage}</p>
                  {selectedCategoryMeta && (
                    <p className="mt-5 border-t border-rule pt-4 text-xs leading-relaxed text-subtle">
                      {selectedCategoryMeta.summary}
                    </p>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
