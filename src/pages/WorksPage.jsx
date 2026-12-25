import React from 'react';
import { useLang } from '../context/LangContext';
import { PROJECTS, SITE_COPY } from '../data/content';
import { ProjectCard } from '../components/ProjectCard';

export function WorksPage({ navigate }) {
  const { t } = useLang();

  return (
    <>
      <section className="page-header-band">
        <div className="inner">
          <a
            href="/"
            className="back-crumb"
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
          >
            {t(SITE_COPY.nav.backHome)}
          </a>
          <div className="page-title-row">
            <h1 className="page-title">{t(SITE_COPY.workSection.allHeading)}</h1>
            <p className="page-intro">{t(SITE_COPY.workSection.allIntro)}</p>
          </div>
        </div>
      </section>

      <section className="band-dark">
        <div className="inner">
          <div className="cards-grid-works">
            {PROJECTS.map((project) => (
              <ProjectCard key={project.id} project={project} navigate={navigate} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
