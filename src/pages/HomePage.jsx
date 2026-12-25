import React from 'react';
import { useLang } from '../context/LangContext';
import { PHOTOS } from '../data/assets';
import { PROJECTS, SITE_COPY } from '../data/content';
import { ProjectCard } from '../components/ProjectCard';
import { ContactSection } from '../components/ContactSection';
import { DitherSphereTrigger } from '../components/DitherSphereTrigger';

export function HomePage({ navigate }) {
  const { t } = useLang();
  const featuredProjects = PROJECTS.filter((p) => p.featured);

  return (
    <>
      {/* 1. OVERVIEW / HERO — Editorial Masthead + Frameless Top-Right Dither Sphere + Astoria River Panorama */}
      <section id="overview" tabIndex={-1} className="hero-section">
        <div className="hero-masthead">
          <div className="inner">
            <div className="hero-masthead-grid">
              <h1 className="hero-title">{SITE_COPY.name}</h1>
              <DitherSphereTrigger />
            </div>
          </div>
        </div>

        {/* Full-bleed edge-to-edge Astoria River panorama at its natural 2.35:1 aspect ratio */}
        <figure className="hero-pano-band">
          <img
            src={PHOTOS.astoriaRiver.src}
            alt={t(PHOTOS.astoriaRiver.caption)}
            width={3081}
            height={1311}
            fetchPriority="high"
            decoding="async"
          />
          <figcaption className="photo-credit-tag">
            Ömer Harmankaya — {t(PHOTOS.astoriaRiver.caption)}
          </figcaption>
        </figure>

        {/* Flush Architectural 2-Column Split directly beneath the panorama */}
        <div className="hero-overview-split">
          <div className="cobalt-block">
            <div>
              <div className="cobalt-eyebrow">{t(SITE_COPY.hero.overviewLabel)}</div>
              <p className="cobalt-body" style={{ marginTop: 14 }}>
                {t(SITE_COPY.hero.overviewBody)}
              </p>
            </div>

            <div className="cobalt-foot">
              <a
                href="#work"
                className="cobalt-link"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span>{t(SITE_COPY.hero.overviewCta)}</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          <dl className="hero-ledger">
            {SITE_COPY.hero.ledger.map((row, idx) => (
              <div key={idx} className="hero-ledger-row">
                <dt className="hero-ledger-key">{t(row.label)}</dt>
                <dd className="hero-ledger-val">{t(row.value)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 2. SELECTED WORK — Matte Black Hazy Band × Bauhaus Print Posters */}
      <section id="work" tabIndex={-1} className="band-dark">
        <div className="inner">
          <div className="band-header">
            <h2 className="section-heading">{t(SITE_COPY.workSection.heading)}</h2>
            <a
              href="/works"
              className="circle-arrow-link"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                navigate('/works');
              }}
            >
              <span>{t(SITE_COPY.workSection.viewAll)}</span>
              <span className="circle-arrow" aria-hidden="true">→</span>
            </a>
          </div>

          <div className="cards-grid-home">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} navigate={navigate} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. VERMILION ARCHIVE INDEX STRIP (Calm, Factual, Zero Metric Bragging) */}
      <div className="vermilion-strip">
        <div className="inner">
          <div className="vermilion-strip-grid">
            <p className="vermilion-statement">{t(SITE_COPY.archiveStrip.statement)}</p>
            <div className="vermilion-links">
              {SITE_COPY.archiveStrip.items.map((item) => (
                <a
                  key={item.slug}
                  href={`/${item.slug}`}
                  className="vermilion-pill"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                    e.preventDefault();
                    navigate(`/${item.slug}`);
                  }}
                >
                  {item.label} ↗
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 4. FULL-BLEED NATURAL-RATIO ATMOSPHERIC PANORAMA */}
      <figure className="full-bleed-pano">
        <img
          src={PHOTOS.astoriaBirds.src}
          alt={t(PHOTOS.astoriaBirds.caption)}
          width={3088}
          height={1222}
          loading="lazy"
          decoding="async"
        />
        <figcaption className="photo-credit-tag">
          Ömer Harmankaya — {t(PHOTOS.astoriaBirds.caption)}
        </figcaption>
      </figure>

      {/* 5. EXPERIENCE — Dedicated Architectural Section for Reliable Sidebar Scroll & Spy */}
      <section id="experience" tabIndex={-1} className="experience-band">
        <div className="inner">
          <div className="experience-split-grid">
            <div className="exp-lead-col">
              <span className="exp-label">{t(SITE_COPY.experience.heading)}</span>
              <h2 className="exp-period">{SITE_COPY.experience.period}</h2>
            </div>

            <div>
              <table className="exp-table">
                <tbody>
                  {SITE_COPY.experience.items.map((item, idx) => (
                    <tr key={idx}>
                      <td className="exp-role">{t(item.role)}</td>
                      <td className="exp-org">{t(item.org)}</td>
                      <td className="exp-date">{t(item.date)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CONTACT — Dedicated Architectural Section Below Experience */}
      <ContactSection />
    </>
  );
}
