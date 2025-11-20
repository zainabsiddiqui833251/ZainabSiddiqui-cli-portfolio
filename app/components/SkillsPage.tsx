// SkillsPage.tsx
'use client';
import React from 'react';

const skillsData = {
  languages: ['JavaScript', 'TypeScript', 'Python', 'HTML', 'CSS'],
  frameworks: ['React', 'Next.js', 'Node.js', 'Tailwind CSS'],
  tools: ['VS Code', 'Git', 'Firebase', 'Figma', 'Postman']
};

const SkillsPage = () => {
  return (
    <div style={{ whiteSpace: 'pre-wrap' }}>
      {`// Skills

Languages: ${skillsData.languages.join(', ')}
Frameworks: ${skillsData.frameworks.join(', ')}
Tools: ${skillsData.tools.join(', ')}
`}
    </div>
  );
};

export default SkillsPage;
