import React from 'react';
import { useLang } from '../context/LangContext';
import { ProjectPoster } from './ProjectPosters';

export function ProjectCard({ project, navigate }) {
  const { t } = useLang();

  return (
    <a
      href={`/${project.slug}`}
      className="pub-card"
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        navigate(`/${project.slug}`);
      }}
    >
      <div className="pub-card-poster">
        <ProjectPoster projectId={project.id} />
      </div>
      <div className="pub-card-body">
        <div>
          <div className="pub-card-meta">{t(project.category)}</div>
          <h3 className="pub-card-title">{t(project.cardHeadline)}</h3>
        </div>
        <div className="pub-card-footer">
          <span className="pub-card-tags">{t(project.tags)}</span>
          <span className="circle-arrow circle-arrow--sm" aria-hidden="true">→</span>
        </div>
      </div>
    </a>
  );
}
