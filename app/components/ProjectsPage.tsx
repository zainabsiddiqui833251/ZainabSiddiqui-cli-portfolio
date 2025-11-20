// ProjectsPage.tsx
'use client';
import React from 'react';

const projectsData = [
  { name: 'Portfolio Website', description: 'VS Code-style portfolio built with Next.js and Tailwind CSS.' },
  { name: 'Health Diary App', description: 'React Native app for logging vitals and health data with Firebase integration.' },
  { name: 'Digital Library', description: 'Next.js app to browse physiology books integrated with Airtable and Google Drive.' }
];

const ProjectsPage = () => {
  return (
    <div style={{ whiteSpace: 'pre-wrap' }}>
      {`// Projects
${projectsData.map(p => `Project: ${p.name}\nDescription: ${p.description}\n`).join('\n')}
`}
    </div>
  );
};

export default ProjectsPage;
