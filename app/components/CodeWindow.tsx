// CodeWindow.tsx
'use client';
import React from 'react';
import { useTheme } from './VSCodeThemeProvider';
import AboutPage from './AboutPage';
import ProjectsPage from './ProjectsPage';
import SkillsPage from './SkillsPage';
import ContactPage from './ContactPage';

interface Props {
  currentFile: string;
}

const CodeWindow = ({ currentFile }: Props) => {
  const { theme } = useTheme();

  const renderContent = () => {
    switch (currentFile) {
      case 'about': return <AboutPage />;
      case 'projects': return <ProjectsPage />;
      case 'skills': return <SkillsPage />;
      case 'contact': return <ContactPage />;
      default: return <div>File not found</div>;
    }
  };

  return (
    <div style={{ padding: '20px', height: '100%', background: theme.background, color: theme.foreground }}>
      {renderContent()}
    </div>
  );
};

export default CodeWindow;
