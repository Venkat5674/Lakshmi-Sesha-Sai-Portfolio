import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { Award } from 'lucide-react';
import { EASE_EDITORIAL } from '../data/motionPresets.js';

function AnimatedNumber({ target, prefix = '', suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(target);

  useEffect(() => {
    if (!inView || typeof target !== 'number') return undefined;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setDisplay(target);
      return undefined;
    }

    let rafId;
    const duration = 900;
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(eased * target));
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

export default function AchievementCard({ achievement, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: EASE_EDITORIAL }}
      className="neon-card group relative flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-7 hover:-translate-y-0.5"
    >
      <div>
        <div className="flex items-center justify-between gap-4">
          <p className="font-mono text-xs text-[var(--accent-focal)]">
            {achievement.category}
          </p>
          <Award
            className="h-4 w-4 text-[var(--accent)] transition-transform duration-300 group-hover:scale-110"
            strokeWidth={1.6}
          />
        </div>

        <p className="mt-4 font-display text-4xl sm:text-[2.65rem] font-semibold leading-none tracking-tight text-[var(--text-primary)] tabular-nums">
          {typeof achievement.numericTarget === 'number' ? (
            <AnimatedNumber
              target={achievement.numericTarget}
              prefix={achievement.metricPrefix || ''}
              suffix={achievement.metricSuffix || ''}
            />
          ) : (
            achievement.metric
          )}
        </p>

        <h3 className="mt-4 font-sans text-base font-semibold text-[var(--text-primary)]">
          {achievement.title}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
          {achievement.description}
        </p>
      </div>

      <p className="mt-6 pt-4 border-t border-[var(--border-hairline)] font-mono text-xs text-[var(--text-muted)]">
        {achievement.source}
      </p>
    </motion.article>
  );
}
