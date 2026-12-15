import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData.js';

export default function Footer() {
  const { personal, navLinks } = portfolioData;
  const currentYear = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          {/* Brand & Tagline */}
          <div className="md:col-span-5 space-y-3">
            <a
              href="#home"
              className="font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)]"
            >
              {personal.fullName}
              <span className="text-[var(--accent)]">.</span>
            </a>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)] max-w-sm">
              Full-Stack Developer crafting resilient MERN applications, Java Spring Boot services, and AI-integrated web software.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-4">
            <p className="font-mono text-xs text-[var(--text-muted)] mb-4">
              Navigation
            </p>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-6 text-sm text-[var(--text-secondary)]">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="transition-colors hover:text-[var(--text-primary)]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials & Back to Top */}
          <div className="md:col-span-3 flex flex-col md:items-end justify-between gap-6">
            <div className="flex items-center gap-3">
              <a
                href={personal.socials.github.url}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-hairline)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
              >
                <Github className="h-4 w-4" strokeWidth={1.65} />
              </a>
              <a
                href={personal.socials.linkedin.url}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-hairline)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
              >
                <Linkedin className="h-4 w-4" strokeWidth={1.65} />
              </a>
              <a
                href={`mailto:${personal.email}`}
                aria-label="Send email"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-hairline)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
              >
                <Mail className="h-4 w-4" strokeWidth={1.65} />
              </a>
            </div>

            <button
              type="button"
              onClick={handleBackToTop}
              className="inline-flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] cursor-pointer self-start md:self-end"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.75} />
            </button>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[var(--border-hairline)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
          <p>
            &copy; {currentYear} {personal.fullName}. All rights reserved.
          </p>
          <p>{personal.location}</p>
        </div>
      </div>
    </footer>
  );
}
