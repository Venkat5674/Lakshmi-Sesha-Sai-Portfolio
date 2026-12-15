import { motion } from 'motion/react';
import SectionHeading from '../components/SectionHeading.jsx';
import { portfolioData } from '../data/portfolioData.js';
import { EASE_EDITORIAL, staggerContainer, staggerItem } from '../data/motionPresets.js';

export default function About() {
  const { about, personal } = portfolioData;

  return (
    <section
      id="about"
      className="py-16 sm:py-20 lg:min-h-[calc(100vh-4rem)] lg:py-16 lg:flex lg:items-center scroll-mt-16"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading kicker={about.kicker} title={about.title} compact />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 items-stretch">
          {/* Left Column: Editorial Story Card Balanced to Viewport Height */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
            className="neon-card lg:col-span-7 flex flex-col justify-between rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-8"
          >
            <div className="space-y-4">
              <p className="font-display text-xl sm:text-2xl lg:text-[1.6rem] leading-[1.32] text-[var(--text-primary)]">
                {about.lead}
              </p>

              <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.68] text-[var(--text-secondary)]">
                {about.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Clean unboxed "Ask Me About" metadata row */}
            <div className="mt-6 pt-5 border-t border-[var(--border-hairline)]">
              <p className="font-mono text-[11px] text-[var(--text-muted)] mb-2">
                Areas I love discussing
              </p>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium text-[var(--text-primary)]">
                {about.askMeAbout.map((topic, idx) => (
                  <span key={topic} className="inline-flex items-center gap-2.5">
                    <span>{topic}</span>
                    {idx < about.askMeAbout.length - 1 && (
                      <span aria-hidden="true" className="text-[var(--accent)]">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Engineering Pillars Card Matched in Height */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="neon-card lg:col-span-5 flex flex-col justify-between rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-8"
          >
            <div className="flex items-center justify-between pb-4 border-b border-[var(--border-hairline)]">
              <div>
                <p className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                  Engineering Pillars
                </p>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">
                  How I approach building software
                </p>
              </div>
              <span className="font-display italic text-2xl text-[var(--accent)]">
                {personal.monogram}
              </span>
            </div>

            <div className="flex-1 flex flex-col justify-between divide-y divide-[var(--border-hairline)]">
              {about.focusAreas.map((area, idx) => (
                <motion.div
                  key={area.title}
                  variants={staggerItem}
                  className="py-4 first:pt-5 last:pb-0"
                >
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs text-[var(--accent-deep)] dark:text-[var(--accent)]">
                      0{idx + 1}.
                    </span>
                    <h3 className="font-sans text-[15px] font-semibold text-[var(--text-primary)]">
                      {area.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 pl-6 text-xs sm:text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                    {area.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
