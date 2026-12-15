import { useEffect, useRef, useState } from 'react';
import { ACCENT_PRESETS, DEFAULT_ACCENT_ID } from '../data/themePresets.js';

const THEME_STORAGE_KEY = 'sesha-portfolio-theme';
const ACCENT_STORAGE_KEY = 'sesha-portfolio-accent';
const VALID_ACCENT_IDS = new Set(ACCENT_PRESETS.map((item) => item.id));

export function useTheme() {
  const transitionTimerRef = useRef(null);

  const [theme, setThemeState] = useState(() => {
    if (typeof window === 'undefined') return 'light';
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  const [accent, setAccentState] = useState(() => {
    if (typeof window === 'undefined') return DEFAULT_ACCENT_ID;
    try {
      const saved = window.localStorage.getItem(ACCENT_STORAGE_KEY);
      if (saved && VALID_ACCENT_IDS.has(saved)) return saved;
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_ACCENT_ID;
  });

  const triggerSmoothTransition = () => {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    root.classList.add('theme-transitioning');
    if (transitionTimerRef.current) {
      window.clearTimeout(transitionTimerRef.current);
    }
    transitionTimerRef.current = window.setTimeout(() => {
      root.classList.remove('theme-transitioning');
    }, 420);
  };

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current) {
        window.clearTimeout(transitionTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors in private contexts
    }
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-accent', accent);
    try {
      window.localStorage.setItem(ACCENT_STORAGE_KEY, accent);
    } catch {
      // Ignore storage errors
    }
  }, [accent]);

  const setTheme = (nextTheme) => {
    if (nextTheme === 'light' || nextTheme === 'dark') {
      triggerSmoothTransition();
      setThemeState(nextTheme);
    }
  };

  const setAccent = (nextAccent) => {
    if (VALID_ACCENT_IDS.has(nextAccent)) {
      triggerSmoothTransition();
      setAccentState(nextAccent);
    }
  };

  const toggleTheme = () => {
    triggerSmoothTransition();
    setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const resetCustomization = () => {
    triggerSmoothTransition();
    setAccentState(DEFAULT_ACCENT_ID);
  };

  return {
    theme,
    setTheme,
    toggleTheme,
    accent,
    setAccent,
    resetCustomization,
  };
}
