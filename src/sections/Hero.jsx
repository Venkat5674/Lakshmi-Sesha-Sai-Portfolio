import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, ArrowRight, ArrowUpRight, FileText, Github, Linkedin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData.js';
import { EASE_EDITORIAL, fadeUpVariant } from '../data/motionPresets.js';

const MARQUEE_ITEMS = [
  'Full-Stack Engineering',
  'React & Next.js',
  'Node.js & Express',
  'Java Spring Boot',
  'PostgreSQL & Prisma',
  'Google Gemini AI',
  'JWT & RBAC Security',
  'Data Structures & Algorithms',
];

export default function Hero() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 42]);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 24]);

  const { personal, heroMetrics } = portfolioData;

  const scrollToSection = (event, id) => {
    event.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative overflow-hidden hero-wash pt-28 pb-0 sm:pt-32 lg:pt-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Split-Screen Hero: Name, Role, One-Line About, Buttons | Circular Portrait */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Focused Editorial Intro */}
          <div className="lg:col-span-7 flex flex-col justify-center order-2 lg:order-1">
            <motion.p
              custom={0.04}
              initial="hidden"
              animate="visible"
              variants={fadeUpVariant}
              className="font-display italic text-xl sm:text-2xl text-[var(--text-secondary)] mb-2"
            >
              {personal.greeting}
            </motion.p>

            {/* Name */}
            <motion.h1
              custom={0.1}
              initial="hidden"
              animate="visible"
              variants={fadeUpVariant}
              className="font-display text-[2.15rem] sm:text-5xl lg:text-[4rem] font-semibold leading-[1.06] tracking-[-0.02em] text-[var(--text-primary)]"
            >
              {personal.fullName}
            </motion.h1>

            {/* Role */}
            <motion.p
              custom={0.18}
              initial="hidden"
              animate="visible"
              variants={fadeUpVariant}
              className="mt-4 text-lg sm:text-xl font-medium text-[var(--accent-deep)] dark:text-[var(--accent)]"
            >
              {personal.role}
            </motion.p>

            {/* One Line About Me */}
            <motion.p
              custom={0.26}
              initial="hidden"
              animate="visible"
              variants={fadeUpVariant}
              className="mt-4 text-[15px] sm:text-base lg:text-[17px] leading-relaxed text-[var(--text-secondary)] max-w-xl"
            >
              {personal.oneLineBio}
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              custom={0.34}
              initial="hidden"
              animate="visible"
              variants={fadeUpVariant}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                onClick={(e) => scrollToSection(e, 'projects')}
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[var(--accent-deep)] dark:bg-[var(--accent)] px-6 py-3 text-sm font-medium text-[var(--accent-contrast)] transition-transform duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                Explore My Work
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </a>

              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, 'contact')}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-transparent px-6 py-3 text-sm font-medium text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--accent)] hover:bg-[var(--bg-soft)] whitespace-nowrap shrink-0"
              >
                Let&apos;s Connect
              </a>

              <a
                href={personal.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] whitespace-nowrap shrink-0"
              >
                <FileText className="h-4 w-4" strokeWidth={1.6} />
                Resume
              </a>
            </motion.div>

            {/* Clean Social Row */}
            <motion.div
              custom={0.42}
              initial="hidden"
              animate="visible"
              variants={fadeUpVariant}
              className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[var(--border-hairline)] pt-6 text-sm text-[var(--text-secondary)]"
            >
              <a
                href={personal.socials.github.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-[var(--text-primary)] whitespace-nowrap"
              >
                <Github className="h-4 w-4" strokeWidth={1.65} />
                <span>GitHub</span>
              </a>
              <span aria-hidden="true" className="text-[var(--border-strong)]">
                ·
              </span>
              <a
                href={personal.socials.linkedin.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-[var(--text-primary)] whitespace-nowrap"
              >
                <Linkedin className="h-4 w-4" strokeWidth={1.65} />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </a>
              <span aria-hidden="true" className="text-[var(--border-strong)]">
                ·
              </span>
              <a
                href={personal.socials.leetcode.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--text-primary)] whitespace-nowrap"
              >
                <span>LeetCode</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </a>
            </motion.div>
          </div>

          {/* Right Column: Rounded Circle Hero Portrait Design */}
          <div className="lg:col-span-5 flex items-center justify-center order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.12, ease: EASE_EDITORIAL }}
              style={{ y: portraitY }}
              className="relative flex items-center justify-center p-3 sm:p-6 max-w-full"
            >
              {/* Subtle Ambient Circular Neon Halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-1 rounded-full blur-2xl opacity-80"
                style={{
                  background:
                    'radial-gradient(circle, rgba(var(--accent-rgb), 0.34), transparent 70%)',
                }}
              />

              {/* Outer Rotating Orbital Ring */}
              <motion.div
                aria-hidden="true"
                style={{ rotate: ringRotate }}
                className="pointer-events-none absolute inset-0 rounded-full border border-dashed border-[var(--accent)]/55"
              />

              {/* Secondary Fine Offset Ring */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2 sm:inset-3 rounded-full border border-[var(--border-hairline)]"
              />

              {/* Primary Circular Portrait Medallion */}
              <div
                className="relative h-56 w-56 sm:h-80 sm:w-80 lg:h-[360px] lg:w-[360px] xl:h-[390px] xl:w-[390px] max-w-[calc(100vw-3rem)] aspect-square rounded-full border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] p-2 sm:p-2.5 transition-shadow duration-300"
                style={{
                  boxShadow:
                    '0 0 34px -6px rgba(var(--accent-rgb), 0.42), var(--shadow-card)',
                }}
              >
                <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
                  {personal.profileImage ? (
                    <div className="relative h-full w-full group">
                      <img
                        src={personal.profileImage}
                        alt={personal.fullName}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-[50%_18%] opacity-100 dark:opacity-0 transition-all duration-500 ease-out group-hover:scale-[1.03]"
                      />
                      {personal.profileImageDark && (
                        <img
                          src={personal.profileImageDark}
                          alt={personal.fullName}
                          referrerPolicy="no-referrer"
                          className="absolute inset-0 h-full w-full object-cover object-[50%_18%] opacity-0 dark:opacity-100 transition-all duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      )}
                    </div>
                  ) : (
                    <>
                      {/* Soft Studio Editorial Circle Artwork */}
                      <svg
                        viewBox="0 0 360 360"
                        fill="none"
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 h-full w-full"
                      >
                        <defs>
                          <radialGradient id="circlePortraitGlow" cx="50%" cy="38%" r="60%">
                            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.24" />
                            <stop offset="68%" stopColor="var(--bg-soft)" stopOpacity="0.55" />
                            <stop offset="100%" stopColor="var(--bg-canvas)" stopOpacity="0" />
                          </radialGradient>
                        </defs>
                        <circle cx="180" cy="180" r="180" fill="url(#circlePortraitGlow)" />
                        <circle
                          cx="180"
                          cy="180"
                          r="142"
                          stroke="var(--accent)"
                          strokeOpacity="0.28"
                          strokeWidth="1"
                        />
                        <circle
                          cx="180"
                          cy="180"
                          r="116"
                          stroke="var(--border-strong)"
                          strokeOpacity="0.45"
                          strokeDasharray="2 6"
                        />
                      </svg>

                      {/* Centered Circular Portrait Focal Composition */}
                      <div className="relative z-10 flex flex-col items-center justify-center px-6 text-center">
                        <div className="flex h-28 w-28 sm:h-32 sm:w-32 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)]/90 shadow-sm">
                          <span className="font-display text-5xl sm:text-6xl font-semibold tracking-tight text-[var(--accent-deep)] dark:text-[var(--accent)]">
                            {personal.monogram}
                          </span>
                        </div>

                        <p className="mt-5 font-display text-xl sm:text-2xl font-medium text-[var(--text-primary)]">
                          Lakshmi Sesha Sai
                        </p>
                        <p className="mt-1 font-mono text-[11px] tracking-wide text-[var(--text-secondary)]">
                          MERN · Java · Applied AI
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Full-Width Verified Metrics Row (Below Hero Split) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.48, ease: EASE_EDITORIAL }}
          className="mt-14 lg:mt-16 grid grid-cols-2 gap-6 border-y border-[var(--border-hairline)] py-8 lg:grid-cols-4 lg:gap-8"
        >
          {heroMetrics.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <p className="font-display text-3xl sm:text-4xl font-semibold tabular-nums text-[var(--text-primary)]">
                {metric.value}
              </p>
              <p className="text-xs sm:text-[13px] leading-snug text-[var(--text-secondary)]">
                {metric.label}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Scroll-Down Indicator */}
        <div className="flex justify-center py-8">
          <a
            href="#about"
            onClick={(e) => scrollToSection(e, 'about')}
            className="group inline-flex items-center gap-2.5 text-xs font-medium tracking-wide text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
          >
            <span>Scroll to explore</span>
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex"
            >
              <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.6} />
            </motion.span>
          </a>
        </div>
      </div>

      {/* Subtle Editorial Marquee Divider */}
      <div
        aria-hidden="true"
        className="border-y border-[var(--border-hairline)] bg-[var(--bg-soft)]/55 py-3.5 overflow-hidden select-none"
      >
        <div className="animate-editorial-marquee">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="mx-6 inline-flex items-center gap-6 text-xs sm:text-[13px] font-medium tracking-wide text-[var(--text-secondary)] whitespace-nowrap"
            >
              <span>{item}</span>
              <span className="text-[var(--accent)]">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
