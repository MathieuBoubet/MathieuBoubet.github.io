import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageProvider';
import { ThemeProvider } from './context/ThemeProvider';
import { PageShell } from './components/layout/PageShell';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { JourneyPage } from './pages/JourneyPage';
import { SkillsPage } from './pages/SkillsPage';
import { AtelierPage } from './pages/AtelierPage';
import { ContactPage } from './pages/ContactPage';

export function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <BrowserRouter>
          <PageShell>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/projets" element={<ProjectsPage />} />
              <Route path="/projets/:slug" element={<ProjectDetailPage />} />
              <Route path="/parcours" element={<JourneyPage />} />
              <Route path="/competences" element={<SkillsPage />} />
              <Route path="/atelier" element={<AtelierPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </PageShell>
        </BrowserRouter>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
