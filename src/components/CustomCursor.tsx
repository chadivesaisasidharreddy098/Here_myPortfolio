import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [label, setLabel] = useState<string>('');

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const smoothX = useSpring(mouseX, { stiffness: 460, damping: 36, mass: 0.35 });
  const smoothY = useSpring(mouseY, { stiffness: 460, damping: 36, mass: 0.35 });

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('a, button, [data-cursor]');
      if (interactive) {
        setHovered(true);
        setLabel(interactive.getAttribute('data-cursor') || '');
      } else {
        setHovered(false);
        setLabel('');
      }
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <div className="custom-cursor-layer pointer-events-none fixed inset-0 z-[100]" aria-hidden="true">
      <motion.div
        style={{ x: mouseX, y: mouseY }}
        animate={{ opacity: visible ? 1 : 0, scale: hovered ? 0.4 : 1 }}
        transition={{ duration: 0.15 }}
        className="fixed top-0 left-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent"
      />
      <motion.div
        style={{ x: smoothX, y: smoothY }}
        animate={{
          opacity: visible ? 1 : 0,
          width: hovered ? (label ? 68 : 42) : 26,
          height: hovered ? (label ? 68 : 42) : 26,
        }}
        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
        className={`fixed top-0 left-0 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border ${
          hovered ? 'border-accent bg-accent-soft' : 'border-rule-strong/50 bg-transparent'
        }`}
      >
        {hovered && label && (
          <span className="font-mono-idx text-[9px] font-medium tracking-[0.16em] text-ink uppercase">
            {label}
          </span>
        )}
      </motion.div>
    </div>
  );
}
