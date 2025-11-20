'use client';
import React, { useState, useRef, useEffect } from 'react';
import { useTheme } from './VSCodeThemeProvider';

interface Props {
  setCurrentFile: (file: string) => void;
}

const Terminal = ({ setCurrentFile }: Props) => {
  const { theme, setThemeByName, themes } = useTheme();
  const [lines, setLines] = useState<string[]>([]);
  const [input, setInput] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const terminalPath = 'C:\\projects\\cli-portfolio>';
  const availablePages = ['about', 'skills', 'projects', 'contact'];

  // Header lines
  const headerLines = [
    '┌────────────────────────────────────────────────────────────┐',
    '│     PORTFOLIO DEVELOPER CONSOLE — v3.2.1                   │',
    '└────────────────────────────────────────────────────────────┘',
    'User: Guest',
    'Mode: Interactive Navigation Terminal',
    `Theme: ${theme.name}`,
    '' // extra spacing
  ];

  // Handle commands
  const handleCommand = (cmd: string) => {
    const args = cmd.trim().split(' ');
    const command = args[0].toLowerCase();
    let output: string[] = [];

    switch (command) {
      case 'help':
        output = [
          '%cAvailable commands:',
          'help - Show this help menu',
          `open <page> - Open a page (${availablePages.join(', ')})`,
          'clear - Clear the terminal',
          `theme <name> - Change theme (${themes.map(t => t.name).join(', ')})`
        ];
        break;

      case 'open':
        if (args[1] && availablePages.includes(args[1].toLowerCase())) {
          setCurrentFile(args[1].toLowerCase());
          output = [`Opened page: ${args[1]}`];
        } else {
          output = [`Invalid page. Available: ${availablePages.join(', ')}`];
        }
        break;

      case 'clear':
        setLines([]);
        return;

      case 'theme':
        if (args[1]) {
          const selectedTheme = args[1];
          const found = themes.find(t => t.name.toLowerCase() === selectedTheme.toLowerCase());
          if (found) {
            setThemeByName(selectedTheme);
            output = [`Theme changed to ${selectedTheme}`];
          } else {
            output = [`Invalid theme. Available themes: ${themes.map(t => t.name).join(', ')}`];
          }
        } else {
          output = [`Available themes: ${themes.map(t => t.name).join(', ')}`];
        }
        break;

      default:
        if (cmd.trim() !== '') {
          output = [`Command not found: ${cmd}`];
        }
    }

    setLines(prev => [...prev, `${terminalPath} ${cmd}`, ...output]);
  };

  const onEnter = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(input);
      setInput('');
    }
  };

  // Focus input and scroll to bottom when lines change
  useEffect(() => {
    inputRef.current?.focus();
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [lines]);

  return (
    <div
      ref={scrollRef}
      style={{
        padding: '10px',
        background: theme.terminalBg,
        color: theme.terminalFg,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: 'monospace',
        overflowY: 'auto',
      }}
    >
      {/* Header */}
      {headerLines.map((line, i) => (
        <div key={`header-${i}`} style={{ color: theme.accent }}>
          {line}
        </div>
      ))}

      {/* Previous commands + outputs */}
      {lines.map((line, i) => {
        // Simple color coding
        const isError = line.toLowerCase().startsWith('command not found');
        const isInfo = line.toLowerCase().startsWith('opened page') || line.toLowerCase().startsWith('theme changed');
        return (
          <div
            key={`line-${i}`}
            style={{
              color: isError ? 'red' : isInfo ? 'lightgreen' : theme.terminalFg,
            }}
          >
            {line}
          </div>
        );
      })}

      {/* Input prompt */}
      <div style={{ display: 'flex' }}>
        <span style={{ color: theme.accent }}>{terminalPath} </span>
        <input
          ref={inputRef}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={onEnter}
          style={{
            background: 'transparent',
            border: 'none',
            outline: 'none',
            color: theme.terminalFg,
            width: '100%',
            fontWeight: 'bold',
            caretColor: theme.terminalFg, // thick blinking cursor
          }}
          autoFocus
        />
      </div>
    </div>
  );
};

export default Terminal;
