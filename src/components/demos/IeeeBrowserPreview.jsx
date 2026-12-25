import React, { useRef, useState } from 'react';
import { useLang } from '../../context/LangContext';
import { PROJECT_MEDIA } from '../../data/assets';

export function IeeeBrowserPreview() {
  const { t, lang } = useLang();
  const pages = PROJECT_MEDIA.ieee.pages;
  const [activeIdx, setActiveIdx] = useState(0);
  const viewportRef = useRef(null);

  const selectPage = (idx) => {
    setActiveIdx(idx);
    if (viewportRef.current) {
      viewportRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="artifact-box">
      <div className="artifact-title">
        <span>{lang === 'en' ? 'Site Preview' : 'Site Önizlemesi'}</span>
        <span>ieee.tedu.edu.tr</span>
      </div>

      <div className="vera-tabs" style={{ justifyContent: 'flex-start', marginBottom: 14 }} role="tablist">
        {pages.map((p, idx) => (
          <button
            key={idx}
            type="button"
            role="tab"
            aria-selected={activeIdx === idx}
            className={`tab-chip ${activeIdx === idx ? 'is-active' : ''}`}
            onClick={() => selectPage(idx)}
          >
            0{idx + 1} · {t(p.label)}
          </button>
        ))}
      </div>

      <div className="ieee-browser">
        <div className="ieee-topbar">
          <div style={{ display: 'flex', gap: 6 }} aria-hidden="true">
            <span className="spot-dot spot-dot--vermilion" style={{ width: 7, height: 7 }} />
            <span className="spot-dot spot-dot--cobalt" style={{ width: 7, height: 7 }} />
          </div>
          <span className="ieee-url">ieee.tedu.edu.tr</span>
        </div>
        <div ref={viewportRef} className="ieee-viewport">
          <img
            src={pages[activeIdx].src}
            alt={`IEEE TEDU — ${t(pages[activeIdx].label)}`}
          />
        </div>
      </div>

      <p className="artifact-caption">
        {lang === 'en'
          ? 'Scroll inside the frame or switch pages above to inspect the deployed layout.'
          : 'Çerçeve içinde aşağı kaydırarak veya üstteki sekmelerden sayfa değiştirerek inceleyebilirsiniz.'}
      </p>
    </div>
  );
}
