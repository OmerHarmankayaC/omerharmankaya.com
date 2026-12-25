// Atmospheric photography (Ömer Harmankaya — 2025)
import goldenGate from '../../ara_resim/Golden_Gate.JPG';
import haystackRock from '../../ara_resim/Haystack_Rock.jpeg';
import columbiaRiver from '../../ara_resim/Columbia_River.JPG';
import astoriaBirds from '../../ara_resim/AstoriaBirds.JPG';
import seattleSpaceNeedle from '../../ara_resim/Seattle_SpaceNeedle.JPG';
import astoriaBridge from '../../ara_resim/AstoriaBridge.JPG';
import astoriaRiver from '../../ara_resim/Astoria_River.jpeg';
import saddleMountain from '../../ara_resim/Saddle_Mountain.JPG';
import oregonCampSite from '../../ara_resim/Oregon_Camp_Site.JPG';

// Project media & screenshots
import vardisVideo from '../../proje_resim/vardis/logo/gezinti.mp4';
import vardisPoster from '../../proje_resim/vardis/logo/vardis-og.png';
import ragScreenshot from '../../proje_resim/rag/websiteScreenshot.png';

import veraStatusBar from '../../proje_resim/vera/Vera-In_App-screenshots/time_battery.png';
import veraGoals from '../../proje_resim/vera/Vera-In_App-screenshots/goals.png';
import veraInventory from '../../proje_resim/vera/Vera-In_App-screenshots/inventory.png';
import veraHome from '../../proje_resim/vera/Vera-In_App-screenshots/home_screen.png';
import veraAssets from '../../proje_resim/vera/Vera-In_App-screenshots/assets.png';
import veraInsights from '../../proje_resim/vera/Vera-In_App-screenshots/insights.png';

import ieeeHome from '../../proje_resim/ieee/scroll-animation/v2-1-anasayfa.png';
import ieeeEvents from '../../proje_resim/ieee/scroll-animation/v2-2-etkinlikler.png';
import ieeeBlog from '../../proje_resim/ieee/scroll-animation/v2-3-blog.png';
import ieeeContact from '../../proje_resim/ieee/scroll-animation/v2-4-iletisim.png';

export const PHOTOS = {
  goldenGate: { src: goldenGate, width: 1920, height: 902, caption: { tr: 'Golden Gate, 2025', en: 'Golden Gate, 2025' } },
  haystackRock: { src: haystackRock, width: 3088, height: 1464, caption: { tr: 'Haystack Rock, 2025', en: 'Haystack Rock, 2025' } },
  columbiaRiver: { src: columbiaRiver, width: 1920, height: 1119, caption: { tr: 'Columbia River, 2025', en: 'Columbia River, 2025' } },
  astoriaBirds: { src: astoriaBirds, width: 3088, height: 1222, caption: { tr: 'Astoria, 2025', en: 'Astoria, 2025' } },
  seattleSpaceNeedle: { src: seattleSpaceNeedle, width: 3088, height: 1200, caption: { tr: 'Seattle, 2025', en: 'Seattle, 2025' } },
  astoriaBridge: { src: astoriaBridge, width: 3088, height: 1237, caption: { tr: 'Astoria Bridge, 2025', en: 'Astoria Bridge, 2025' } },
  astoriaRiver: { src: astoriaRiver, width: 3081, height: 1311, caption: { tr: 'Astoria River, 2025', en: 'Astoria River, 2025' } },
  saddleMountain: { src: saddleMountain, width: 1920, height: 793, caption: { tr: 'Saddle Mountain, 2025', en: 'Saddle Mountain, 2025' } },
  oregonCampSite: { src: oregonCampSite, width: 1920, height: 879, caption: { tr: 'Oregon, 2025', en: 'Oregon, 2025' } },
};

export const PROJECT_MEDIA = {
  vardis: {
    video: vardisVideo,
    poster: vardisPoster,
  },
  rag: {
    screenshot: ragScreenshot,
  },
  vera: {
    statusBar: veraStatusBar,
    slides: [
      { src: veraGoals, label: { tr: 'Hedefler', en: 'Goals' } },
      { src: veraInventory, label: { tr: 'Stok', en: 'Inventory' } },
      { src: veraHome, label: { tr: 'Ana Ekran', en: 'Home' } },
      { src: veraAssets, label: { tr: 'Varlıklar', en: 'Assets' } },
      { src: veraInsights, label: { tr: 'Öngörüler', en: 'Insights' } },
    ],
  },
  ieee: {
    pages: [
      { src: ieeeHome, label: { tr: 'Ana Sayfa', en: 'Home' } },
      { src: ieeeEvents, label: { tr: 'Etkinlikler', en: 'Events' } },
      { src: ieeeBlog, label: { tr: 'Blog', en: 'Blog' } },
      { src: ieeeContact, label: { tr: 'İletişim', en: 'Contact' } },
    ],
  },
};
