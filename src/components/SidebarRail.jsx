import React, { useEffect, useRef, useState } from 'react';
import { useLang } from '../context/LangContext';
import { SITE_COPY } from '../data/content';
import brandStamp from '../assets/brand-stamp.png';

export function SidebarRail({ currentPath, navigate }) {
  const { lang, toggleLang, t } = useLang();
  const isHome = currentPath === '/' || currentPath === '';
  const isWorkRoute = currentPath === '/works' || currentPath.startsWith('/project-');
  const [activeSection, setActiveSection] = useState(isWorkRoute ? 'work' : 'overview');

  const drawerRef = useRef(null);
  const scrollerRef = useRef(null);
  const sheetRef = useRef(null);
  const openBtnRef = useRef(null);
  const clickLockUntilRef = useRef(0);

  // Deterministic RAF-throttled scrollspy on Home (replaces broken experimental :target-current)
  useEffect(() => {
    if (!isHome) {
      setActiveSection(isWorkRoute ? 'work' : 'overview');
      return;
    }

    const sectionIds = ['overview', 'work', 'experience', 'contact'];
    let rafId = null;

    const computeActive = () => {
      rafId = null;
      if (performance.now() < clickLockUntilRef.current) return;

      const scrollY = window.scrollY || window.pageYOffset;
      const viewportH = window.innerHeight;
      const docH = document.documentElement.scrollHeight;

      if (scrollY < 48) {
        setActiveSection('overview');
        return;
      }

      if (viewportH + scrollY >= docH - 44) {
        setActiveSection('contact');
        return;
      }

      const triggerLine = viewportH * 0.36;
      let current = 'overview';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerLine) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    const onScrollOrResize = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(computeActive);
      }
    };

    computeActive();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [isHome, isWorkRoute]);

  // Native <dialog> scroll-snap drawer observer + backdrop fallback
  useEffect(() => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    const openBtn = openBtnRef.current;
    if (!drawer || !scroller || !sheet) return;

    const visibleThreshold = 1 / Math.max(window.innerWidth, 320);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (!entry) return;
        if (entry.intersectionRatio < visibleThreshold && drawer.open) {
          drawer.close();
          openBtn?.setAttribute('aria-expanded', 'false');
        }
        if (entry.intersectionRatio === 1 && drawer.open) {
          openBtn?.setAttribute('aria-expanded', 'true');
        }
      },
      { root: drawer, threshold: [visibleThreshold, 1] },
    );
    observer.observe(sheet);

    const supportsTimeline = typeof CSS !== 'undefined' && CSS.supports?.('animation-timeline: scroll()');
    const onScroll = () => {
      if (!sheet.offsetWidth) return;
      const ratio = Math.max(0, Math.min(1, 1 - scroller.scrollLeft / sheet.offsetWidth));
      drawer.style.setProperty('--drawer-backdrop', String(ratio));
    };

    if (!supportsTimeline) {
      scroller.addEventListener('scroll', onScroll, { passive: true });
    }

    const onCancel = (e) => {
      if (e.cancelable) {
        e.preventDefault();
        scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'auto' });
      }
    };
    drawer.addEventListener('cancel', onCancel);

    return () => {
      observer.disconnect();
      if (!supportsTimeline) scroller.removeEventListener('scroll', onScroll);
      drawer.removeEventListener('cancel', onCancel);
    };
  }, []);

  const openDrawer = async () => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    if (!drawer || !scroller) return;
    drawer.showModal();
    if (!(typeof CSS !== 'undefined' && CSS.supports?.('scroll-initial-target: nearest'))) {
      scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'instant' });
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    }
    scroller.scrollTo({ left: 0, behavior: 'auto' });
  };

  const closeDrawer = () => {
    const scroller = scrollerRef.current;
    const drawer = drawerRef.current;
    if (!scroller || !drawer || !drawer.open) return;
    scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'auto' });
  };

  const handleSectionClick = (e, sectionId) => {
    e.preventDefault();
    closeDrawer();
    setActiveSection(sectionId);
    clickLockUntilRef.current = performance.now() + 900;

    if (isHome) {
      if (sectionId === 'overview') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    } else if (sectionId === 'overview') {
      navigate('/');
    } else {
      navigate('/', { scrollTo: sectionId });
    }
  };

  const navItems = [
    { id: 'overview', href: '#overview', label: t(SITE_COPY.nav.overview) },
    { id: 'work', href: '#work', label: t(SITE_COPY.nav.work) },
    { id: 'experience', href: '#experience', label: t(SITE_COPY.nav.experience) },
    { id: 'contact', href: '#contact', label: t(SITE_COPY.nav.contact) },
  ];

  const renderBrandMark = () => (
    <a
      href="/"
      className="rail-brand-link"
      aria-label={SITE_COPY.name}
      onClick={(e) => {
        e.preventDefault();
        closeDrawer();
        navigate('/');
      }}
    >
      <img
        src={brandStamp}
        alt={SITE_COPY.name}
        className="rail-brand-stamp"
        width={72}
        height={51}
        decoding="async"
      />
    </a>
  );

  const renderLangToggle = () => (
    <button
      type="button"
      className="lang-switch"
      onClick={toggleLang}
      aria-label={lang === 'tr' ? 'Switch language to English' : 'Dili Türkçeye çevir'}
    >
      <span className={lang === 'tr' ? 'active' : ''}>TR</span>
      <span aria-hidden="true">/</span>
      <span className={lang === 'en' ? 'active' : ''}>EN</span>
    </button>
  );

  return (
    <>
      {/* Desktop Left Vertical Rail with personal distressed vermilion stamp */}
      <aside className="left-rail" aria-label={lang === 'tr' ? 'Ana gezinme' : 'Primary navigation'}>
        {renderBrandMark()}

        <nav className="rail-nav" aria-label={lang === 'tr' ? 'Bölümler' : 'Sections'}>
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={isHome ? item.href : `/${item.href}`}
                className={isActive ? 'is-current' : ''}
                aria-current={isActive ? 'true' : undefined}
                onClick={(e) => handleSectionClick(e, item.id)}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="rail-footer">
          {renderLangToggle()}
        </div>
      </aside>

      {/* Mobile Compact Bar + Native <dialog> Swipe Drawer */}
      <header className="mobile-bar">
        {renderBrandMark()}
        <div className="mobile-bar-actions">
          {renderLangToggle()}
          <button
            ref={openBtnRef}
            type="button"
            className="mobile-menu-btn"
            aria-expanded="false"
            aria-controls="mobile-nav-drawer"
            onClick={openDrawer}
          >
            {lang === 'tr' ? 'Menü' : 'Menu'}
          </button>
        </div>
      </header>

      <dialog
        ref={drawerRef}
        id="mobile-nav-drawer"
        className="Drawer"
        aria-label={lang === 'tr' ? 'Gezinme menüsü' : 'Navigation drawer'}
        onClick={(e) => {
          if (sheetRef.current && !sheetRef.current.contains(e.target)) {
            closeDrawer();
          }
        }}
      >
        <div ref={scrollerRef} className="Drawer-scroller">
          <nav ref={sheetRef} className="Drawer-sheet" aria-label={lang === 'tr' ? 'Mobil gezinme' : 'Mobile navigation'}>
            <div className="drawer-top">
              {renderBrandMark()}
              <button
                type="button"
                className="drawer-close"
                aria-label={t(SITE_COPY.nav.menuClose)}
                autoFocus
                onClick={closeDrawer}
              >
                {lang === 'tr' ? 'Kapat' : 'Close'}
              </button>
            </div>

            <div className="drawer-links">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={isHome ? item.href : `/${item.href}`}
                    className={isActive ? 'is-current' : ''}
                    aria-current={isActive ? 'true' : undefined}
                    onClick={(e) => handleSectionClick(e, item.id)}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href="/works"
                className={currentPath === '/works' ? 'is-current' : ''}
                onClick={(e) => {
                  e.preventDefault();
                  closeDrawer();
                  navigate('/works');
                }}
              >
                {t(SITE_COPY.workSection.viewAll)}
              </a>
            </div>

            <div className="drawer-bottom">
              {renderLangToggle()}
            </div>
          </nav>
        </div>
      </dialog>
    </>
  );
}
