// VSCodeThemeProvider.tsx
'use client';
import React, { createContext, useContext, useState } from 'react';

interface Theme {
  name: string;
  background: string;
  foreground: string;
  accent: string;
  terminalBg: string;
  terminalFg: string;
}

const themes: Theme[] = [
  { name: 'Dark', background: '#1e1e1e', foreground: '#d4d4d4', accent: '#0af', terminalBg: '#1e1e1e', terminalFg: '#d4d4d4' },
  { name: 'Light', background: '#ffffff', foreground: '#000000', accent: '#007acc', terminalBg: '#f5f5f5', terminalFg: '#000000' },
  { name: 'SolarizedDark', background: '#002b36', foreground: '#839496', accent: '#268bd2', terminalBg: '#002b36', terminalFg: '#839496' },
  { name: 'SolarizedLight', background: '#fdf6e3', foreground: '#657b83', accent: '#268bd2', terminalBg: '#fdf6e3', terminalFg: '#657b83' },
  { name: 'Monokai', background: '#272822', foreground: '#f8f8f2', accent: '#f92672', terminalBg: '#272822', terminalFg: '#f8f8f2' },
  { name: 'Dracula', background: '#282a36', foreground: '#f8f8f2', accent: '#6272a4', terminalBg: '#282a36', terminalFg: '#f8f8f2' },
  { name: 'NightOwl', background: '#011627', foreground: '#d6deeb', accent: '#82aaff', terminalBg: '#011627', terminalFg: '#d6deeb' },
  { name: 'Cobalt2', background: '#002240', foreground: '#ffffff', accent: '#ffb86c', terminalBg: '#002240', terminalFg: '#ffffff' },
  { name: 'Palenight', background: '#292d3e', foreground: '#a6accd', accent: '#ffcb6b', terminalBg: '#292d3e', terminalFg: '#a6accd' },
  { name: 'Gruvbox', background: '#282828', foreground: '#ebdbb2', accent: '#fe8019', terminalBg: '#282828', terminalFg: '#ebdbb2' },
];

interface ThemeContextType {
  theme: Theme;
  setThemeByName: (name: string) => void;
  themes: Theme[];
}

const ThemeContext = createContext<ThemeContextType>({
  theme: themes[0],
  setThemeByName: () => {},
  themes
});

export const VSCodeThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState(themes[0]);

  const setThemeByName = (name: string) => {
    const selected = themes.find(t => t.name.toLowerCase() === name.toLowerCase());
    if (selected) setTheme(selected);
  };

  return (
    <ThemeContext.Provider value={{ theme, setThemeByName, themes }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
