import React from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { StickyMobileCTA } from './StickyMobileCTA';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-grow pt-20">
        {children}
      </main>
      <Footer />
      <StickyMobileCTA />
    </div>
  );
};