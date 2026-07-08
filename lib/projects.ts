import type { Loc } from "./i18n";

export type Project = {
  id: string;
  name: string;
  emoji: string;
  category: Loc;
  tagline: Loc;
  year: string;
  platforms: string[];
  url?: string;
  github?: string;
  /** Private/internal project — hide external links, show as by-request. */
  private?: boolean;
  /** two tailwind color stops for the accent gradient */
  accent: [string, string];
  problem: Loc;
  solution: Loc;
  architecture: Loc;
  features: Loc[];
  challenges: Loc[];
  roadmap: Loc[];
  metrics: { value: string; label: Loc }[];
  tech: string[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: "kkp",
    name: "Factory Quality Control System",
    emoji: "🏭",
    category: { en: "Factory Automation", tr: "Fabrika Otomasyonu" },
    tagline: {
      en: "Production tracking, defect management and reporting for a cooling-equipment factory.",
      tr: "Bir soğutma ekipmanı fabrikası için üretim takibi, hata yönetimi ve raporlama.",
    },
    year: "2024",
    platforms: ["Web"],
    private: true,
    github: "#",
    accent: ["#6366f1", "#22d3ee"],
    featured: true,
    problem: {
      en: "Quality control on the factory floor relied on paper, memory and scattered spreadsheets. Defects were hard to trace to a root cause, and reporting to management meant hours of manual work.",
      tr: "Fabrika sahasındaki kalite kontrol kâğıda, hafızaya ve dağınık tablolara dayanıyordu. Hataların kök nedenini bulmak zordu ve yönetime raporlama saatlerce manuel iş demekti.",
    },
    solution: {
      en: "A web platform that digitizes the whole quality workflow: production tracking, defect logging with root-cause tagging, and one-click reporting — designed with AI-assisted development to fit the real habits of the floor team.",
      tr: "Tüm kalite akışını dijitalleştiren bir web platformu: üretim takibi, kök-neden etiketli hata kaydı ve tek tıkla raporlama — sahadaki ekibin gerçek alışkanlıklarına uyacak şekilde AI destekli geliştirmeyle tasarlandı.",
    },
    architecture: {
      en: "React SPA front end deployed on Render, talking to a REST API. Role-based views for operators and managers, with a reporting layer that aggregates defects by product, line and cause.",
      tr: "Render üzerinde yayınlanan React SPA ön yüz, bir REST API ile konuşuyor. Operatör ve yöneticiler için rol tabanlı görünümler; hataları ürün, hat ve nedene göre toplayan bir raporlama katmanı.",
    },
    features: [
      { en: "Real-time production & order tracking", tr: "Gerçek zamanlı üretim & sipariş takibi" },
      { en: "Defect logging with root-cause tagging", tr: "Kök-neden etiketli hata kaydı" },
      { en: "Quality reports by product, line & cause", tr: "Ürün, hat & nedene göre kalite raporları" },
      { en: "AI-assisted workflow suggestions", tr: "AI destekli iş akışı önerileri" },
      { en: "Manager dashboards & KPIs", tr: "Yönetici panoları & KPI'lar" },
    ],
    challenges: [
      { en: "Modeling messy real-world defect data into a clean schema", tr: "Karmaşık gerçek dünya hata verisini temiz bir şemaya modellemek" },
      { en: "Keeping the UI usable for non-technical floor staff", tr: "Arayüzü teknik olmayan saha personeli için kullanılabilir tutmak" },
    ],
    roadmap: [
      { en: "Barcode / QR scanning on mobile", tr: "Mobilde barkod / QR okuma" },
      { en: "Predictive defect analytics", tr: "Öngörücü hata analitiği" },
      { en: "Supplier quality scorecards", tr: "Tedarikçi kalite karneleri" },
    ],
    metrics: [
      { value: "100%", label: { en: "Paper eliminated", tr: "Kâğıt ortadan kalktı" } },
      { value: "1-click", label: { en: "Reporting", tr: "Raporlama" } },
      { value: "Live", label: { en: "In production", tr: "Yayında" } },
    ],
    tech: ["React", "TypeScript", "REST API", "Render", "AI-assisted"],
  },
  {
    id: "siparis",
    name: "Order & Packaging Control",
    emoji: "📦",
    category: { en: "Factory Automation", tr: "Fabrika Otomasyonu" },
    tagline: {
      en: "Packaging stock tracking with box, carton and insulation shortage forecasting.",
      tr: "Kutu, koli ve izolasyon eksiği tahminiyle paketleme stok takibi.",
    },
    year: "2024",
    platforms: ["Web"],
    private: true,
    github: "#",
    accent: ["#a855f7", "#6366f1"],
    featured: true,
    problem: {
      en: "Running out of boxes, cartons or insulation stops shipment. Tracking these by feel led to last-minute shortages and rushed, expensive resupply.",
      tr: "Kutu, koli veya izolasyonun bitmesi sevkiyatı durdurur. Bunları tahminle takip etmek son dakika eksiklerine ve pahalı, aceleci teminlere yol açıyordu.",
    },
    solution: {
      en: "A focused tool built directly from my own job: it tracks material stock across Boxes · Cartons · Insulation, ties usage to orders and production, and flags shortages before they bite.",
      tr: "Doğrudan kendi işimden doğan odaklı bir araç: Kutu · Koli · İzolasyon genelinde malzeme stoğunu takip eder, tüketimi sipariş ve üretime bağlar ve eksikleri vurmadan önce işaretler.",
    },
    architecture: {
      en: "React single-page app deployed on Netlify with persistent local state and a clean four-area dashboard: Account, Production & Cleaning, Material Stock and Orders.",
      tr: "Netlify üzerinde yayınlanan, kalıcı yerel durum barındıran React tek sayfa uygulaması; dört alanlı temiz bir pano: Hesap, Üretim & Temizleme, Malzeme Stoku ve Siparişler.",
    },
    features: [
      { en: "Boxes · Cartons · Insulation stock management", tr: "Kutu · Koli · İzolasyon stok yönetimi" },
      { en: "Shortage forecasting & resupply alerts", tr: "Eksik tahmini & tedarik uyarıları" },
      { en: "Order processing & production cleaning flows", tr: "Sipariş işleme & üretim temizleme akışları" },
      { en: "One-tap factory reset & saved states", tr: "Tek dokunuşla fabrika sıfırlama & kayıt" },
      { en: "Reporting on material consumption", tr: "Malzeme tüketimi raporlaması" },
    ],
    challenges: [
      { en: "Turning tacit shop-floor knowledge into rules", tr: "Sözsüz saha bilgisini kurallara dökmek" },
      { en: "Keeping data reliable without a heavy backend", tr: "Ağır bir backend olmadan veriyi güvenilir tutmak" },
    ],
    roadmap: [
      { en: "Multi-user cloud sync", tr: "Çok kullanıcılı bulut senkronizasyonu" },
      { en: "Supplier ordering integration", tr: "Tedarikçi sipariş entegrasyonu" },
      { en: "Consumption trend charts", tr: "Tüketim trend grafikleri" },
    ],
    metrics: [
      { value: "3", label: { en: "Material types tracked", tr: "Takip edilen malzeme türü" } },
      { value: "0", label: { en: "Backend servers to run", tr: "Çalıştırılacak sunucu" } },
      { value: "Live", label: { en: "In daily use", tr: "Günlük kullanımda" } },
    ],
    tech: ["React", "TypeScript", "Netlify", "LocalStorage", "AI-assisted"],
  },
  {
    id: "familyflow",
    name: "FamilyFlow",
    emoji: "💰",
    category: { en: "AI Product · Fintech", tr: "AI Ürün · Fintek" },
    tagline: {
      en: "A shared family finance platform that logs spending automatically from receipts and from voice or text messages sent over WhatsApp.",
      tr: "Fişlerden ve WhatsApp'tan gönderilen sesli/yazılı mesajlardan harcamayı otomatik kaydeden ortak aile finans platformu.",
    },
    year: "2025",
    platforms: ["Web", "iOS"],
    private: true,
    github: "#",
    accent: ["#10b981", "#6366f1"],
    featured: true,
    problem: {
      en: "Household budgeting fails because logging every expense is tedious. Couples lose track of who spent what, and month-end is a guessing game.",
      tr: "Ev bütçesi başarısız olur çünkü her harcamayı kaydetmek zahmetlidir. Çiftler kimin ne harcadığını kaybeder ve ay sonu bir tahmin oyununa döner.",
    },
    solution: {
      en: "FamilyFlow removes the friction: scan a receipt with OCR, or pair the app with WhatsApp and simply send a voice or text message — AI understands it and logs the transaction into a shared family budget with monthly reports and analytics.",
      tr: "FamilyFlow sürtünmeyi kaldırır: OCR ile fiş tarayın ya da uygulamayı WhatsApp ile eşleştirip sesli veya yazılı bir mesaj gönderin — AI mesajı anlar ve işlemi ortak aile bütçesine işler; aylık rapor ve analitik sunar.",
    },
    architecture: {
      en: "React web app + native iOS client on a Firebase backend (Auth, Firestore, Cloud Functions). Receipt OCR and WhatsApp voice/text messages feed an AI understanding & categorization pipeline; shared budgets sync in real time across family members.",
      tr: "Firebase backend (Auth, Firestore, Cloud Functions) üzerinde React web + native iOS istemci. Fiş OCR'ı ve WhatsApp'tan gelen sesli/yazılı mesajlar, bir AI anlama & kategorizasyon hattını besler; ortak bütçeler aile üyeleri arasında gerçek zamanlı senkronize olur.",
    },
    features: [
      { en: "OCR receipt scanning", tr: "OCR ile fiş tarama" },
      { en: "WhatsApp pairing: log spending by voice or text message", tr: "WhatsApp eşleştirme: sesli/yazılı mesajla harcama kaydı" },
      { en: "AI understands the message & categorizes it", tr: "AI mesajı anlar ve kategorize eder" },
      { en: "Shared family budgets", tr: "Ortak aile bütçeleri" },
      { en: "Monthly reports & analytics", tr: "Aylık raporlar & analitik" },
      { en: "Smart notifications", tr: "Akıllı bildirimler" },
    ],
    challenges: [
      { en: "Understanding free-form voice & text messages reliably", tr: "Serbest biçimli sesli/yazılı mesajları güvenilir anlamak" },
      { en: "Accurate AI categorization for Turkish merchants", tr: "Türk işletmeler için isabetli AI kategorizasyonu" },
    ],
    roadmap: [
      { en: "Android release", tr: "Android sürümü" },
      { en: "Budget goals & envelopes", tr: "Bütçe hedefleri & zarf yöntemi" },
      { en: "Bank API integrations", tr: "Banka API entegrasyonları" },
    ],
    metrics: [
      { value: "2", label: { en: "Platforms (Web + iOS)", tr: "Platform (Web + iOS)" } },
      { value: "OCR+AI", label: { en: "Auto-entry", tr: "Otomatik giriş" } },
      { value: "Live", label: { en: "In production", tr: "Yayında" } },
    ],
    tech: ["React", "iOS", "Firebase", "OCR", "OpenAI API", "TypeScript"],
  },
  {
    id: "happymind",
    name: "Happy Mind · Mutlu Zihin",
    emoji: "🧠",
    category: { en: "AI Product · Health", tr: "AI Ürün · Sağlık" },
    tagline: {
      en: "An ACT-based psychology platform with mood tracking, journaling and AI support.",
      tr: "Duygu takibi, günlük ve AI desteği içeren ACT temelli psikoloji platformu.",
    },
    year: "2025",
    platforms: ["Web", "iOS"],
    url: "https://mutlu-zihin-backend.vercel.app/dashboard/",
    github: "#",
    accent: ["#a855f7", "#ec4899"],
    featured: true,
    problem: {
      en: "Mental-health tools are often either clinical and cold or fluffy and shallow. People need structured, evidence-based exercises they'll actually keep using day to day.",
      tr: "Ruh sağlığı araçları çoğu zaman ya klinik ve soğuk ya da yüzeysel olur. İnsanların gerçekten sürdüreceği, yapılandırılmış ve kanıta dayalı egzersizlere ihtiyacı var.",
    },
    solution: {
      en: "Happy Mind delivers ACT (Acceptance & Commitment Therapy) exercises, mood tracking, journaling and daily routines, wrapped in a calm design with AI support and progress visualization to build lasting habits.",
      tr: "Happy Mind; ACT (Kabul ve Kararlılık Terapisi) egzersizleri, duygu takibi, günlük ve günlük rutinleri sakin bir tasarımla sunar; kalıcı alışkanlıklar için AI desteği ve ilerleme görselleştirmesi içerir.",
    },
    architecture: {
      en: "Next.js dashboard on Vercel with a native iOS companion. Structured psychology content, habit tracking and analytics power a personalized daily experience; AI provides supportive, context-aware guidance.",
      tr: "Vercel üzerinde Next.js panosu ve native iOS eşlikçisi. Yapılandırılmış psikoloji içeriği, alışkanlık takibi ve analitik, kişiselleştirilmiş bir günlük deneyimi besler; AI destekleyici ve bağlam-farkında rehberlik sağlar.",
    },
    features: [
      { en: "ACT-based exercises", tr: "ACT temelli egzersizler" },
      { en: "Mood tracking & journaling", tr: "Duygu takibi & günlük" },
      { en: "Daily routines & habit tracking", tr: "Günlük rutinler & alışkanlık takibi" },
      { en: "Mental-health analytics & progress", tr: "Ruh sağlığı analitiği & ilerleme" },
      { en: "AI-supported guidance", tr: "AI destekli rehberlik" },
      { en: "Psychological education library", tr: "Psikolojik eğitim kütüphanesi" },
    ],
    challenges: [
      { en: "Translating clinical ACT concepts into gentle UX", tr: "Klinik ACT kavramlarını nazik bir deneyime çevirmek" },
      { en: "Keeping AI supportive and safe, never diagnostic", tr: "AI'yı destekleyici ve güvenli tutmak, asla tanı koydurmamak" },
    ],
    roadmap: [
      { en: "Android release", tr: "Android sürümü" },
      { en: "Therapist-shareable reports", tr: "Terapistle paylaşılabilir raporlar" },
      { en: "Guided audio sessions", tr: "Rehberli sesli seanslar" },
    ],
    metrics: [
      { value: "ACT", label: { en: "Evidence-based method", tr: "Kanıta dayalı yöntem" } },
      { value: "2", label: { en: "Platforms (Web + iOS)", tr: "Platform (Web + iOS)" } },
      { value: "Live", label: { en: "In production", tr: "Yayında" } },
    ],
    tech: ["Next.js", "iOS", "Vercel", "TypeScript", "OpenAI API"],
  },
  {
    id: "matchreminder",
    name: "Match Reminder · Sports TV Guide",
    emoji: "⚽",
    category: { en: "Mobile App", tr: "Mobil Uygulama" },
    tagline: {
      en: "Never miss a match — schedules, the right TV channel, and smart reminders across time zones.",
      tr: "Bir maçı bile kaçırma — fikstür, doğru TV kanalı ve saat dilimine duyarlı akıllı hatırlatıcılar.",
    },
    year: "2025",
    platforms: ["iOS", "Android"],
    github: "#",
    accent: ["#22c55e", "#0ea5e9"],
    problem: {
      en: "Fans constantly ask two questions: when is the match, and which channel is it on? Answers are scattered, wrong across time zones, and easy to forget.",
      tr: "Taraftarlar sürekli iki şey sorar: maç ne zaman ve hangi kanalda? Cevaplar dağınık, saat dilimlerinde hatalı ve unutması kolaydır.",
    },
    solution: {
      en: "A sports TV guide that answers both instantly: accurate schedules, the correct broadcasting channel, and reminders that respect the user's time zone — with favorites and live tracking for the teams you care about.",
      tr: "Her ikisini de anında yanıtlayan bir spor TV rehberi: isabetli fikstür, doğru yayın kanalı ve kullanıcının saat dilimine saygılı hatırlatıcılar — önem verdiğiniz takımlar için favoriler ve canlı takip.",
    },
    architecture: {
      en: "React Native app (iOS + Android) built with Expo, backed by a sports-data pipeline. Local notifications drive reminders; a channel-finder maps fixtures to broadcasters, with AI assistance for natural-language queries.",
      tr: "Expo ile geliştirilen React Native uygulaması (iOS + Android), bir spor-verisi hattıyla desteklenir. Yerel bildirimler hatırlatıcıları çalıştırır; bir kanal bulucu fikstürleri yayıncılara eşler, doğal dil sorguları için AI desteği sunar.",
    },
    features: [
      { en: "Sports schedules & fixtures", tr: "Spor fikstürleri & programı" },
      { en: "TV channel finder", tr: "TV kanalı bulucu" },
      { en: "Time-zone aware notifications", tr: "Saat dilimine duyarlı bildirimler" },
      { en: "International leagues", tr: "Uluslararası ligler" },
      { en: "Favorites & live match tracking", tr: "Favoriler & canlı maç takibi" },
      { en: "AI assistant for match questions", tr: "Maç soruları için AI asistan" },
    ],
    challenges: [
      { en: "Keeping fixture & channel data accurate per region", tr: "Fikstür & kanal verisini bölgeye göre doğru tutmak" },
      { en: "Reliable notifications across iOS & Android", tr: "iOS & Android'de güvenilir bildirimler" },
    ],
    roadmap: [
      { en: "Widgets & live activities", tr: "Widget'lar & canlı etkinlikler" },
      { en: "More sports & leagues", tr: "Daha fazla spor & lig" },
      { en: "Personalized match feed", tr: "Kişiselleştirilmiş maç akışı" },
    ],
    metrics: [
      { value: "2", label: { en: "Platforms (iOS + Android)", tr: "Platform (iOS + Android)" } },
      { value: "TZ", label: { en: "Time-zone smart", tr: "Saat dilimi akıllı" } },
      { value: "AI", label: { en: "Built-in assistant", tr: "Yerleşik asistan" } },
    ],
    tech: ["React Native", "Expo", "iOS", "Android", "Sports Data API", "AI"],
  },
  {
    id: "tasbeeh",
    name: "Vocal Tasbeeh · Dhikr Counter",
    emoji: "📿",
    category: { en: "Mobile App", tr: "Mobil Uygulama" },
    tagline: {
      en: "Hands-free dhikr counting through voice recognition, with goals, stats and a calm Islamic design.",
      tr: "Ses tanıma ile eller serbest zikir sayımı; hedefler, istatistikler ve sakin bir İslami tasarım.",
    },
    year: "2025",
    platforms: ["iOS", "Android"],
    github: "#",
    accent: ["#0d9488", "#65a30d"],
    problem: {
      en: "Traditional dhikr counting occupies your hands and attention. Digital counters still need a tap for every repetition, breaking focus.",
      tr: "Geleneksel zikir sayımı ellerinizi ve dikkatinizi meşgul eder. Dijital sayaçlar bile her tekrar için dokunuş ister ve odağı bozar.",
    },
    solution: {
      en: "Vocal Tasbeeh counts by listening: say the dhikr and it increments hands-free. Daily goals, statistics and history keep you consistent, in a distraction-free Islamic design with accessibility and background counting.",
      tr: "Vocal Tasbeeh dinleyerek sayar: zikri söyleyin, eller serbest artar. Günlük hedefler, istatistikler ve geçmiş sizi istikrarlı tutar; erişilebilirlik ve arka planda sayım içeren, dikkat dağıtmayan bir İslami tasarımda.",
    },
    architecture: {
      en: "React Native app (iOS + Android) using on-device speech recognition for hands-free counting, local persistence for history and goals, and background-safe counting so a session survives screen lock.",
      tr: "Eller serbest sayım için cihaz-içi ses tanıma kullanan React Native uygulaması (iOS + Android); geçmiş ve hedefler için yerel kalıcılık ve ekran kilidinde de süren arka plan-güvenli sayım.",
    },
    features: [
      { en: "Voice-recognition dhikr counting", tr: "Ses tanımalı zikir sayımı" },
      { en: "Hands-free operation", tr: "Eller serbest kullanım" },
      { en: "Daily goals & statistics", tr: "Günlük hedefler & istatistikler" },
      { en: "History & progress", tr: "Geçmiş & ilerleme" },
      { en: "Background counting", tr: "Arka planda sayım" },
      { en: "Accessible Islamic design", tr: "Erişilebilir İslami tasarım" },
    ],
    challenges: [
      { en: "Accurate voice detection in noisy settings", tr: "Gürültülü ortamda isabetli ses algılama" },
      { en: "Battery-friendly background listening", tr: "Batarya dostu arka plan dinleme" },
    ],
    roadmap: [
      { en: "Multiple dhikr sets & tasbih presets", tr: "Çoklu zikir setleri & tesbih ön ayarları" },
      { en: "Apple Watch companion", tr: "Apple Watch eşlikçisi" },
      { en: "Community goals", tr: "Topluluk hedefleri" },
    ],
    metrics: [
      { value: "Voice", label: { en: "Hands-free", tr: "Eller serbest" } },
      { value: "2", label: { en: "Platforms (iOS + Android)", tr: "Platform (iOS + Android)" } },
      { value: "A11y", label: { en: "Accessibility first", tr: "Önce erişilebilirlik" } },
    ],
    tech: ["React Native", "Speech Recognition", "iOS", "Android", "Expo"],
  },
  {
    id: "snoutgram",
    name: "Snoutgram",
    emoji: "🐾",
    category: { en: "Product · Social", tr: "Ürün · Sosyal" },
    tagline: {
      en: "A social home for pets — profiles, moments and a community built around the animals we love.",
      tr: "Evcil hayvanlar için sosyal bir yuva — profiller, anlar ve sevdiğimiz hayvanlar etrafında bir topluluk.",
    },
    year: "2025",
    platforms: ["Mobile"],
    github: "#",
    accent: ["#f59e0b", "#ec4899"],
    problem: {
      en: "Pet lovers scatter their animals' photos and milestones across general social apps that were never built for them.",
      tr: "Hayvanseverler, evcil hayvanlarının fotoğraflarını ve anılarını, onlar için tasarlanmamış genel sosyal uygulamalara dağıtır.",
    },
    solution: {
      en: "Snoutgram gives every pet its own profile and feed: share moments, follow other animals and grow a warm community — a focused, delightful product experience shaped by AI-assisted development.",
      tr: "Snoutgram her evcil hayvana kendi profilini ve akışını verir: anları paylaşın, başka hayvanları takip edin ve sıcak bir topluluk büyütün — AI destekli geliştirmeyle şekillenen odaklı, keyifli bir ürün deneyimi.",
    },
    architecture: {
      en: "Mobile-first social app with pet profiles, a media feed and social graph. Cloud backend for auth, storage and feeds; designed to feel playful yet fast.",
      tr: "Evcil hayvan profilleri, medya akışı ve sosyal grafik içeren mobil-öncelikli sosyal uygulama. Kimlik, depolama ve akış için bulut backend; eğlenceli ama hızlı hissettirecek şekilde tasarlandı.",
    },
    features: [
      { en: "Dedicated pet profiles", tr: "Evcil hayvana özel profiller" },
      { en: "Photo & moment sharing", tr: "Fotoğraf & an paylaşımı" },
      { en: "Follow & discover pets", tr: "Takip et & hayvan keşfet" },
      { en: "Community feed", tr: "Topluluk akışı" },
      { en: "Playful, focused design", tr: "Eğlenceli, odaklı tasarım" },
    ],
    challenges: [
      { en: "Designing a social graph around pets, not people", tr: "Sosyal grafiği insanlar yerine hayvanlar etrafında kurmak" },
      { en: "Keeping the feed fresh and moderated", tr: "Akışı taze ve denetimli tutmak" },
    ],
    roadmap: [
      { en: "Public beta launch", tr: "Herkese açık beta lansmanı" },
      { en: "Breed & vet directories", tr: "Cins & veteriner rehberleri" },
      { en: "Adoption spotlights", tr: "Sahiplendirme vitrinleri" },
    ],
    metrics: [
      { value: "Beta", label: { en: "Stage", tr: "Aşama" } },
      { value: "Social", label: { en: "Product type", tr: "Ürün tipi" } },
      { value: "AI", label: { en: "AI-built", tr: "AI ile yapıldı" } },
    ],
    tech: ["React Native", "Firebase", "AI-assisted", "Cloud Storage"],
  },
];

/* ------------------------------------------------------------------ */
/*  AI BUILDER — technology grid                                       */
/* ------------------------------------------------------------------ */

export const aiStack: { name: string; group: string }[] = [
  { name: "Claude", group: "AI" },
  { name: "ChatGPT", group: "AI" },
  { name: "OpenAI API", group: "AI" },
  { name: "Gemini API", group: "AI" },
  { name: "Groq API", group: "AI" },
  { name: "React", group: "Frontend" },
  { name: "Next.js", group: "Frontend" },
  { name: "TypeScript", group: "Frontend" },
  { name: "React Native", group: "Mobile" },
  { name: "Expo", group: "Mobile" },
  { name: "Firebase", group: "Backend" },
  { name: "Supabase", group: "Backend" },
  { name: "Vercel", group: "Infra" },
  { name: "Render", group: "Infra" },
  { name: "Netlify", group: "Infra" },
];
