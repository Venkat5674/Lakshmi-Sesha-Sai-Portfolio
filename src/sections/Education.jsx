import { motion } from 'motion/react';
import SectionHeading from '../components/SectionHeading.jsx';
import { portfolioData } from '../data/portfolioData.js';
import { EASE_EDITORIAL } from '../data/motionPresets.js';

export default function Education() {
  return (
    <section
      id="education"
      className="py-20 sm:py-24 border-t border-[var(--border-hairline)] bg-[var(--bg-section-alt)]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          kicker="02. Academic Foundation"
          title="Education & computer science milestones."
          subtitle="Structured engineering fundamentals built across both Diploma and Bachelor of Technology programs in Computer Science."
        />

        <div className="relative ml-2 sm:ml-4 pl-8 sm:pl-12">
          {/* Animated Vertical Timeline Line */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, ease: EASE_EDITORIAL }}
            style={{ originY: 0 }}
            aria-hidden="true"
            className="absolute left-0 top-2 bottom-2 w-px bg-[var(--border-strong)]"
          />

          <div className="space-y-8 sm:space-y-10">
            {portfolioData.education.map((edu, index) => (
              <div key={edu.id} className="group relative">
                {/* Timeline Connector Node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[38px] sm:-left-[54px] top-8 z-10 flex h-3 w-3 items-center justify-center rounded-full border-2 border-[var(--accent-focal)] bg-[var(--bg-section-alt)] transition-transform duration-300 group-hover:scale-125"
                  style={{
                    boxShadow: '0 0 12px rgba(var(--accent-rgb), 0.7)',
                  }}
                />

                <motion.article
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.65,
                    delay: index * 0.12,
                    ease: EASE_EDITORIAL,
                  }}
                  className="neon-card relative rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-8 hover:-translate-y-0.5"
                >

                <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between">
                  <div>
                    <p className="font-mono text-xs text-[var(--accent-focal)]">
                      {edu.period}
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl sm:text-[1.75rem] font-semibold text-[var(--text-primary)]">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm sm:text-[15px] font-medium text-[var(--text-secondary)]">
                      {edu.institution}
                      <span aria-hidden="true" className="mx-2 text-[var(--accent)]">
                        ·
                      </span>
                      <span>{edu.location}</span>
                    </p>
                  </div>

                  <div className="sm:text-right shrink-0 pt-2 sm:pt-0">
                    <p className="font-mono text-xs text-[var(--text-muted)]">
                      {edu.scoreLabel}
                    </p>
                    <p className="font-display text-2xl sm:text-3xl font-semibold tabular-nums text-[var(--text-primary)]">
                      {edu.scoreValue}
                    </p>
                  </div>
                </div>

                <p className="mt-4 pt-4 border-t border-[var(--border-hairline)] text-sm leading-relaxed text-[var(--text-secondary)]">
                  {edu.highlights}
                </p>
                </motion.article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
