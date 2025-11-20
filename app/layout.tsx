import './globals.css';
import { VSCodeThemeProvider } from './components/VSCodeThemeProvider';
import React, { ReactNode } from 'react';

export const metadata = {
  title: 'My Portfolio',
  description: 'VS Code style portfolio',
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <VSCodeThemeProvider>
      <html lang="en">
        <body>{children}</body>
      </html>
    </VSCodeThemeProvider>
  );
}
