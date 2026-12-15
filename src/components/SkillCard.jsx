import { motion } from 'motion/react';
import SkillLogo from './SkillLogo.jsx';
import { EASE_EDITORIAL } from '../data/motionPresets.js';

export default function SkillCard({ name, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.04, 0.28),
        ease: EASE_EDITORIAL,
      }}
      whileHover={{ y: -4 }}
      className="neon-card group flex flex-col items-center justify-center gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-4 sm:px-4 sm:py-5 text-center"
    >
      <div
        className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-soft)] text-[var(--accent-focal)] transition-all duration-200 group-hover:scale-105 group-hover:border-[var(--accent)]"
        style={{
          boxShadow: '0 0 18px -6px rgba(var(--accent-rgb), 0.35)',
        }}
      >
        <SkillLogo name={name} />
      </div>

      <span className="text-xs sm:text-[13.5px] font-medium leading-snug text-[var(--text-primary)] break-words">
        {name}
      </span>
    </motion.div>
  );
}
