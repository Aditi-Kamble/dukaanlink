import { useEffect, useState } from 'react';
import { ThemeContext } from './ThemeContext';
import { saveToStorage } from '../utils/storage';

const STORAGE_KEY = 'dukaanlink:theme:v1';

// index.html madhla script aadhich data-theme set karto
function getInitialTheme() {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    // Fakt user ne nivdla tarach save. Nahitar system setting follow
    saveToStorage(STORAGE_KEY, next);
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}