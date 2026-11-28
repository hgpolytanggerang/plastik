import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  DEFAULT_THEME_ID,
  resolveInitialTheme,
  THEME_OPTIONS,
  THEME_STORAGE_KEY,
  type ThemeId,
  type ThemeOption,
} from './themeUtils';

interface ThemeContextValue {
  themeId: ThemeId;
  activeTheme: ThemeOption;
  themes: ThemeOption[];
  setThemeId: (next: ThemeId) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function readInitialTheme(): ThemeId {
  if (typeof window === 'undefined') return DEFAULT_THEME_ID;

  let queryTheme: string | null = null;
  let storedTheme: string | null = null;

  try {
    queryTheme = new URLSearchParams(window.location.search).get('theme');
  } catch {
    queryTheme = null;
  }

  try {
    storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    storedTheme = null;
  }

  return resolveInitialTheme({ queryTheme, storedTheme });
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [themeId, setThemeIdState] = useState<ThemeId>(readInitialTheme);

  const setThemeId = useCallback((next: ThemeId) => {
    setThemeIdState(next);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = themeId;
    const themeMeta =
      THEME_OPTIONS.find((item) => item.id === themeId) ?? THEME_OPTIONS[0];
    root.style.colorScheme = themeMeta.mode;
  }, [themeId]);

  const value = useMemo<ThemeContextValue>(() => {
    const activeTheme =
      THEME_OPTIONS.find((item) => item.id === themeId) ?? THEME_OPTIONS[0];
    return {
      themeId,
      activeTheme,
      themes: THEME_OPTIONS,
      setThemeId,
    };
  }, [themeId, setThemeId]);

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}
