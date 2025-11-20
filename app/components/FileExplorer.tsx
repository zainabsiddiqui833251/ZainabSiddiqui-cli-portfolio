// FileExplorer.tsx
'use client';
import React, { useState } from 'react';
import { useTheme } from './VSCodeThemeProvider';

interface Props {
  setCurrentFile: (file: string) => void;
}

const FileExplorer = ({ setCurrentFile }: Props) => {
  const { theme } = useTheme();
  const [openPortfolio, setOpenPortfolio] = useState(false);

  return (
    <div style={{ padding: '10px' }}>
      <div style={{ fontWeight: 'bold', cursor: 'pointer' }} onClick={() => setOpenPortfolio(!openPortfolio)}>
        {openPortfolio ? '▼' : '▶'} MyPortfolio
      </div>
      {openPortfolio && (
        <div style={{ paddingLeft: '15px', marginTop: '5px' }}>
          {['about', 'skills', 'projects', 'contact'].map(page => (
            <div key={page} style={{ cursor: 'pointer', marginTop: '5px' }} onClick={() => setCurrentFile(page)}>
              {page}/
              <div style={{ paddingLeft: '15px', fontStyle: 'italic', cursor: 'pointer' }} onClick={() => setCurrentFile(page)}>
                page.tsx
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FileExplorer;
