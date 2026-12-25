import React from 'react';
import { useLang } from '../../context/LangContext';
import { PROJECT_MEDIA } from '../../data/assets';

export function VardisShowcase() {
  const { lang } = useLang();

  return (
    <div className="artifact-box artifact-box--dark">
      <div className="artifact-title">
        <span>{lang === 'en' ? 'Day Grid & Analytics View' : 'Gün Izgarası ve Analiz Ekranı'}</span>
        <span>OR-Tools CP-SAT</span>
      </div>
      <video
        src={PROJECT_MEDIA.vardis.video}
        poster={PROJECT_MEDIA.vardis.poster}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        style={{ width: '100%', height: 'auto', background: '#000', border: '1px solid rgba(255,255,255,0.12)' }}
      >
        {lang === 'en' ? 'Your browser does not support video playback.' : 'Tarayıcınız video etiketini desteklemiyor.'}
      </video>
      <p className="artifact-caption" style={{ color: 'var(--on-dark-muted)' }}>
        {lang === 'en'
          ? 'Read-only demo environment regenerated nightly on synthetic data.'
          : 'Salt okunur gösterim ortamı — sentetik veri her gece yeniden üretilir.'}
      </p>
    </div>
  );
}
