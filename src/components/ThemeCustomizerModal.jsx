import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  Layers,
  Moon,
  Palette,
  RotateCcw,
  Shuffle,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import { ACCENT_PRESETS, BASE_MODES, DEFAULT_ACCENT_ID } from '../data/themePresets.js';
import { EASE_EDITORIAL } from '../data/motionPresets.js';

export default function ThemeCustomizerModal({
  isOpen,
  onClose,
  theme,
  onSelectTheme,
  accent,
  onSelectAccent,
  onReset,
}) {
  const [hoveredAccentId, setHoveredAccentId] = useState(null);
  const [pulseKey, setPulseKey] = useState(0);

  const isDark = theme === 'dark';
  const activeMode = BASE_MODES.find((m) => m.id === theme) || BASE_MODES[0];
  const activeAccent =
    ACCENT_PRESETS.find((item) => item.id === accent) || ACCENT_PRESETS[0];
  const previewAccent =
    ACCENT_PRESETS.find((item) => item.id === hoveredAccentId) || activeAccent;

  const previewSwatch = isDark
    ? previewAccent.swatchDark
    : previewAccent.swatchLight;

  useEffect(() => {
    if (!isOpen) {
      setHoveredAccentId(null);
      return undefined;
    }
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const handleAccentSelect = (presetId) => {
    onSelectAccent(presetId);
    setPulseKey((k) => k + 1);
  };

  const handleModeSelect = (modeId) => {
    onSelectTheme(modeId);
    setPulseKey((k) => k + 1);
  };

  const handleShuffleAccent = () => {
    const others = ACCENT_PRESETS.filter((item) => item.id !== accent);
    const next = others[Math.floor(Math.random() * others.length)];
    if (next) {
      handleAccentSelect(next.id);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Theme and accent customizer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/55 backdrop-blur-md p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
            onClick={(e) => e.stopPropagation()}
            className="relative my-auto w-full max-w-2xl overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 sm:p-7 shadow-2xl max-h-[90vh] overflow-y-auto"
            style={{
              boxShadow: isDark
                ? '0 32px 80px -20px rgba(0, 0, 0, 0.75), 0 0 40px -12px rgba(var(--accent-rgb), 0.25)'
                : '0 32px 80px -22px rgba(var(--accent-deep-rgb), 0.26), 0 0 0 1px rgba(var(--accent-rgb), 0.16)',
            }}
          >
            {/* Dynamic Ambient Header Bloom & Selection Ripple */}
            <motion.div
              key={pulseKey}
              aria-hidden="true"
              initial={{ opacity: 0.5, scale: 0.88 }}
              animate={{ opacity: isDark ? 0.2 : 0.26, scale: 1.05 }}
              transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
              className="pointer-events-none absolute -top-24 -left-16 h-56 w-80 rounded-full blur-3xl"
              style={{ backgroundColor: previewSwatch }}
            />

            {/* Header */}
            <div className="relative z-10 flex items-start justify-between gap-4 pb-5 border-b border-[var(--border-hairline)]">
              <div className="flex items-center gap-3.5">
                <motion.div
                  key={`badge-${accent}-${theme}`}
                  initial={{ rotate: -18, scale: 0.88 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                  className="flex h-11 w-11 items-center justify-center rounded-2xl border bg-[var(--bg-soft)] text-[var(--accent-focal)] shrink-0"
                  style={{
                    borderColor: `${previewSwatch}80`,
                    boxShadow: isDark
                      ? `0 0 24px ${previewSwatch}45`
                      : `0 8px 22px -6px ${previewSwatch}55`,
                  }}
                >
                  <Palette className="h-5 w-5" strokeWidth={1.75} />
                </motion.div>
                <div>
                  <h2 className="font-display text-2xl sm:text-[1.75rem] font-semibold leading-tight text-[var(--text-primary)]">
                    Theme &amp; Accent Customizer
                  </h2>
                  <p className="mt-0.5 font-mono text-xs text-[var(--text-muted)]">
                    Choose Base Mode &amp; Interactive Highlighter Accent
                  </p>
                </div>
              </div>

              <motion.button
                type="button"
                whileHover={{ rotate: 90, scale: 1.05 }}
                whileTap={{ scale: 0.94 }}
                transition={{ duration: 0.2 }}
                onClick={onClose}
                aria-label="Close theme customizer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] cursor-pointer shrink-0"
              >
                <X className="h-4 w-4" />
              </motion.button>
            </div>

            {/* Interactive Live Theme & Accent Preview Strip */}
            <motion.div
              layout
              className="relative z-10 mt-5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 transition-colors duration-300"
              style={{
                borderColor: `${previewSwatch}55`,
                backgroundImage: `radial-gradient(360px 140px at 95% 20%, ${previewSwatch}${
                  isDark ? '22' : '28'
                }, transparent 70%)`,
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] tracking-wider text-[var(--text-muted)]">
                    {hoveredAccentId && hoveredAccentId !== accent
                      ? 'LIVE HOVER PREVIEW'
                      : 'ACTIVE PALETTE PREVIEW'}
                  </p>
                  <p className="mt-0.5 font-display text-xl font-semibold text-[var(--text-primary)]">
                    {activeMode.name}{' '}
                    <span style={{ color: previewSwatch }}>· {previewAccent.name}</span>
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className="inline-flex items-center rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-200"
                    style={{
                      backgroundColor: previewSwatch,
                      color:
                        isDark && previewAccent.id !== 'red' ? '#15131A' : '#FFFFFF',
                      boxShadow: `0 8px 18px -6px ${previewSwatch}75`,
                    }}
                  >
                    Primary CTA
                  </span>
                  <span
                    className="inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] bg-[var(--bg-surface)] transition-colors duration-200"
                    style={{ borderColor: `${previewSwatch}75` }}
                  >
                    Outline
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Section 1: Base Theme Mode */}
            <div className="relative z-10 mt-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                <p className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-[var(--text-secondary)]">
                  <Layers className="h-3.5 w-3.5 text-[var(--accent-focal)]" strokeWidth={1.75} />
                  <span>1. BASE THEME MODE</span>
                </p>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {activeMode.canvasLabel}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {BASE_MODES.map((mode) => {
                  const selected = theme === mode.id;
                  const ModeIcon = mode.id === 'dark' ? Moon : Sun;
                  return (
                    <motion.button
                      key={mode.id}
                      type="button"
                      whileHover={{ y: -2, scale: 1.01 }}
                      whileTap={{ scale: 0.985 }}
                      transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                      onClick={() => handleModeSelect(mode.id)}
                      aria-pressed={selected}
                      style={
                        selected
                          ? {
                              boxShadow: isDark
                                ? '0 0 26px -4px rgba(var(--accent-rgb), 0.36)'
                                : '0 14px 28px -12px rgba(var(--accent-rgb), 0.42)',
                            }
                          : undefined
                      }
                      className={`customizer-sheen relative group flex items-center gap-3.5 rounded-2xl border p-4 text-left transition-colors duration-200 cursor-pointer ${
                        selected
                          ? 'border-[var(--accent-focal)] bg-[var(--bg-soft)]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--accent)]/60'
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="active-base-mode-ring"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-2xl border-2 border-[var(--accent-focal)]"
                        />
                      )}

                      <motion.div
                        animate={
                          selected
                            ? { rotate: mode.id === 'light' ? 18 : -10, scale: 1.04 }
                            : { rotate: 0, scale: 1 }
                        }
                        transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                        className={`flex h-11 w-11 items-center justify-center rounded-xl border shrink-0 transition-colors ${
                          mode.id === 'dark'
                            ? 'border-[var(--border-strong)] bg-[#15131A] text-[#FDE047]'
                            : 'border-[#F59E0B]/40 bg-[#FEF3C7] text-[#B45309]'
                        }`}
                      >
                        <ModeIcon className="h-5 w-5" strokeWidth={1.85} />
                      </motion.div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm sm:text-[15px] font-semibold text-[var(--text-primary)]">
                            {mode.name}
                          </span>
                          <AnimatePresence>
                            {selected && (
                              <motion.span
                                initial={{ scale: 0, rotate: -45 }}
                                animate={{ scale: 1, rotate: 0 }}
                                exit={{ scale: 0 }}
                                transition={{ type: 'spring', stiffness: 450, damping: 24 }}
                              >
                                <Check
                                  className="h-4 w-4 text-[var(--accent-focal)] shrink-0"
                                  strokeWidth={2.5}
                                />
                              </motion.span>
                            )}
                          </AnimatePresence>
                        </div>
                        <p className="mt-0.5 text-xs text-[var(--text-secondary)] truncate">
                          {mode.description}
                        </p>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Section 2: Highlighter Accent */}
            <div className="relative z-10 mt-7">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                <p className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-[var(--text-secondary)]">
                  <Sparkles className="h-3.5 w-3.5 text-[var(--accent-focal)]" strokeWidth={1.75} />
                  <span>2. HIGHLIGHTER ACCENT</span>
                </p>
                <span
                  className="inline-flex items-center gap-2 font-mono text-xs font-medium transition-colors duration-200"
                  style={{ color: previewSwatch }}
                >
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-2.5 rounded-full transition-colors duration-200"
                    style={{
                      backgroundColor: previewSwatch,
                      boxShadow: `0 0 10px ${previewSwatch}`,
                    }}
                  />
                  {previewAccent.name}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
                {ACCENT_PRESETS.map((preset, idx) => {
                  const selected = accent === preset.id;
                  const isHovered = hoveredAccentId === preset.id;
                  const swatchColor = isDark ? preset.swatchDark : preset.swatchLight;
                  return (
                    <motion.button
                      key={preset.id}
                      type="button"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.32,
                        delay: idx * 0.03,
                        ease: EASE_EDITORIAL,
                      }}
                      whileHover={{ y: -3, scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      onMouseEnter={() => setHoveredAccentId(preset.id)}
                      onMouseLeave={() => setHoveredAccentId(null)}
                      onFocus={() => setHoveredAccentId(preset.id)}
                      onBlur={() => setHoveredAccentId(null)}
                      onClick={() => handleAccentSelect(preset.id)}
                      aria-pressed={selected}
                      style={{
                        borderColor: selected
                          ? swatchColor
                          : isHovered
                            ? `${swatchColor}90`
                            : undefined,
                        boxShadow: selected
                          ? isDark
                            ? `0 0 24px -6px ${swatchColor}85`
                            : `0 14px 26px -10px ${swatchColor}65`
                          : isHovered && !isDark
                            ? `0 10px 22px -10px ${swatchColor}45`
                            : undefined,
                      }}
                      className={`customizer-sheen relative group flex flex-col justify-between rounded-2xl border p-3.5 text-left transition-colors duration-200 cursor-pointer ${
                        selected
                          ? 'bg-[var(--bg-soft)]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]'
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="active-accent-card-ring"
                          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-2xl border-2"
                          style={{ borderColor: swatchColor }}
                        />
                      )}

                      <div className="flex items-center justify-between gap-2">
                        <div className="relative flex items-center justify-center">
                          {/* Expanding aura ring on hover/active */}
                          {(selected || isHovered) && (
                            <motion.span
                              initial={{ scale: 0.8, opacity: 0.6 }}
                              animate={{ scale: 1.45, opacity: 0 }}
                              transition={{ duration: 0.75, ease: 'easeOut' }}
                              aria-hidden="true"
                              className="pointer-events-none absolute h-7 w-7 rounded-full"
                              style={{ backgroundColor: swatchColor }}
                            />
                          )}
                          <span
                            className="relative flex h-7 w-7 items-center justify-center rounded-full shrink-0 transition-transform duration-200 group-hover:scale-110"
                            style={{
                              backgroundColor: swatchColor,
                              boxShadow: isDark
                                ? `0 0 14px ${swatchColor}80`
                                : `0 4px 12px ${swatchColor}70`,
                            }}
                          >
                            <AnimatePresence>
                              {selected && (
                                <motion.span
                                  initial={{ scale: 0, rotate: -45 }}
                                  animate={{ scale: 1, rotate: 0 }}
                                  exit={{ scale: 0 }}
                                  transition={{ type: 'spring', stiffness: 480, damping: 24 }}
                                >
                                  <Check
                                    className="h-3.5 w-3.5"
                                    style={{
                                      color:
                                        isDark && preset.id !== 'red' ? '#15131A' : '#FFFFFF',
                                    }}
                                    strokeWidth={2.8}
                                  />
                                </motion.span>
                              )}
                            </AnimatePresence>
                          </span>
                        </div>

                        <span className="font-mono text-[11px] text-[var(--text-muted)] truncate">
                          {preset.shortLabel}
                        </span>
                      </div>

                      <div className="mt-3">
                        <p
                          className="text-sm font-semibold leading-tight transition-colors duration-200"
                          style={{
                            color: selected || isHovered ? swatchColor : 'var(--text-primary)',
                          }}
                        >
                          {preset.name}
                        </p>
                        <p className="mt-1 text-[11px] leading-snug text-[var(--text-secondary)] truncate">
                          {preset.description}
                        </p>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Footer Controls: Interactive Shuffle + Reset */}
            <div className="relative z-10 mt-6 pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-[var(--text-muted)]">
                Hover to preview · Click to apply across all sections
              </p>

              <div className="flex items-center gap-2.5">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={handleShuffleAccent}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--bg-soft)] cursor-pointer whitespace-nowrap"
                >
                  <Shuffle className="h-3.5 w-3.5 text-[var(--accent-focal)]" strokeWidth={1.75} />
                  Surprise Me
                </motion.button>

                {accent !== DEFAULT_ACCENT_ID && (
                  <motion.button
                    type="button"
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => {
                      onReset();
                      setPulseKey((k) => k + 1);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-focal)] px-3.5 py-1.5 text-xs font-medium text-[var(--accent-contrast)] transition-opacity hover:opacity-90 cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
                    Reset Rose
                  </motion.button>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
