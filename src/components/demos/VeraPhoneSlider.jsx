import React, { useRef, useState } from 'react';
import { useLang } from '../../context/LangContext';
import { PROJECT_MEDIA } from '../../data/assets';

export function VeraPhoneSlider() {
  const { t, lang } = useLang();
  const slides = PROJECT_MEDIA.vera.slides;
  const [index, setIndex] = useState(2); // Start on Home Screen
  const dragStart = useRef(null);

  const prev = () => setIndex((i) => Math.max(0, i - 1));
  const next = () => setIndex((i) => Math.min(slides.length - 1, i + 1));

  const onPointerDown = (e) => {
    dragStart.current = e.clientX;
  };

  const onPointerUp = (e) => {
    if (dragStart.current === null) return;
    const dx = e.clientX - dragStart.current;
    dragStart.current = null;
    if (dx < -35) next();
    else if (dx > 35) prev();
  };

  return (
    <div className="artifact-box">
      <div className="artifact-title">
        <span>{lang === 'en' ? 'iOS Application Screens' : 'iOS Uygulama Ekranları'}</span>
        <span>
          0{index + 1} / 0{slides.length}
        </span>
      </div>

      <div className="vera-phone-wrap">
        <div
          className="vera-phone"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => {
            dragStart.current = null;
          }}
        >
          <img
            src={PROJECT_MEDIA.vera.statusBar}
            alt=""
            aria-hidden="true"
            className="vera-status-bar"
          />
          <div
            className="vera-track"
            style={{ transform: `translate3d(${-index * 100}%, 0, 0)` }}
          >
            {slides.map((slide, i) => (
              <div key={i} className="vera-slide">
                <img
                  src={slide.src}
                  alt={`Vera Finance — ${t(slide.label)}`}
                  draggable={false}
                  loading={i === 2 ? 'eager' : 'lazy'}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="vera-controls">
          <button
            type="button"
            className="tab-chip"
            onClick={prev}
            disabled={index === 0}
            aria-label={lang === 'en' ? 'Previous screen' : 'Önceki ekran'}
          >
            ←
          </button>
          <div className="vera-tabs" role="tablist">
            {slides.map((slide, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={index === i}
                className={`tab-chip ${index === i ? 'is-active' : ''}`}
                onClick={() => setIndex(i)}
              >
                {t(slide.label)}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="tab-chip"
            onClick={next}
            disabled={index === slides.length - 1}
            aria-label={lang === 'en' ? 'Next screen' : 'Sonraki ekran'}
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}
