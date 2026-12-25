import { PHOTOS } from './assets';

export const SITE_COPY = {
  name: 'Ömer Harmankaya',
  location: { tr: 'Ankara · 2026', en: 'Ankara · 2026' },
  nav: {
    overview: { tr: 'Genel Bakış', en: 'Overview' },
    work: { tr: 'İşler', en: 'Work' },
    experience: { tr: 'Deneyim', en: 'Experience' },
    contact: { tr: 'İletişim', en: 'Contact' },
    skipToContent: { tr: 'İçeriğe geç', en: 'Skip to content' },
    menuOpen: { tr: 'Menüyü aç', en: 'Open menu' },
    menuClose: { tr: 'Menüyü kapat', en: 'Close menu' },
    backToWork: { tr: '← Tüm İşler', en: '← All Work' },
    backHome: { tr: '← Ana Sayfa', en: '← Home' },
  },
  hero: {
    degree: {
      tr: 'TED Üniversitesi Endüstri Mühendisliği ve Bilgisayar Mühendisliği çift ana dal öğrencisi.',
      en: 'Double major in Industrial Engineering and Computer Engineering at TED University.',
    },
    overviewLabel: { tr: 'GENEL BAKIŞ / 01', en: 'OVERVIEW / 01' },
    overviewBody: {
      tr: 'Veri işleme, kısıt programlama, makine öğrenmesi ve web geliştirme alanlarında uçtan uca sistemler kurdu. Veri toplama, modelleme ve dağıtım aşamalarını tek başına yürüttüğü projelerin bir bölümü üretim ortamında çalışmaya devam ediyor.',
      en: 'Built end-to-end systems across data processing, constraint programming, machine learning, and web development. On several of these projects, data collection, modelling, and deployment were handled single-handedly; a number remain in production.',
    },
    currentRole: {
      tr: 'Şu an: Junior AI Systems Engineer · SA İnovasyon',
      en: 'Currently: Junior AI Systems Engineer · SA İnovasyon',
    },
    overviewCta: { tr: 'Seçili işler', en: 'Selected work' },
    ledger: [
      {
        label: { tr: 'ŞU AN', en: 'CURRENTLY' },
        value: { tr: 'Junior AI Systems Engineer — SA İnovasyon', en: 'Junior AI Systems Engineer — SA İnovasyon' },
      },
      {
        label: { tr: 'EĞİTİM', en: 'EDUCATION' },
        value: {
          tr: 'TED Üniversitesi · Endüstri & Bilgisayar Müh.',
          en: 'TED University · Industrial & Computer Eng.',
        },
      },
      {
        label: { tr: 'ALANLAR', en: 'FOCUS' },
        value: {
          tr: 'Kısıt Programlama · Makine Öğrenmesi · Yerel AI · Web',
          en: 'Constraint Programming · Machine Learning · Local AI · Web',
        },
      },
    ],
  },
  workSection: {
    heading: { tr: 'Seçili İşler', en: 'Selected Work' },
    allHeading: { tr: 'Tüm İşler', en: 'All Work' },
    allIntro: {
      tr: 'Üretimde çalışan sistemler, veri hatları, arayüz prototipleri ve veritabanı mimarileri — 2025 ile 2026 arasında geliştirilen yedi proje.',
      en: 'Production systems, data pipelines, interface prototypes, and database schemas — seven projects built between 2025 and 2026.',
    },
    viewAll: { tr: 'Tüm İşler (07)', en: 'All Work (07)' },
    viewProject: { tr: 'Projeyi İncele', en: 'View Project' },
  },
  archiveStrip: {
    statement: {
      tr: 'Diğer çalışmalar — ürün, web ve veritabanı projeleri.',
      en: 'Further work — product, web, and database projects.',
    },
    items: [
      { slug: 'project-vera', label: 'Vera Finance' },
      { slug: 'project-ieee', label: 'IEEE TEDU' },
      { slug: 'project-roomerang', label: 'Roomerang' },
      { slug: 'project-hospital', label: 'Hospital DBMS' },
    ],
  },
  experience: {
    heading: { tr: 'Deneyim', en: 'Experience' },
    period: '2025 — 2026',
    items: [
      {
        role: { tr: 'Junior AI Systems Engineer', en: 'Junior AI Systems Engineer' },
        org: { tr: 'SA İnovasyon', en: 'SA İnovasyon' },
        date: { tr: 'Eylül 2026 —', en: 'September 2026 —' },
      },
      {
        role: { tr: 'BT Stajyeri', en: 'IT Intern' },
        org: { tr: 'BOTAŞ', en: 'BOTAŞ' },
        date: { tr: 'Ağustos 2026', en: 'August 2026' },
      },
      {
        role: { tr: 'Planlama Departmanı Stajyeri', en: 'Planning Dept. Intern' },
        org: { tr: 'Akdaş Döküm', en: 'Akdaş Döküm' },
        date: { tr: 'Temmuz 2026', en: 'July 2026' },
      },
      {
        role: { tr: 'Proje Öğrencisi', en: 'Project Student' },
        org: { tr: 'Microsoft Türkiye (Uzaktan)', en: 'Microsoft Turkey (Remote)' },
        date: { tr: 'Haziran 2026', en: 'June 2026' },
      },
      {
        role: { tr: 'Yazılım Geliştirme Stajyeri', en: 'Software Dev Intern' },
        org: { tr: 'Software Persona (Uzaktan)', en: 'Software Persona (Remote)' },
        date: { tr: 'Mayıs 2026', en: 'May 2026' },
      },
      {
        role: { tr: 'Work & Travel', en: 'Work & Travel' },
        org: { tr: 'Oregon, ABD', en: 'Oregon, USA' },
        date: { tr: '2025', en: '2025' },
      },
    ],
  },
  contact: {
    heading: {
      tr: 'Bir proje ya da iş birliği için iletişime geçebilirsiniz.',
      en: 'Get in touch about a project or a collaboration.',
    },
    nameLabel: { tr: 'İsim', en: 'Name' },
    emailLabel: { tr: 'E-posta', en: 'Email' },
    messageLabel: { tr: 'Mesaj', en: 'Message' },
    nameError: { tr: 'Lütfen isminizi yazın.', en: 'Please enter your name.' },
    emailError: {
      tr: 'Geçerli bir e-posta adresi girin (ornek@alan.com).',
      en: 'Enter a valid email address (you@example.com).',
    },
    messageError: { tr: 'Lütfen bir mesaj yazın.', en: 'Please write a message.' },
    submit: { tr: 'Gönder', en: 'Send' },
    sending: { tr: 'Gönderiliyor…', en: 'Sending…' },
    success: { tr: 'Mesajınız iletildi.', en: 'Your message has been sent.' },
    error: {
      tr: 'Mesaj gönderilemedi, lütfen tekrar deneyin.',
      en: "Couldn't send the message — please try again.",
    },
    copied: { tr: 'Kopyalandı', en: 'Copied' },
    email: 'omr.harmankaya@gmail.com',
    links: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/omer-harmankaya/' },
      { label: 'GitHub', href: 'https://github.com/OmerHarmankayaC' },
    ],
  },
  detail: {
    role: { tr: 'ROL', en: 'ROLE' },
    platform: { tr: 'PLATFORM', en: 'PLATFORM' },
    year: { tr: 'YIL', en: 'YEAR' },
    nextProject: { tr: 'SONRAKİ PROJE', en: 'NEXT PROJECT' },
  },
  notFound: {
    code: '404',
    title: { tr: 'Sayfa bulunamadı.', en: 'Page not found.' },
    body: {
      tr: 'Aradığınız adres taşınmış ya da hiç oluşturulmamış olabilir.',
      en: 'The page you requested may have moved or does not exist.',
    },
    cta: { tr: 'Ana sayfaya dön', en: 'Return home' },
  },
};

export const PROJECTS = [
  {
    id: 'vardis',
    slug: 'project-vardis',
    number: '01',
    featured: true,
    title: 'VARDİS',
    category: { tr: 'OPTİMİZASYON · 2026', en: 'OPTIMIZATION · 2026' },
    role: { tr: 'Optimizasyon & Tam Yığın', en: 'Optimization & Full Stack' },
    platform: { tr: 'Web / CP-SAT', en: 'Web / CP-SAT' },
    year: '2026',
    tags: {
      tr: 'OR-Tools CP-SAT · FastAPI · React',
      en: 'OR-Tools CP-SAT · FastAPI · React',
    },
    cardHeadline: {
      tr: 'VARDİS — Kısıt programlamayla haftalık vardiya çizelgeleme',
      en: 'VARDİS — Weekly shift scheduling with constraint programming',
    },
    summary: {
      tr: 'Güvenlik personelinin haftalık vardiya çizelgesini kısıt programlamayla üreten web tabanlı karar destek aracı. Çizelge tam karşılanamadığında açığın nerede olduğunu gösterir.',
      en: 'A web-based decision support tool that generates weekly security shift schedules using constraint programming. Pinpoints coverage gaps whenever demand cannot be fully met.',
    },
    links: [
      { label: { tr: 'Canlı Demo', en: 'Live Demo' }, href: 'https://vardiya.omerharmankaya.com/', primary: true },
      { label: { tr: 'Kaynak Kod', en: 'Source Code' }, href: 'https://github.com/OmerHarmankayaC/Security', primary: false },
    ],
    sections: [
      {
        heading: { tr: 'Problem', en: 'Problem' },
        body: {
          tr: 'Kesintisiz çalışan bir tesiste güvenlik çizelgesi hazırlamak, elle yapıldığında hem uzun sürer hem de kural ihlallerini gözden kaçırır. Yasal çalışma sınırları (günlük tavan, asgari dinlenme, haftalık saat sınırı, yıllık fazla çalışma kotası) ile yük adaleti, gece ve hafta sonu dengesi aynı anda gözetilmek zorundadır. Bu, endüstri mühendisliğinde personel çizelgeleme adıyla bilinen klasik bir yöneylem problemidir.',
          en: 'Preparing security shift rosters manually for a 24/7 facility is both time-consuming and prone to overlooking rule violations. Legal working limits (daily ceilings, mandatory rest periods, weekly hour caps, annual overtime quotas) must be balanced simultaneously against fair workload distribution, night-shift, and weekend equity. This is a classic operations research problem known in industrial engineering as personnel scheduling.',
        },
      },
      {
        heading: { tr: 'Yaklaşım', en: 'Approach' },
        body: {
          tr: 'Problem saat ekseninde kuruldu: yasal sınırlar zorunlu kısıt, adalet ve tercihler ceza puanlı esnek hedef olarak modellendi ve Google OR-Tools CP-SAT ile çözüldü. Çözücü uygulama sunucusundan ayrı bir süreç olarak çalışır, ikisi yalnızca veritabanı üzerinden konuşur. Arayüz React ve TypeScript, servis katmanı FastAPI, veri PostgreSQL üzerinde.',
          en: 'Formulated the problem along an hourly time axis: modelled statutory limits as hard constraints, and equity metrics and preferences as penalized soft objectives, solved using Google OR-Tools CP-SAT. The solver runs as an isolated process decoupled from the application server, communicating solely via the database. Interface in React and TypeScript, service layer in FastAPI, and data on PostgreSQL.',
        },
      },
      {
        heading: { tr: 'Ayırt Edici Nokta', en: 'Key Differentiator' },
        body: {
          tr: 'Araç, talep tam karşılanamadığında "çözüm yok" demez. Açığın hangi gün, hangi saat ve hangi görev noktasında oluştuğunu gösterir; çözüm öncesinde yapısal engelleri ayrıca raporlar. Çizelge üzerinde elle yapılan her değişiklikte hangi kuralın bozulduğunu anında bildirir. Amaç kararı devralmak değil, karar vereni desteklemekti.',
          en: 'The tool does not simply report "no solution" when demand cannot be fully satisfied. Instead, it pinpointed the exact day, hour, and post where gaps occur, while pre-run diagnostic checks flagged structural bottlenecks before solving. With every manual adjustment made on the schedule, it instantly reported which rule had been violated. The objective was not to replace human judgment, but to empower the decision maker.',
        },
      },
      {
        heading: { tr: 'Ölçüm', en: 'Evaluation' },
        body: {
          tr: 'Altı kabul kriteri baştan tanımlandı ve referans donanımda ölçüldü. Kırk personellik bir haftanın ilk uygun çizelgesi 23 saniyede üretiliyor, zorunlu kural ihlali sıfır, elle düzenlemenin doğrulaması 0,23 saniye. Gece saati adaletinde eşik tutturulamadı; ölçüm bunun kadro değil arama süresi kaynaklı olduğunu gösteriyor ve sonuç olduğu gibi yayınlandı.',
          en: 'Defined six acceptance criteria upfront and benchmarked them on reference hardware. Generated the first feasible weekly schedule for a 40-guard staff in 23 seconds with zero hard constraint violations, and validated manual edits in 0.23 seconds. The threshold for night-hour equity was not met; benchmarks indicated this stemmed from search time limits rather than staffing capacity, and the results were published transparently as measured.',
        },
        metrics: [
          { value: { tr: '23 sn', en: '23s' }, label: { tr: 'İlk uygun çizelge (40 personel)', en: 'First feasible roster (40 staff)' }, fill: 76 },
          { value: { tr: '0', en: '0' }, label: { tr: 'Zorunlu kural ihlali', en: 'Hard rule violations' }, fill: 100 },
          { value: { tr: '0,23 sn', en: '0.23s' }, label: { tr: 'Elle düzenleme doğrulaması', en: 'Manual edit validation' }, fill: 94 },
          { value: { tr: '6 / 6', en: '6 / 6' }, label: { tr: 'Ölçülen kabul kriteri', en: 'Acceptance criteria tested' }, fill: 100 },
        ],
      },
      {
        heading: { tr: 'Notlar', en: 'Notes' },
        body: {
          tr: 'Proje bir yaz stajı kapsamında yürütüldü ve tamamen üretilmiş örnek veriyle geliştirildi. Gösterim ortamı salt okunur çalışır, veri her gece yeniden üretilir. Kaynak kod ve dört kanonik doküman (proje tanımı, gereksinim belirtimi, tasarım dokümanı, backlog) açıktır.',
          en: 'Developed during a summer internship using entirely synthetic mock data. The demonstration environment runs read-only, with data regenerated nightly. Source code and four canonical documents (project charter, requirements specification, software design document, backlog) are publicly available.',
        },
      },
    ],
    dividerPhoto: PHOTOS.haystackRock,
    nextSlug: 'project-epias',
  },
  {
    id: 'epias',
    slug: 'project-epias',
    number: '02',
    featured: true,
    title: 'EPİAŞ Dashboard',
    category: { tr: 'VERİ & ML · CANLI', en: 'DATA & ML · LIVE' },
    role: { tr: 'Veri & ML', en: 'Data & ML' },
    platform: { tr: 'Web / API', en: 'Web / API' },
    year: '2026',
    tags: {
      tr: 'LightGBM · FastAPI · Canlı API',
      en: 'LightGBM · FastAPI · Live API',
    },
    cardHeadline: {
      tr: 'EPİAŞ Dashboard — %2,19 MAPE ile saatlik elektrik yük tahmini',
      en: 'EPİAŞ Dashboard — Hourly grid demand forecasting at 2.19% MAPE',
    },
    summary: {
      tr: 'Türkiye elektrik piyasasının saatlik yük verisiyle çalışan talep tahmin sistemini geliştirdi. Veri hattını, LightGBM modellerini ve arayüzü uçtan uca kurdu; %2,19 MAPE ile resmî tahminin altında hata elde etti.',
      en: 'Built a demand forecasting system running on hourly load data from the Turkish electricity market. Developed the pipeline, the LightGBM models, and the interface end to end, reaching 2.19% MAPE — below the error of the official forecast.',
    },
    links: [
      { label: { tr: 'Siteyi Ziyaret Et', en: 'Visit Site' }, href: 'https://loadcast.omerharmankaya.com', primary: true },
    ],
    sections: [
      {
        heading: { tr: 'Amaç', en: 'Objective' },
        body: {
          tr: "EPİAŞ'ın yayımladığı resmî yük tahminini girdi olarak kullanmadan saatlik elektrik talebini bağımsız tahmin eden, sürekli yayında kalan bir sistem kurmak.",
          en: 'To build a continuously live system that forecasts hourly electricity demand independently, without taking the official EPİAŞ load forecast as an input.',
        },
      },
      {
        heading: { tr: 'Yaklaşım', en: 'Approach' },
        body: {
          tr: "Piyasa ve hava durumu verisini saatlik olarak SQLite'a yazan bir Python veri hattı kurdu. Tahmin katmanını LightGBM modelleriyle geliştirdi, sonuçları FastAPI tabanlı bir REST API üzerinden sundu ve Vite/React arayüzle görselleştirdi. Modeli geriye dönük üretilmiş tahminlerle değil ileriye dönük canlı tahminlerle test ederek veri sızıntısı ihtimalini baştan kapattı. Resmî tatiller için geçmişteki benzer günlerle eşleştirilen ayrı bir profil mekanizması tanımladı.",
          en: 'Built a Python pipeline writing market and weather data to SQLite on an hourly schedule. Developed the forecasting layer with LightGBM models, served the results through a FastAPI REST API, and visualised them in a Vite/React frontend. Tested the model on forward-looking live forecasts rather than backfilled ones, ruling out leakage from the start. Defined a separate profile mechanism for public holidays, matched against comparable past days.',
        },
      },
      {
        heading: { tr: 'Sonuç', en: 'Result' },
        body: {
          tr: 'Sistem yayına alındı ve saatlik güncellenmeye devam ediyor. Genel MAPE %2,19 ölçüldü; hafta sonu ve tatil segmentlerinde de resmî tahminin altında hata elde edildi.',
          en: "The system went live and continues to update hourly. Overall MAPE was measured at 2.19%, staying below the official forecast's error in the weekend and holiday segments as well.",
        },
      },
    ],
    dividerPhoto: PHOTOS.seattleSpaceNeedle,
    nextSlug: 'project-rag',
  },
  {
    id: 'rag',
    slug: 'project-rag',
    number: '03',
    featured: true,
    title: 'RAG Assistant',
    category: { tr: 'YAPAY ZEKÂ · YEREL', en: 'LOCAL AI · 2026' },
    role: { tr: 'Yapay Zekâ & Sistem', en: 'AI & System' },
    platform: { tr: 'Web / Local', en: 'Web / Local' },
    year: '2026',
    tags: {
      tr: 'SQLite · Embedding · Yerel LLM',
      en: 'SQLite · Embeddings · Local LLM',
    },
    cardHeadline: {
      tr: 'RAG Assistant — Cihaz dışına çıkmayan yerel doküman soru-cevap sistemi',
      en: 'RAG Assistant — Closed-environment local document Q&A',
    },
    summary: {
      tr: 'Doküman tabanlı bir soru-cevap asistanı geliştirdi. Embedding, vektör arama ve dil modeli katmanlarını yerel makinede çalışacak biçimde kurguladı; belgeler ve sorgular sistem dışına çıkmıyor.',
      en: 'Developed a document-based Q&A assistant. Designed the embedding, vector search, and language model layers to run on the local machine, so that documents and queries never leave the system.',
    },
    links: [
      { label: { tr: 'Siteyi Ziyaret Et', en: 'Visit Site' }, href: 'https://rag.omerharmankaya.com/', primary: true },
    ],
    sections: [
      {
        heading: { tr: 'Amaç', en: 'Objective' },
        body: {
          tr: 'Belgelerin ve sorguların cihaz dışına çıkmadığı, kapalı ortamda çalışabilen bir soru-cevap asistanı kurmak.',
          en: 'To build a Q&A assistant able to run in a closed environment, where neither the documents nor the queries leave the device.',
        },
      },
      {
        heading: { tr: 'Yaklaşım', en: 'Approach' },
        body: {
          tr: "Belgeleri parçalara ayırıp embedding'e dönüştürdü ve SQLite üzerinde sakladı. Sorgu geldiğinde ilgili parçaları seçen vektör arama katmanını kurdu; yanıt üretimini Microsoft Foundry Local üzerinde çalışan bir dil modeline bağladı. Erişim, arama ve üretim katmanlarının tamamını yerelde tutarak dış servis bağımlılığını ortadan kaldırdı.",
          en: 'Chunked the documents, converted them to embeddings, and stored them in SQLite. Built the vector search layer that selects the relevant chunks for a given query, and connected answer generation to a language model running on Microsoft Foundry Local. Kept retrieval, search, and generation entirely local, removing any external service dependency.',
        },
      },
      {
        heading: { tr: 'Sonuç', en: 'Result' },
        body: {
          tr: 'Tek makinede, dışarıya istek göndermeden çalışan bir asistan ortaya çıktı. Bu sayfadaki demo, aynı sistemin kimlik doğrulamalı bir proxy üzerinden dışarı açılmış hâli.',
          en: 'The result was an assistant running on a single machine with no outbound requests. The demo on this page is the same system exposed through an authenticated proxy.',
        },
      },
    ],
    dividerPhoto: PHOTOS.astoriaBridge,
    nextSlug: 'project-vera',
  },
  {
    id: 'vera',
    slug: 'project-vera',
    number: '04',
    featured: false,
    title: 'Vera Finance',
    category: { tr: 'FİNTECH · iOS · 2025', en: 'FINTECH · iOS · 2025' },
    role: { tr: 'Ürün Yönü & Sistem', en: 'Product Direction & System' },
    platform: { tr: 'iOS', en: 'iOS' },
    year: '2025',
    tags: {
      tr: 'Ürün Yönü · Sistem Kurgusu · iOS · App Store',
      en: 'Product Direction · System Design · iOS · App Store',
    },
    cardHeadline: {
      tr: "Vera Finance — App Store'da yayınlanan kişisel finans uygulaması",
      en: 'Vera Finance — Personal finance app published on the App Store',
    },
    summary: {
      tr: "App Store'da yayınlanan kişisel finans uygulamasının ürün yönünü ve sistem kurgusunu yönetti. Fiş fotoğrafından otomatik harcama kaydı, portföy takibi ve bütçe projeksiyonu özelliklerini tanımladı.",
      en: 'Led the product direction and system design of a personal finance app published on the App Store. Defined the automatic expense capture from receipt photos, portfolio tracking, and budget projection features.',
    },
    links: [
      { label: { tr: 'Siteyi Ziyaret Et', en: 'Visit Site' }, href: 'https://vera.staticorbit.dev/', primary: true },
    ],
    sections: [
      {
        heading: { tr: 'Problem', en: 'Problem' },
        body: {
          tr: 'Kişisel finans uygulamalarının çoğu manuel veri girişine dayanır. Giriş zahmetli olduğu için kayıt tutma kısa sürede bırakılır ve uygulamadaki tablo gerçeği yansıtmayı bırakır.',
          en: 'Most personal finance apps rest on manual entry. Because entry is tedious, logging is abandoned within weeks, and the picture inside the app stops matching reality.',
        },
      },
      {
        heading: { tr: 'Yaklaşım', en: 'Approach' },
        body: {
          tr: 'Harcama kaydının fiş fotoğrafından üretilmesini temel akış olarak tanımladı; görüntüden tutar, tarih ve kategori otomatik çıkarılıp bütçeye işleniyor. Bunun üzerine portföy takibi ve bütçe projeksiyonu özelliklerini konumlandırdı. Hedef, harcamayı ay sonunda raporlamak değil, ay bitmeden mevcut durumu göstermekti.',
          en: 'Defined expense capture from a receipt photo as the core flow: the amount, date, and category are extracted automatically and written to the budget. Positioned portfolio tracking and budget projection on top of that. The aim was not to report spending at the end of the month, but to show where things stand before the month is over.',
        },
      },
      {
        heading: { tr: 'Sonuç', en: 'Result' },
        body: {
          tr: "Uygulama App Store'da yayınlandı. Ürün yönünü, özellik önceliklendirmesini ve sistemin genel kurgusunu yönetti; geliştirme ekiple yürütüldü.",
          en: 'The app was published on the App Store. Led the product direction, feature prioritisation, and overall system design; development was carried out with a team.',
        },
      },
    ],
    dividerPhoto: PHOTOS.columbiaRiver,
    nextSlug: 'project-ieee',
  },
  {
    id: 'ieee',
    slug: 'project-ieee',
    number: '05',
    featured: false,
    title: 'IEEE TEDU',
    category: { tr: 'WEB · CANLI · 2026', en: 'WEB · LIVE · 2026' },
    role: { tr: 'Web Geliştirme & Tasarım', en: 'Web Development & Design' },
    platform: { tr: 'Web', en: 'Web' },
    year: '2026',
    tags: {
      tr: 'Çok Sayfalı Web · Blog Altyapısı · Dağıtım',
      en: 'Multi-Page Web · Blog CMS · Deployment',
    },
    cardHeadline: {
      tr: 'IEEE TEDU — Öğrenci kolu için çok sayfalı web ve blog altyapısı',
      en: "IEEE TEDU — Multi-page site and blog for TEDU's IEEE branch",
    },
    summary: {
      tr: 'TED Üniversitesi IEEE öğrenci kolunun web sitesini tasarımdan dağıtıma kadar geliştirdi. Çok sayfalı yapıyı ve teknik bilgi gerektirmeyen bir blog altyapısını kurdu.',
      en: "Built the website for TED University's IEEE student branch from design through deployment. Set up the multi-page structure and a blog that requires no technical knowledge to publish to.",
    },
    links: [
      { label: { tr: 'Siteyi Ziyaret Et', en: 'Visit Site' }, href: 'https://ieee-tedu.vercel.app/', primary: true },
    ],
    sections: [
      {
        heading: { tr: 'Amaç', en: 'Objective' },
        body: {
          tr: 'Öğrenci kolunun etkinlik duyurularını ve yazılarını tek bir yerden yönetebileceği, kurumsal kimlikle uyumlu bir site kurmak.',
          en: "To build a site, consistent with the branch's visual identity, where the student branch could run its event announcements and posts from one place.",
        },
      },
      {
        heading: { tr: 'Yaklaşım', en: 'Approach' },
        body: {
          tr: 'Çok sayfalı ve mobil uyumlu arayüzü tasarladı. İçerik tarafında, teknik bilgi gerektirmeden yazı yayımlanabilen bir blog altyapısı kurdu. Tasarım, geliştirme ve dağıtım süreçlerinin tamamını yürüttü.',
          en: 'Designed the multi-page, mobile-friendly interface. Set up a blog that allows posts to be published without any technical knowledge. Ran the design, development, and deployment process end to end.',
        },
      },
      {
        heading: { tr: 'Sonuç', en: 'Result' },
        body: {
          tr: 'Site yayına alındı; topluluğun duyuru ve içerik akışı bu altyapı üzerinden yürütülüyor.',
          en: "The site went live, and the community's announcements and writing now run through it.",
        },
      },
    ],
    dividerPhoto: PHOTOS.goldenGate,
    nextSlug: 'project-roomerang',
  },
  {
    id: 'roomerang',
    slug: 'project-roomerang',
    number: '06',
    featured: false,
    title: 'Roomerang',
    category: { tr: 'TASARIM & SRS/SDD · 2026', en: 'DESIGN & SRS/SDD · 2026' },
    role: { tr: 'Tasarım & Dokümantasyon', en: 'Design & Documentation' },
    platform: { tr: 'Mobil / Figma', en: 'Mobile / Figma' },
    year: '2026',
    tags: {
      tr: 'Arayüz Prototipi · SRS · SDD · SENG 214',
      en: 'Interface Prototype · SRS · SDD · SENG 214',
    },
    cardHeadline: {
      tr: 'Roomerang — Otel rezervasyon sistemi arayüzü ve teknik dokümantasyon',
      en: 'Roomerang — Hotel reservation interface prototype and SRS/SDD',
    },
    summary: {
      tr: 'Beş kişilik bir ekiple otel rezervasyon sistemi tasarladı. Arayüz tasarımı ile SRS/SDD dokümantasyonunu üstlendi.',
      en: 'Designed a hotel reservation system with a five-person team. Took on the interface design and the SRS/SDD documentation.',
    },
    links: [
      { label: { tr: 'Prototipi Tam Ekran Aç', en: 'Open Prototype Full Screen' }, href: '/roomerang-app/index.html', primary: true },
    ],
    sections: [
      {
        heading: { tr: 'Kapsam', en: 'Scope' },
        body: {
          tr: 'SENG 214 kapsamında beş kişilik bir ekiple tasarlanan otel rezervasyon sistemi. Hedef çalışan bir ürün çıkarmak değil, bir yazılımı gereksinimlerinden arayüzüne kadar eksiksiz tasarlamaktı.',
          en: 'A hotel reservation system designed with a five-person team for SENG 214. The goal was not a shipped product but a complete design of a piece of software, from its requirements to its interface.',
        },
      },
      {
        heading: { tr: 'Rol', en: 'Role' },
        body: {
          tr: "Arayüz tasarımı ve dokümantasyondan sorumlu oldu. Rezervasyon akışını ve ekranları Figma'da tasarladı; ekiple birlikte SRS ve SDD belgelerini hazırladı, gereksinimleri kullanım senaryoları ve tasarım kararlarıyla izlenebilir biçimde ilişkilendirdi.",
          en: 'Was responsible for the interface design and the documentation. Designed the reservation flow and the screens in Figma, and prepared the SRS and SDD documents with the team, tying requirements to use cases and design decisions traceably.',
        },
      },
      {
        heading: { tr: 'Çıktı', en: 'Outcome' },
        body: {
          tr: 'Tam bir arayüz prototipi ve sistemin gereksinimlerini tasarım kararlarına bağlayan iki teknik doküman.',
          en: "A full interface prototype and two technical documents connecting the system's requirements to its design decisions.",
        },
      },
    ],
    dividerPhoto: PHOTOS.saddleMountain,
    nextSlug: 'project-hospital',
  },
  {
    id: 'hospital',
    slug: 'project-hospital',
    number: '07',
    featured: false,
    title: 'Hospital DBMS',
    category: { tr: 'VERİTABANI · 2025', en: 'DATABASE · 2025' },
    role: { tr: 'Veritabanı Tasarımı', en: 'Database Design' },
    platform: { tr: 'SQL · İlişkisel Veritabanı', en: 'SQL · Relational Database' },
    year: '2025',
    tags: {
      tr: 'ER Modeli · İlişkisel Şema · Normalizasyon · SQL',
      en: 'ER Model · Relational Schema · Normalisation · SQL',
    },
    cardHeadline: {
      tr: 'Hospital DBMS — Sekiz tablolu hastane ilişkisel veritabanı şeması',
      en: 'Hospital DBMS — Eight-table relational database schema for a hospital',
    },
    summary: {
      tr: 'Bir hastanenin işleyişini modelleyen ilişkisel veritabanını tasarladı. Şemayı, tabloları ve tablolar arası ilişkileri kurguladı.',
      en: 'Designed the relational database modelling how a hospital runs, including the schema, the tables, and the relations between them.',
    },
    links: [],
    sections: [
      {
        heading: { tr: 'Kapsam', en: 'Scope' },
        body: {
          tr: 'Bir hastanenin hasta, doktor, randevu, bölüm ve tıbbi kayıt verisini tutan ilişkisel veritabanı tasarımı. Grup projesi olarak yürütüldü.',
          en: "A relational database design holding a hospital's patient, doctor, appointment, department, and medical record data. Carried out as a group project.",
        },
      },
      {
        heading: { tr: 'Rol', en: 'Role' },
        body: {
          tr: 'Veri modelini tasarladı: varlıkları, tabloları, alanları ve tablolar arası ilişkileri kurguladı. Normalizasyon ve bütünlük kısıtlarıyla aynı verinin farklı yerlerde çelişmeyeceği bir yapı oluşturdu.',
          en: 'Designed the data model: the entities, tables, fields, and the relations between them. Used normalisation and integrity constraints to build a structure in which the same data cannot contradict itself across the schema.',
        },
      },
      {
        heading: { tr: 'Çıktı', en: 'Outcome' },
        body: {
          tr: 'ER modeli ve ilişkisel şema; randevu çakışması kontrolü, hasta geçmişi ve bölüm bazlı raporlama sorgularını karşılayacak biçimde tasarlandı.',
          en: 'An ER model and a relational schema, designed to answer queries such as appointment conflict checks, patient history, and department-level reporting.',
        },
      },
    ],
    dividerPhoto: PHOTOS.oregonCampSite,
    nextSlug: 'project-vardis',
  },
];

export function getProjectBySlug(slug) {
  return PROJECTS.find((p) => p.slug === slug) || null;
}
