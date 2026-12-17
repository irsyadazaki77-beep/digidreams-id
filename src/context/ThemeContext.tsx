import { useLayoutEffect, useState, type ReactNode } from 'react';
import { ThemeContext, type ThemeMode } from './themeStore';

const STORAGE_KEY = 'digidreams-atmosphere-theme';

function applyThemeToDocument(mode: ThemeMode) {
  document.documentElement.setAttribute('data-theme', mode);
  document.documentElement.style.colorScheme = mode === 'night' ? 'dark' : 'light';
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'day';
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === 'night' || saved === 'day' ? saved : 'day';
  });

  useLayoutEffect(() => {
    applyThemeToDocument(theme);
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // ignore storage restrictions
    }
  }, [theme]);

  const toggleTheme = () => {
    setThemeState((prev) => {
      const next = prev === 'day' ? 'night' : 'day';
      applyThemeToDocument(next);
      return next;
    });
  };

  const setTheme = (mode: ThemeMode) => {
    applyThemeToDocument(mode);
    setThemeState(mode);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
