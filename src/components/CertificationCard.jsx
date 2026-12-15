import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import CertificatePreview from './CertificatePreview.jsx';
import { EASE_EDITORIAL } from '../data/motionPresets.js';

export default function CertificationCard({ certification, index, onSelect }) {
  return (
    <motion.button
      type="button"
      onClick={() => onSelect(certification)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: EASE_EDITORIAL }}
      whileHover={{ y: -4 }}
      className="neon-card group w-full text-left flex flex-col overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-5 cursor-pointer"
    >
      {/* Certification Visual / Image */}
      <div className="w-full overflow-hidden rounded-xl">
        <CertificatePreview certification={certification} />
      </div>

      {/* Certification Name */}
      <div className="mt-4 flex items-start justify-between gap-3 px-1">
        <h3 className="font-display text-xl sm:text-2xl font-semibold leading-snug text-[var(--text-primary)] group-hover:text-[var(--accent-deep)] dark:group-hover:text-[var(--accent)] transition-colors">
          {certification.name}
        </h3>
        <span
          aria-hidden="true"
          className="mt-1 flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-hairline)] text-[var(--text-muted)] transition-all duration-200 group-hover:border-[var(--accent)] group-hover:text-[var(--text-primary)] shrink-0"
        >
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.65} />
        </span>
      </div>
    </motion.button>
  );
}
