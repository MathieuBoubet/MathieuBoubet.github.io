import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { prefetch3DChunksOnIdle } from '../../three/preload';
import { useLanguage } from '../../context/LanguageContext';
import { sitePages } from 'virtual:site-index';

/** Titre et description de la page ; l'accueil par défaut. */
function getPageMeta(pathname: string) {
  const path = pathname.replace(/^\/+|\/+$/g, '');
  return sitePages.find((page) => page.path === path) ?? sitePages[0];
}

export const PageShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname } = useLocation();
  const { pick } = useLanguage();
  const meta = getPageMeta(pathname);
  const title = pick(meta.title);
  const description = pick(meta.description);

  useEffect(() => {
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [title, description]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  useEffect(() => {
    prefetch3DChunksOnIdle();
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
};
