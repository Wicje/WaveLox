import { useEffect, useState } from 'react';

export const useColorTheme = () => {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    // Detect system preference or localStorage
    const saved = localStorage.getItem('theme');
    if (saved) setTheme(saved);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  return { theme, toggleTheme };
};
