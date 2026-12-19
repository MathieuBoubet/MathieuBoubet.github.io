import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { startBackground3DPrewarm } from '../../three/preload';

export const PageShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  // Quietly warm the 3D Atelier & Workbench even when landing on /parcours, /competences, /atelier, or /contact
  useEffect(() => {
    if (!pathname.startsWith('/projets') && pathname !== '/') {
      startBackground3DPrewarm({ delayMs: 550 });
    }
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
};
