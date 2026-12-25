import React, { useEffect, useRef } from 'react';
import { useLang } from '../../context/LangContext';

const DEVICE_WIDTH = 414;

export function RoomerangDevice() {
  const { lang } = useLang();
  const deviceRef = useRef(null);
  const iframeRef = useRef(null);
  const statusRef = useRef(null);
  const homeRef = useRef(null);

  useEffect(() => {
    const device = deviceRef.current;
    if (!device) return;

    const fit = () => {
      const w = device.getBoundingClientRect().width;
      if (w > 0) device.style.setProperty('--k', String(w / DEVICE_WIDTH));
    };

    fit();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(fit) : null;
    ro?.observe(device);
    window.addEventListener('resize', fit);
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', fit);
    };
  }, []);

  const syncChrome = () => {
    try {
      const frame = iframeRef.current;
      const doc = frame?.contentDocument;
      const view = frame?.contentWindow;
      if (!doc || !view) return;
      const header = doc.querySelector('header');
      const surface = doc.querySelector('#root > div > div') || doc.body;
      if (header && statusRef.current) {
        const hs = view.getComputedStyle(header);
        if (hs.backgroundColor && hs.backgroundColor !== 'rgba(0, 0, 0, 0)') {
          statusRef.current.style.background = hs.backgroundColor;
          statusRef.current.style.color = hs.color;
        }
      }
      if (surface && homeRef.current) {
        const sb = view.getComputedStyle(surface).backgroundColor;
        if (sb && sb !== 'rgba(0, 0, 0, 0)') {
          homeRef.current.style.background = sb;
        }
      }
    } catch {
      // Ignore cross-origin limits
    }
  };

  const handleLoad = () => {
    syncChrome();
    try {
      const win = iframeRef.current?.contentWindow;
      if (win) {
        win.addEventListener('hashchange', () => {
          setTimeout(syncChrome, 0);
          setTimeout(syncChrome, 120);
        });
      }
    } catch {
      // Ignore
    }
  };

  const handleRestart = () => {
    try {
      iframeRef.current?.contentWindow?.location.replace('/roomerang-app/index.html');
    } catch {
      if (iframeRef.current) iframeRef.current.src = '/roomerang-app/index.html';
    }
  };

  return (
    <div className="artifact-box">
      <div className="artifact-title">
        <span>{lang === 'en' ? 'Interactive Prototype' : 'Etkileşimli Prototip'}</span>
        <span>390 × 844</span>
      </div>

      <div className="roomerang-wrap">
        <div ref={deviceRef} className="roomerang-device">
          <div className="roomerang-screen">
            <div className="roomerang-frame-inner">
              <div ref={statusRef} className="roomerang-status">
                <span>9:41</span>
                <span className="roomerang-island" aria-hidden="true" />
                <span style={{ fontSize: 12 }}>5G</span>
              </div>
              <iframe
                ref={iframeRef}
                className="roomerang-iframe"
                src="/roomerang-app/index.html"
                title="Roomerang interactive prototype"
                loading="lazy"
                onLoad={handleLoad}
              />
              <div ref={homeRef} className="roomerang-home">
                <span aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>

        <p className="artifact-caption" style={{ textAlign: 'center' }}>
          {lang === 'en'
            ? 'Live prototype — click through it, and use the menu for staff screens.'
            : 'Canlı prototip — tıklayarak gezin, menüden personel ekranlarına geçin.'}
        </p>

        <div style={{ display: 'flex', gap: 14 }}>
          <button type="button" className="tab-chip" onClick={handleRestart}>
            {lang === 'en' ? 'Restart' : 'Başa dön'}
          </button>
          <a
            href="/roomerang-app/index.html"
            target="_blank"
            rel="noopener noreferrer"
            className="tab-chip"
          >
            {lang === 'en' ? 'Full screen ↗' : 'Tam ekran ↗'}
          </a>
        </div>
      </div>
    </div>
  );
}
