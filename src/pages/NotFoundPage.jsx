import React from 'react';
import { useLang } from '../context/LangContext';
import { SITE_COPY } from '../data/content';

export function NotFoundPage({ navigate }) {
  const { t } = useLang();

  return (
    <section className="inner not-found-wrap">
      <div className="not-found-code">{SITE_COPY.notFound.code}</div>
      <h1 className="page-title">{t(SITE_COPY.notFound.title)}</h1>
      <p className="page-intro">{t(SITE_COPY.notFound.body)}</p>
      <div style={{ marginTop: 12 }}>
        <button type="button" className="btn-solid" onClick={() => navigate('/')}>
          <span>{t(SITE_COPY.notFound.cta)}</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  );
}
