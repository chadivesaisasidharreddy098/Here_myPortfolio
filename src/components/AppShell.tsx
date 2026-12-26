import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { CustomCursor } from './CustomCursor';

export function AppShell({ children }: { children: React.ReactNode }) {
  const { pathname, state } = useLocation();
  const { scrollYProgress } = useScroll();
  const progressX = useSpring(scrollYProgress, { stiffness: 180, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    const scrollToId = (state as { scrollTo?: string } | null)?.scrollTo;
    if (scrollToId) {
      const timer = window.setTimeout(() => {
        const el = document.getElementById(scrollToId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, state]);

  return (
    <div className="relative flex min-h-screen flex-col bg-canvas text-ink">
      <motion.div
        style={{ scaleX: progressX, transformOrigin: '0% 50%' }}
        className="no-print fixed top-0 right-0 left-0 z-[55] h-[2px] bg-accent"
        aria-hidden="true"
      />
      <CustomCursor />
      <button
        type="button"
        onClick={() => {
          const el = document.getElementById('main-stage');
          if (el) {
            el.focus();
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:bg-accent focus:px-4 focus:py-2 focus:text-xs focus:text-white"
      >
        Skip to content
      </button>
      <SiteHeader />
      <motion.main
        id="main-stage"
        tabIndex={-1}
        key={pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        className="flex-1 outline-none"
      >
        {children}
      </motion.main>
      <SiteFooter />
    </div>
  );
}
