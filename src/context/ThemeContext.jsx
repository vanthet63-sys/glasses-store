import { createContext, useContext, useState, useEffect } from 'react';

export const themes = [
  { id: 'amber',   label: 'Gold',    color: '#f59e0b' },
  { id: 'blue',    label: 'Ocean',   color: '#3b82f6' },
  { id: 'emerald', label: 'Forest',  color: '#10b981' },
  { id: 'rose',    label: 'Bloom',   color: '#f43f5e' },
  { id: 'violet',  label: 'Luxury',  color: '#8b5cf6' },
];

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'amber');

  useEffect(() => {
    const html = document.documentElement;
    themes.forEach(t => html.classList.remove(`theme-${t.id}`));
    if (theme !== 'amber') html.classList.add(`theme-${theme}`);
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
