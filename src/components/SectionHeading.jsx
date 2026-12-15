import { motion } from 'motion/react';
import { EASE_EDITORIAL } from '../data/motionPresets.js';

export default function SectionHeading({ kicker, title, subtitle, align = 'left', compact = false }) {
  const alignment = align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-3xl';
  const spacing = compact ? 'mb-8 lg:mb-10' : 'mb-12 md:mb-16';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
      className={`${spacing} ${alignment}`}
    >
      <p className="font-mono text-xs tracking-[0.14em] text-[var(--accent-deep)] dark:text-[var(--accent)] mb-3">
        {kicker}
      </p>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold leading-[1.12] tracking-[-0.015em] text-[var(--text-primary)]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[var(--text-secondary)] max-w-2xl">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
