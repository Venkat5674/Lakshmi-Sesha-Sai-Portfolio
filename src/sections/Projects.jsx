import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll } from 'motion/react';
import { ArrowUpRight, ExternalLink, Github, X } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import ProjectVisual from '../components/ProjectVisual.jsx';
import { portfolioData } from '../data/portfolioData.js';
import { EASE_EDITORIAL } from '../data/motionPresets.js';

export default function Projects() {
  const stackContainerRef = useRef(null);
  const [selectedProject, setSelectedProject] = useState(null);

  const { scrollYProgress } = useScroll({
    target: stackContainerRef,
    offset: ['start start', 'end end'],
  });

  useEffect(() => {
    if (!selectedProject) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="py-20 sm:py-24 lg:py-28 border-t border-[var(--border-hairline)] bg-[var(--bg-section-alt)]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          kicker="04. Selected Engineering Works"
          title="Full-stack systems built for real workflows."
          subtitle="Scroll through featured architectures spanning Gemini Vision civic triage, MERN REST APIs, Java Spring Boot security, and AI analytics."
          compact
        />

        {/* Scroll-Stacking Featured Projects */}
        <div ref={stackContainerRef} className="relative mx-auto max-w-5xl pb-8">
          {portfolioData.featuredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              total={portfolioData.featuredProjects.length}
              progress={scrollYProgress}
              onInspect={setSelectedProject}
            />
          ))}
        </div>

        {/* Additional Verified Repositories */}
        <div className="mt-16 pt-14 border-t border-[var(--border-hairline)]">
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-8">
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
              More Engineering Projects
            </h3>
            <a
              href={portfolioData.personal.socials.github.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-deep)] dark:text-[var(--accent)] hover:underline underline-offset-4 whitespace-nowrap"
            >
              View all on GitHub
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {portfolioData.moreProjects.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.1, ease: EASE_EDITORIAL }}
                className="neon-card flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-7 hover:-translate-y-0.5"
              >
                <div>
                  <p className="font-mono text-xs text-[var(--accent-deep)] dark:text-[var(--accent)]">
                    {item.category}
                  </p>
                  <h4 className="mt-2 font-display text-2xl font-semibold text-[var(--text-primary)]">
                    {item.name}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-x-2 text-xs font-mono text-[var(--text-muted)]">
                    {item.stack.map((tech, i) => (
                      <span key={tech} className="inline-flex items-center gap-2">
                        <span>{tech}</span>
                        {i < item.stack.length - 1 && (
                          <span aria-hidden="true" className="text-[var(--accent)]">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>

                  <a
                    href={item.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-primary)] hover:text-[var(--accent-deep)] dark:hover:text-[var(--accent)] whitespace-nowrap"
                  >
                    <Github className="h-3.5 w-3.5" strokeWidth={1.75} />
                    Explore Code
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.65} />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      {/* Full Case Study Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedProject.name} detailed architecture`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
              onClick={(e) => e.stopPropagation()}
              className="relative my-auto w-full max-w-4xl rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 sm:p-9 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="font-mono text-xs text-[var(--accent-deep)] dark:text-[var(--accent)] pr-12">
                {selectedProject.index} · {selectedProject.period} · {selectedProject.subtitle}
              </p>
              <h3 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[var(--text-primary)] pr-10">
                {selectedProject.name}
              </h3>

              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12">
                <div className="md:col-span-5">
                  <ProjectVisual
                    type={selectedProject.visualType}
                    title={selectedProject.name}
                  />
                </div>
                <div className="md:col-span-7 space-y-5">
                  <div>
                    <p className="font-mono text-[11px] text-[var(--text-muted)] mb-1.5">
                      Overview
                    </p>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {selectedProject.summary}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] text-[var(--text-muted)] mb-1.5">
                      Problem Statement
                    </p>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {selectedProject.problem}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] text-[var(--text-muted)] mb-2">
                      Complete Implementation Highlights
                    </p>
                    <ul className="space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {selectedProject.features.map((feat, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 rounded-full bg-[var(--accent)] shrink-0"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-7 pt-5 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-[var(--text-secondary)]">
                  {selectedProject.stack.map((tech, idx) => (
                    <span key={tech} className="inline-flex items-center gap-2.5">
                      <span>{tech}</span>
                      {idx < selectedProject.stack.length - 1 && (
                        <span aria-hidden="true" className="text-[var(--accent)]">
                          /
                        </span>
                      )}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-deep)] dark:bg-[var(--accent)] px-5 py-2.5 text-xs font-medium text-[var(--accent-contrast)] whitespace-nowrap"
                    >
                      Live Demo
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-5 py-2.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] whitespace-nowrap"
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
