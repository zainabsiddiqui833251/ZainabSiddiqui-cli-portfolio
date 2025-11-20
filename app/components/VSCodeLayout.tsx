// VSCodeLayout.tsx
'use client';
import React, { useState } from 'react';
import Sidebar from './FileExplorer';
import CodeWindow from './CodeWindow';
import Terminal from './Terminal';
import { useTheme } from './VSCodeThemeProvider';

const VSCodeLayout = () => {
  const { theme } = useTheme();
  const [currentFile, setCurrentFile] = useState('about');
  const [explorerVisible, setExplorerVisible] = useState(true);

  // Function to toggle explorer on small screens
  const toggleExplorer = () => setExplorerVisible(prev => !prev);

  return (
    <div
      style={{
        display: 'flex',
        height: '100vh',
        width: '100%',
        background: theme.terminalBg,
      }}
    >
      {/* Sidebar / Explorer */}
      {explorerVisible && (
        <div
          style={{
            width: '18%', // ~18% of screen width
            minWidth: 150,
            borderRight: `1px solid ${theme.accent}`,
            overflowY: 'auto',
            transition: 'all 0.3s',
          }}
        >
          <Sidebar setCurrentFile={setCurrentFile} />
        </div>
      )}

      {/* Main Editor + Terminal */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {/* Optional toggle button for small screens */}
        <button
          onClick={toggleExplorer}
          style={{
            display: 'none',
            position: 'absolute',
            top: 10,
            left: 10,
            zIndex: 10,
          }}
          className="toggle-explorer-btn"
        >
          {explorerVisible ? 'Hide Explorer' : 'Show Explorer'}
        </button>

        {/* Editor (60% height) */}
        <div style={{ height: '60%' }}>
          <CodeWindow currentFile={currentFile} />
        </div>

        {/* Terminal (40% height) */}
        <div style={{ height: '40%' }}>
          <Terminal setCurrentFile={setCurrentFile} />
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .toggle-explorer-btn {
            display: block;
            background: ${theme.terminalBg};
            color: ${theme.terminalFg};
            border: 1px solid ${theme.accent};
            padding: 5px 10px;
            cursor: pointer;
            border-radius: 5px;
          }
        }
      `}</style>
    </div>
  );
};

export default VSCodeLayout;
