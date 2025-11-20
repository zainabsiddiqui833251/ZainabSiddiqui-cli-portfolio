// AboutPage.tsx
'use client';
import React from 'react';

const aboutData = {
  name: 'Zainab Siddiqui',
  role: 'Full Stack Developer & Web Designer',
  bio: `I create clean, functional, and visually appealing web applications. 
My focus is on React, Next.js, and modern web development techniques.`,
  skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Firebase']
};

const AboutPage = () => {
  return (
    <div style={{ whiteSpace: 'pre-wrap' }}>
      {`// About Me
Name: ${aboutData.name}
Role: ${aboutData.role}

Bio: 
${aboutData.bio}

Skills: ${aboutData.skills.join(', ')}
`}
    </div>
  );
};

export default AboutPage;
