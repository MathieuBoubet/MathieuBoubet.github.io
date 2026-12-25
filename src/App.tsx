import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageProvider';
import { ThemeProvider } from './context/ThemeProvider';
import { PageShell } from './components/layout/PageShell';
import { HomePage } from './pages/HomePage';
import { waitIdle } from './three/core/scheduling';

const loadProjects = () => import('./pages/ProjectsPage');
const loadProjectDetail = () => import('./pages/ProjectDetailPage');
const loadJourney = () => import('./pages/JourneyPage');
const loadSkills = () => import('./pages/SkillsPage');
const loadAtelier = () => import('./pages/AtelierPage');
const loadRepairs = () => import('./pages/RepairsPage');
const loadContact = () => import('./pages/ContactPage');

const ProjectsPage = lazy(() => loadProjects().then((m) => ({ default: m.ProjectsPage })));
const ProjectDetailPage = lazy(() =>
  loadProjectDetail().then((m) => ({ default: m.ProjectDetailPage }))
);
const JourneyPage = lazy(() => loadJourney().then((m) => ({ default: m.JourneyPage })));
const SkillsPage = lazy(() => loadSkills().then((m) => ({ default: m.SkillsPage })));
const AtelierPage = lazy(() => loadAtelier().then((m) => ({ default: m.AtelierPage })));
const RepairsPage = lazy(() => loadRepairs().then((m) => ({ default: m.RepairsPage })));
const ContactPage = lazy(() => loadContact().then((m) => ({ default: m.ContactPage })));

/** Une fois la première page affichée, les autres sont téléchargées pour naviguer sans attente. */
function usePrefetchPages() {
  useEffect(() => {
    let cancelled = false;
    void waitIdle(3000).then(() => {
      if (cancelled) return;
      [loadProjects, loadProjectDetail, loadJourney, loadSkills, loadAtelier, loadRepairs, loadContact].forEach(
        (load) => load().catch(() => undefined)
      );
    });
    return () => {
      cancelled = true;
    };
  }, []);
}

export function App() {
  usePrefetchPages();
  return (
    <ThemeProvider>
      <LanguageProvider>
        <BrowserRouter>
          <PageShell>
            <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/projets" element={<ProjectsPage />} />
                <Route path="/projets/:slug" element={<ProjectDetailPage />} />
                <Route path="/parcours" element={<JourneyPage />} />
                <Route path="/competences" element={<SkillsPage />} />
                <Route path="/atelier" element={<AtelierPage />} />
                <Route path="/reparations" element={<RepairsPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </PageShell>
        </BrowserRouter>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
