import { HashRouter, Link, Navigate, Route, Routes } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { ThemeProvider } from './hooks/useTheme';
import { AppShell } from './components/AppShell';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { CtiaasPage } from './pages/CtiaasPage';
import { CvPage } from './pages/CvPage';
import { ContactPage } from './pages/ContactPage';

function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-40 text-center">
      <p className="font-mono-idx text-xs tracking-[0.2em] text-accent uppercase">404</p>
      <h1 className="mt-3 font-display text-5xl font-light text-ink">Page Not Found</h1>
      <p className="mt-3 text-sm text-muted">This page doesn&apos;t exist on the portfolio.</p>
      <Link to="/" className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-mono-idx text-xs tracking-[0.16em] text-canvas uppercase hover:bg-accent">
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back Home</span>
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <HashRouter>
        <AppShell>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />
            <Route path="/ctiaas" element={<CtiaasPage />} />
            <Route path="/resume" element={<CvPage />} />
            <Route path="/cv" element={<Navigate to="/resume" replace />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AppShell>
      </HashRouter>
    </ThemeProvider>
  );
}
