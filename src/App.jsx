import React, { useCallback, useEffect, useState } from 'react';
import { LangProvider, useLang } from './context/LangContext';
import { getProjectBySlug, SITE_COPY } from './data/content';
import { SidebarRail } from './components/SidebarRail';
import { DitherWaveCanvas } from './components/DitherWaveCanvas';
import { HomePage } from './pages/HomePage';
import { WorksPage } from './pages/WorksPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { NotFoundPage } from './pages/NotFoundPage';

function normalizePath(raw) {
  let p = (raw || '/').replace(/\.html$/i, '').replace(/\/+$/, '');
  if (!p || p === '/index') return '/';
  return p;
}

function AppShell() {
  const { t, lang } = useLang();
  const [path, setPath] = useState(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const onPopState = () => {
      setPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((nextPath, options = {}) => {
    const clean = normalizePath(nextPath);
    if (clean !== normalizePath(window.location.pathname)) {
      window.history.pushState({}, '', clean);
      setPath(clean);
    }

    if (options.scrollTo) {
      let attempts = 0;
      const tryScroll = () => {
        const el = document.getElementById(options.scrollTo);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else if (attempts < 18) {
          attempts += 1;
          requestAnimationFrame(tryScroll);
        }
      };
      requestAnimationFrame(tryScroll);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, []);

  const slug = path.startsWith('/') ? path.slice(1) : path;
  const project = slug ? getProjectBySlug(slug) : null;

  useEffect(() => {
    if (path === '/') {
      document.title = SITE_COPY.name;
    } else if (path === '/works') {
      document.title = `${t(SITE_COPY.workSection.allHeading)} — ${SITE_COPY.name}`;
    } else if (project) {
      document.title = `${project.title} — ${SITE_COPY.name}`;
    } else {
      document.title = `404 — ${SITE_COPY.name}`;
    }
  }, [path, project, lang, t]);

  let content;
  if (path === '/') {
    content = <HomePage navigate={navigate} />;
  } else if (path === '/works') {
    content = <WorksPage navigate={navigate} />;
  } else if (project) {
    content = <ProjectDetailPage project={project} navigate={navigate} />;
  } else {
    content = <NotFoundPage navigate={navigate} />;
  }

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t(SITE_COPY.nav.skipToContent)}
      </a>

      <DitherWaveCanvas />

      <div className="site-shell">
        <SidebarRail currentPath={path} navigate={navigate} />

        <div className="main-canvas">
          <main id="main-content" tabIndex={-1}>
            {content}
          </main>

          <footer className="editorial-footer">
            <div className="inner">
              <div className="editorial-footer-row">
                <span>© 2026 {SITE_COPY.name}</span>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </>
  );
}

export function App() {
  return (
    <LangProvider>
      <AppShell />
    </LangProvider>
  );
}
