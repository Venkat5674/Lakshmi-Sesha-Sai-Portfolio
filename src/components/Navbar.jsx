import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Menu, Palette, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle.jsx';
import { portfolioData } from '../data/portfolioData.js';
import { EASE_EDITORIAL } from '../data/motionPresets.js';

const DESKTOP_PRIMARY_IDS = ['about', 'skills', 'projects', 'achievements', 'contact'];
const SCROLL_STOP_DELAY_MS = 520;
const MORPH_EASE = [0.22, 1, 0.36, 1];

export default function Navbar({ theme, onToggleTheme, onOpenCustomizer }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1280
  );

  const scrollStopTimerRef = useRef(null);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    const checkViewport = () => {
      setViewportWidth(window.innerWidth);
    };
    checkViewport();
    window.addEventListener('resize', checkViewport, { passive: true });
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 24);

      const delta = Math.abs(currentY - lastScrollYRef.current);
      lastScrollYRef.current = currentY;

      if (currentY > 56 && delta >= 3) {
        setIsScrolling(true);
        if (scrollStopTimerRef.current) {
          window.clearTimeout(scrollStopTimerRef.current);
        }
        scrollStopTimerRef.current = window.setTimeout(() => {
          setIsScrolling(false);
        }, SCROLL_STOP_DELAY_MS);
      } else if (currentY <= 56) {
        if (scrollStopTimerRef.current) {
          window.clearTimeout(scrollStopTimerRef.current);
        }
        setIsScrolling(false);
      }
    };

    lastScrollYRef.current = window.scrollY;
    setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollStopTimerRef.current) {
        window.clearTimeout(scrollStopTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const sectionIds = portfolioData.navLinks.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.3, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleNavigate = (event, id) => {
    event.preventDefault();
    setMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(id);
    }
  };

  const desktopLinks = portfolioData.navLinks.filter((item) =>
    DESKTOP_PRIMARY_IDS.includes(item.id)
  );

  const activeLinkObj =
    portfolioData.navLinks.find((l) => l.id === activeSection) ||
    portfolioData.navLinks[0];

  const isMobileViewport = viewportWidth < 640;
  const isCompact = isScrolling && !menuOpen && !isHovered;
  const edgeGap = isMobileViewport ? 12 : 20;
  const expandedWidth = Math.max(
    280,
    Math.min(viewportWidth - edgeGap * 2, 960)
  );
  const compactWidth = isMobileViewport ? 168 : 204;
  const expandedHeight = isMobileViewport ? 54 : 58;
  const compactHeight = 46;

  // Exact pixel positions: centered when expanded, flush top-right corner when shrunk
  const expandedX = Math.max(edgeGap, Math.round((viewportWidth - expandedWidth) / 2));
  const compactX = Math.max(edgeGap, Math.round(viewportWidth - compactWidth - edgeGap));

  return (
    <>
      <header className="fixed top-3 sm:top-4 left-0 right-0 z-50 pointer-events-none">
        <motion.div
          initial={false}
          animate={{
            x: isCompact ? compactX : expandedX,
            width: isCompact ? compactWidth : expandedWidth,
            height: isCompact ? compactHeight : expandedHeight,
          }}
          transition={{
            duration: 0.46,
            ease: MORPH_EASE,
          }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocus={() => setIsHovered(true)}
          onBlur={() => setIsHovered(false)}
          style={{
            boxShadow: isCompact
              ? '0 10px 28px -8px rgba(var(--accent-deep-rgb), 0.34), 0 0 22px -4px rgba(var(--accent-rgb), 0.46)'
              : scrolled
                ? '0 14px 36px -12px rgba(var(--accent-deep-rgb), 0.26), 0 0 20px -8px rgba(var(--accent-rgb), 0.28)'
                : '0 8px 26px -12px rgba(var(--accent-deep-rgb), 0.16), 0 0 0 1px rgba(var(--accent-rgb), 0.12)',
          }}
          className={`pointer-events-auto relative overflow-hidden rounded-full border backdrop-blur-xl transition-colors duration-300 ${
            isCompact
              ? 'border-[var(--accent)]/65 bg-[var(--bg-nav)]'
              : 'border-[var(--border-strong)] bg-[var(--bg-nav)]'
          }`}
        >
            {/* Subtle top glass specular highlight */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-6 top-0 h-px rounded-full"
              style={{
                background:
                  'linear-gradient(90deg, transparent, rgba(var(--accent-rgb), 0.7), transparent)',
              }}
            />

            {/* Layer 1: Expanded Full Capsule Bar (Absolute layer prevents text squishing while morphing) */}
            <motion.div
              initial={false}
              animate={{
                opacity: isCompact ? 0 : 1,
                x: isCompact ? 18 : 0,
                scale: isCompact ? 0.97 : 1,
              }}
              transition={{
                duration: isCompact ? 0.16 : 0.26,
                delay: isCompact ? 0 : 0.14,
                ease: MORPH_EASE,
              }}
              aria-hidden={isCompact}
              className={`absolute inset-0 flex items-center justify-between gap-3 sm:gap-6 pl-4 sm:pl-6 pr-2 sm:pr-2.5 ${
                isCompact ? 'pointer-events-none' : 'pointer-events-auto'
              }`}
            >
              {/* Zone 1: Single-line Brand Wordmark */}
              <a
                href="#home"
                tabIndex={isCompact ? -1 : 0}
                onClick={(e) => handleNavigate(e, 'home')}
                className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[var(--text-primary)] whitespace-nowrap shrink-0 transition-opacity hover:opacity-80"
              >
                {portfolioData.personal.shortName}
                <span className="text-[var(--accent-focal)]">.</span>
              </a>

              {/* Zone 2: Clean Desktop Navigation Links */}
              <nav
                aria-label="Primary navigation"
                className="hidden lg:flex items-center gap-1"
              >
                {desktopLinks.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <a
                      key={link.id}
                      href={`#${link.id}`}
                      tabIndex={isCompact ? -1 : 0}
                      onClick={(e) => handleNavigate(e, link.id)}
                      className={`relative rounded-full px-3.5 py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                        isActive
                          ? 'text-[var(--accent-contrast)]'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="capsule-active-pill"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          className="absolute inset-0 rounded-full bg-[var(--accent-focal)]"
                        />
                      )}
                      <span className="relative z-10">{link.label}</span>
                    </a>
                  );
                })}
              </nav>

              {/* Zone 3: Theme Customizer + Quick Toggle + Hamburger Trigger */}
              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <button
                  type="button"
                  tabIndex={isCompact ? -1 : 0}
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenCustomizer?.();
                  }}
                  aria-label="Open theme and accent customizer"
                  title="Customize theme & accent"
                  className="relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--accent-focal)] transition-all duration-200 hover:border-[var(--accent)] hover:bg-[var(--bg-soft)] cursor-pointer shrink-0"
                >
                  <Palette className="h-[17px] w-[17px]" strokeWidth={1.75} />
                </button>

                <ThemeToggle theme={theme} onToggle={onToggleTheme} />

                <button
                  type="button"
                  tabIndex={isCompact ? -1 : 0}
                  onClick={() => setMenuOpen((prev) => !prev)}
                  aria-expanded={menuOpen}
                  aria-controls="editorial-nav-overlay"
                  aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                  className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--accent)] cursor-pointer shrink-0"
                >
                  {menuOpen ? (
                    <X className="h-[17px] w-[17px]" strokeWidth={1.75} />
                  ) : (
                    <Menu className="h-[17px] w-[17px]" strokeWidth={1.75} />
                  )}
                </button>
              </div>
            </motion.div>

            {/* Layer 2: Compact Right-Docked Dynamic Capsule while Scrolling */}
            <motion.div
              initial={false}
              animate={{
                opacity: isCompact ? 1 : 0,
                x: isCompact ? 0 : -12,
                scale: isCompact ? 1 : 0.94,
              }}
              transition={{
                duration: isCompact ? 0.24 : 0.14,
                delay: isCompact ? 0.16 : 0,
                ease: MORPH_EASE,
              }}
              aria-hidden={!isCompact}
              className={`absolute inset-0 flex items-center justify-between gap-2 pl-3.5 pr-1.5 ${
                isCompact ? 'pointer-events-auto' : 'pointer-events-none'
              }`}
            >
              <button
                type="button"
                tabIndex={isCompact ? 0 : -1}
                onClick={() => setIsScrolling(false)}
                aria-label="Expand navigation bar"
                className="flex min-w-0 items-center gap-2 text-left cursor-pointer whitespace-nowrap"
              >
                <span className="font-display text-lg font-semibold tracking-tight text-[var(--text-primary)] shrink-0">
                  {portfolioData.personal.monogram}
                  <span className="text-[var(--accent-focal)]">.</span>
                </span>
                <span
                  aria-hidden="true"
                  className="h-3.5 w-px bg-[var(--border-strong)] shrink-0"
                />
                <span className="font-mono text-[11px] font-medium text-[var(--accent-focal)] truncate">
                  {activeLinkObj.label}
                </span>
              </button>

              <button
                type="button"
                tabIndex={isCompact ? 0 : -1}
                onClick={() => {
                  setIsScrolling(false);
                  setMenuOpen(true);
                }}
                aria-label="Open navigation menu"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] cursor-pointer shrink-0"
              >
                <Menu className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </motion.div>
        </motion.div>
      </header>

      {/* Full-Screen Animated Editorial Navigation Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="editorial-nav-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[var(--bg-canvas)] pt-24 pb-10 px-6 sm:px-10 lg:px-16 overflow-y-auto"
          >
            <div className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
              <nav
                aria-label="Full navigation menu"
                className="lg:col-span-7 flex flex-col divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]"
              >
                {portfolioData.navLinks.map((link, idx) => {
                  const isActive = activeSection === link.id;
                  return (
                    <motion.a
                      key={link.id}
                      href={`#${link.id}`}
                      onClick={(e) => handleNavigate(e, link.id)}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -12 }}
                      transition={{
                        duration: 0.4,
                        delay: 0.04 * idx,
                        ease: EASE_EDITORIAL,
                      }}
                      className="group flex items-baseline justify-between py-4 sm:py-5 transition-colors"
                    >
                      <div className="flex items-baseline gap-5">
                        <span className="font-mono text-xs text-[var(--text-muted)]">
                          0{idx + 1}
                        </span>
                        <span
                          className={`font-display text-3xl sm:text-5xl font-medium tracking-tight transition-colors duration-200 ${
                            isActive
                              ? 'text-[var(--accent-focal)] italic'
                              : 'text-[var(--text-primary)] group-hover:text-[var(--accent-focal)]'
                          }`}
                        >
                          {link.label}
                        </span>
                      </div>
                      <ArrowUpRight
                        className="h-5 w-5 text-[var(--text-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-focal)]"
                        strokeWidth={1.5}
                      />
                    </motion.a>
                  );
                })}
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.45, delay: 0.16, ease: EASE_EDITORIAL }}
                className="lg:col-span-5 lg:pl-10 space-y-8"
              >
                <div>
                  <p className="font-mono text-xs text-[var(--text-muted)] mb-2">
                    Direct Contact
                  </p>
                  <a
                    href={`mailto:${portfolioData.personal.email}`}
                    className="text-base sm:text-lg font-medium text-[var(--text-primary)] hover:text-[var(--accent-focal)] transition-colors break-all"
                  >
                    {portfolioData.personal.email}
                  </a>
                  <p className="mt-2 text-sm text-[var(--text-secondary)]">
                    {portfolioData.personal.location}
                  </p>
                </div>

                <div>
                  <p className="font-mono text-xs text-[var(--text-muted)] mb-3">
                    Profiles &amp; Resume
                  </p>
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium">
                    <a
                      href={portfolioData.personal.socials.github.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-[var(--text-primary)] hover:text-[var(--accent-focal)] transition-colors"
                    >
                      GitHub
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={portfolioData.personal.socials.linkedin.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-[var(--text-primary)] hover:text-[var(--accent-focal)] transition-colors"
                    >
                      LinkedIn
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={portfolioData.personal.socials.leetcode.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-[var(--text-primary)] hover:text-[var(--accent-focal)] transition-colors"
                    >
                      LeetCode
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={portfolioData.personal.resumeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-[var(--accent-focal)] underline underline-offset-4"
                    >
                      Resume PDF
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
