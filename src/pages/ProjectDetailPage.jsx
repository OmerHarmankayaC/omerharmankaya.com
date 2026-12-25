import React, { Suspense, lazy } from 'react';
import { useLang } from '../context/LangContext';
import { getProjectBySlug, SITE_COPY } from '../data/content';
import { VardisShowcase } from '../components/demos/VardisShowcase';
import { RagLiveWidget } from '../components/demos/RagLiveWidget';
import { VeraPhoneSlider } from '../components/demos/VeraPhoneSlider';
import { IeeeBrowserPreview } from '../components/demos/IeeeBrowserPreview';
import { RoomerangDevice } from '../components/demos/RoomerangDevice';
import { HospitalDbExplorer } from '../components/demos/HospitalDbExplorer';

const EpiasLiveEmbed = lazy(() =>
  import('../components/demos/EpiasLiveEmbed').then((m) => ({ default: m.EpiasLiveEmbed })),
);

function ProjectArtifact({ projectId }) {
  switch (projectId) {
    case 'vardis':
      return <VardisShowcase />;
    case 'epias':
      return (
        <Suspense
          fallback={
            <div className="artifact-box" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--muted)' }}>
              …
            </div>
          }
        >
          <EpiasLiveEmbed />
        </Suspense>
      );
    case 'rag':
      return <RagLiveWidget />;
    case 'vera':
      return <VeraPhoneSlider />;
    case 'ieee':
      return <IeeeBrowserPreview />;
    case 'roomerang':
      return <RoomerangDevice />;
    case 'hospital':
      return <HospitalDbExplorer />;
    default:
      return null;
  }
}

export function ProjectDetailPage({ project, navigate }) {
  const { t } = useLang();
  const nextProject = getProjectBySlug(project.nextSlug);

  return (
    <>
      <section className="page-header-band">
        <div className="inner">
          <a
            href="/works"
            className="back-crumb"
            onClick={(e) => {
              e.preventDefault();
              navigate('/works');
            }}
          >
            {t(SITE_COPY.nav.backToWork)}
          </a>
          <div className="page-title-row">
            <div>
              <div className="pub-card-meta" style={{ marginBottom: 10 }}>
                {project.number} / {t(project.category)}
              </div>
              <h1 className="page-title">{project.title}</h1>
            </div>
            <p className="page-intro">{t(project.summary)}</p>
          </div>
        </div>
      </section>

      <div className="project-meta-strip">
        <div className="inner">
          <div className="project-meta-grid">
            <div className="project-meta-cols">
              <div>
                <div className="meta-col-label">{t(SITE_COPY.detail.role)}</div>
                <div className="meta-col-val">{t(project.role)}</div>
              </div>
              <div>
                <div className="meta-col-label">{t(SITE_COPY.detail.platform)}</div>
                <div className="meta-col-val">{t(project.platform)}</div>
              </div>
              <div>
                <div className="meta-col-label">{t(SITE_COPY.detail.year)}</div>
                <div className="meta-col-val">{project.year}</div>
              </div>
            </div>

            {project.links.length > 0 && (
              <div className="project-cta-group">
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={link.primary ? 'btn-solid' : 'btn-outline'}
                  >
                    <span>{t(link.label)}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <section className="case-body">
        <div className="inner">
          <div className="case-split">
            <div className="case-prose">
              {project.sections.map((sec, idx) => (
                <article key={idx} className="case-block">
                  <h2 className="case-block-title">{t(sec.heading)}</h2>
                  <p>{t(sec.body)}</p>

                  {sec.metrics && (
                    <div className="metric-grid">
                      {sec.metrics.map((metric, mIdx) => (
                        <div key={mIdx} className="metric-tile">
                          <div className="metric-tile-val">{t(metric.value)}</div>
                          <div className="metric-tile-label">{t(metric.label)}</div>
                          <div className="calibration-track" aria-hidden="true">
                            <span
                              className="calibration-needle"
                              style={{ left: `calc(${metric.fill}% - 1px)` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>

            <div className="case-artifact-col">
              <ProjectArtifact projectId={project.id} />
            </div>
          </div>
        </div>
      </section>

      {project.dividerPhoto && (
        <figure className="full-bleed-pano">
          <img
            src={project.dividerPhoto.src}
            alt={t(project.dividerPhoto.caption)}
            width={project.dividerPhoto.width}
            height={project.dividerPhoto.height}
            loading="lazy"
            decoding="async"
          />
          <figcaption className="photo-credit-tag">
            Ömer Harmankaya — {t(project.dividerPhoto.caption)}
          </figcaption>
        </figure>
      )}

      {nextProject && (
        <a
          href={`/${nextProject.slug}`}
          className="next-project-band"
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            e.preventDefault();
            navigate(`/${nextProject.slug}`);
          }}
        >
          <div className="inner">
            <div className="next-project-row">
              <div>
                <div className="next-project-kicker">{t(SITE_COPY.detail.nextProject)}</div>
                <div className="next-project-title">{nextProject.title}</div>
              </div>
              <span className="circle-arrow" aria-hidden="true">→</span>
            </div>
          </div>
        </a>
      )}
    </>
  );
}
