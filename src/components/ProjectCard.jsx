import { motion, useTransform } from 'motion/react';
import { ArrowUpRight, ExternalLink, Github, Maximize2 } from 'lucide-react';
import ProjectVisual from './ProjectVisual.jsx';

export default function ProjectCard({
  project,
  index,
  total,
  progress,
  onInspect,
}) {
  const start = index / total;
  const targetScale = 1 - (total - 1 - index) * 0.032;
  const scale = useTransform(progress, [start, 1], [1, targetScale]);

  return (
    <div
      className="project-stack-item mb-6 sm:mb-8 last:mb-0"
      style={{
        '--stack-index': index,
        zIndex: index + 1,
      }}
    >
      <motion.article
        style={{ scale, transformOrigin: 'top center' }}
        className="neon-card group rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-6 lg:p-7"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8 items-stretch">
          {/* Left: Compact Architectural Preview */}
          <div className="lg:col-span-5">
            <ProjectVisual type={project.visualType} title={project.name} />
          </div>

          {/* Right: Scannable Project Summary & Actions */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              {/* Quiet unboxed metadata line */}
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] sm:text-xs font-mono text-[var(--text-muted)]">
                <span className="text-[var(--accent-focal)] font-medium">
                  {project.index}
                </span>
                <span aria-hidden="true">·</span>
                <span>{project.period}</span>
                <span aria-hidden="true">·</span>
                <span>{project.subtitle}</span>
              </div>

              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
                {project.name}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.summary}
              </p>

              {/* Top 2 Concise Engineering Highlights */}
              <ul className="mt-3.5 space-y-1.5 text-xs sm:text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                {project.features.slice(0, 2).map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 rounded-full bg-[var(--accent)] shrink-0"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack + Action Row */}
            <div className="mt-4 pt-4 border-t border-[var(--border-hairline)] space-y-3.5">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] sm:text-xs font-mono text-[var(--text-secondary)]">
                {project.stack.map((tech, idx) => (
                  <span key={tech} className="inline-flex items-center gap-2">
                    <span className="transition-colors hover:text-[var(--text-primary)]">
                      {tech}
                    </span>
                    {idx < project.stack.length - 1 && (
                      <span aria-hidden="true" className="text-[var(--accent)]">
                        /
                      </span>
                    )}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-focal)] px-4 py-2 text-xs font-medium text-[var(--accent-contrast)] transition-transform duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
                  >
                    Live Demo
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </a>
                )}

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--accent)] hover:bg-[var(--bg-soft)] whitespace-nowrap shrink-0"
                >
                  <Github className="h-3.5 w-3.5" strokeWidth={1.75} />
                  GitHub
                </a>

                <button
                  type="button"
                  onClick={() => onInspect(project)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.65} />
                  Full Details
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.65} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}
