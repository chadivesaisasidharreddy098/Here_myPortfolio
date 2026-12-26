import { motion } from 'framer-motion';

interface SectionLabelProps {
  num: string;
  tag: string;
  title: string;
  subtitle?: string;
}

export function SectionLabel({ num, tag, title, subtitle }: SectionLabelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="mb-10 grid grid-cols-1 items-end gap-4 border-b border-rule pb-6 sm:mb-14 sm:gap-6 sm:pb-8 lg:grid-cols-12"
    >
      <div className="lg:col-span-3">
        <span className="font-display text-5xl font-light leading-none text-accent sm:text-7xl">
          {num}
        </span>
        <p className="mt-1.5 font-mono-idx text-[10px] tracking-[0.22em] text-subtle uppercase sm:mt-2">
          {tag}
        </p>
      </div>
      <div className="lg:col-span-9">
        <h2 className="font-display text-3xl font-light leading-[1.06] tracking-tight text-ink sm:text-5xl lg:text-6xl">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">{subtitle}</p>
        )}
      </div>
    </motion.div>
  );
}

