// ContactPage.tsx
'use client';
import React from 'react';

const contactData = {
  email: 'zainab.siddiqui@example.com',
  phone: '+92-300-1234567',
  linkedin: 'https://www.linkedin.com/in/zainabsiddiqui/',
  github: 'https://github.com/zainabsiddiqui'
};

const ContactPage = () => {
  return (
    <div style={{ whiteSpace: 'pre-wrap' }}>
      {`// Contact

Email: ${contactData.email}
Phone: ${contactData.phone}

LinkedIn: ${contactData.linkedin}
GitHub: ${contactData.github}
`}
    </div>
  );
};

export default ContactPage;
