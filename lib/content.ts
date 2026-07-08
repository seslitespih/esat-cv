import type { Loc } from "./i18n";

/* ------------------------------------------------------------------ */
/*  PROFILE                                                            */
/* ------------------------------------------------------------------ */

export const profile = {
  name: "Muhammet Esat Sağlam",
  initials: "ES",
  roles: [
    { en: "Quality Control Manager", tr: "Kalite Kontrol Yöneticisi" },
    { en: "Chinese (Mandarin) Interpreter", tr: "Çince (Mandarin) Tercüman" },
    { en: "Multilingual Specialist", tr: "Çok Dilli Uzman" },
    { en: "AI-Assisted Software Builder", tr: "AI Destekli Yazılım Geliştirici" },
  ] as Loc[],
  headline: {
    en: "Quality Control Manager and Chinese interpreter who also builds practical software with AI.",
    tr: "Kalite Kontrol Yöneticisi ve Çince tercüman; ayrıca AI ile pratik yazılımlar geliştiriyorum.",
  } as Loc,
  location: { en: "Babaeski, Kırklareli", tr: "Babaeski, Kırklareli" } as Loc,
  birth: "16.01.1996 · Kırklareli",
  email: "esatsaglam@hotmail.com.tr",
  phone: "+90 547 123 19 96",
  available: {
    en: "Open to international & remote roles",
    tr: "Uluslararası & uzaktan rollere açık",
  } as Loc,
};

export const heroStats: { value: string; label: Loc; top?: Loc }[] = [
  { value: "5", label: { en: "Languages spoken", tr: "Konuşulan dil" } },
  { value: "6+", label: { en: "Years of experience", tr: "Yıl deneyim" } },
  { value: "7", label: { en: "Products shipped", tr: "Yayınlanan ürün" } },
  {
    value: "3.31",
    top: { en: "Istanbul University", tr: "İstanbul Üniversitesi" },
    label: { en: "GPA · Honor student", tr: "GPA · Onur öğrencisi" },
  },
];

/* ------------------------------------------------------------------ */
/*  ABOUT / SUMMARY                                                    */
/* ------------------------------------------------------------------ */

export const about: { title: Loc; body: Loc }[] = [
  {
    title: { en: "A linguist by training", tr: "Eğitimiyle bir dil insanı" },
    body: {
      en: "I graduated with honors in Chinese Language & Literature from Istanbul University, after two preparatory years of Kyrgyz and Chinese at Manas University in Kyrgyzstan. Language was never just a subject for me — it became the bridge between cultures, factories and businesses.",
      tr: "İstanbul Üniversitesi Çin Dili ve Edebiyatı bölümünden onur derecesiyle mezun oldum; öncesinde Kırgızistan Manas Üniversitesi'nde iki yıl Kırgızca ve Çince hazırlık okudum. Dil benim için hiçbir zaman sadece bir ders olmadı — kültürler, fabrikalar ve işletmeler arasında bir köprüye dönüştü.",
    },
  },
  {
    title: { en: "An operator on the factory floor", tr: "Fabrika sahasında bir operatör" },
    body: {
      en: "As a Quality Control Manager I run day-to-day quality, packaging and shipment operations end to end — from stock control and defect tracking to loading and dispatch. When machines fail, I coordinate directly with Chinese engineers to source parts, molds and technical drawings that aren't available locally.",
      tr: "Kalite Kontrol Yöneticisi olarak kalite, paketleme ve sevkiyat operasyonlarını uçtan uca yönetiyorum — stok kontrolü ve hata takibinden yükleme ve sevkiyata kadar. Makineler arıza yaptığında, Türkiye'de bulunmayan parça, kalıp ve teknik çizimleri temin etmek için doğrudan Çinli mühendislerle koordinasyon kuruyorum.",
    },
  },
  {
    title: { en: "A builder with AI", tr: "AI ile üreten biri" },
    body: {
      en: "I build real software with AI-assisted development. From factory quality systems and order-control tools to personal-finance and psychology apps on web and iOS, I rapidly prototype, ship and improve products that solve concrete business problems.",
      tr: "AI destekli geliştirme ile gerçek yazılımlar üretiyorum. Fabrika kalite sistemlerinden ve sipariş kontrol araçlarından, web ve iOS üzerinde kişisel finans ve psikoloji uygulamalarına kadar; somut iş problemlerini çözen ürünleri hızla prototipliyor, yayınlıyor ve geliştiriyorum.",
    },
  },
  {
    title: { en: "Comfortable across cultures", tr: "Kültürler arası rahat" },
    body: {
      en: "Having lived and worked in Kyrgyzstan and Taiwan, I adapt quickly to different business cultures and multicultural teams. I take active ownership of process improvement and of keeping teams aligned and motivated.",
      tr: "Kırgızistan ve Tayvan'da yaşayıp çalışmış biri olarak farklı iş kültürlerine ve çok kültürlü ekiplere hızla uyum sağlıyorum. Süreç iyileştirmede ve ekipleri hizada ve motive tutmada aktif sorumluluk alıyorum.",
    },
  },
];

export const summary: Loc = {
  en: "Honor graduate of Istanbul University in Chinese Language & Literature, with additional associate degrees in Foreign Trade and Civil Aviation Management. A versatile professional fluent in five languages — including Chinese, English and Kyrgyz — with broad experience in international business. My skill set spans quality control, production coordination and shipment management through to Chinese simultaneous interpretation and export organization. Overseas experience in Kyrgyzstan and Taiwan lets me adapt fast to different business cultures, while I take active ownership of improving operational processes and running teams efficiently. Alongside this, I use AI-assisted system development to build practical software that solves operational problems for factories and companies — and I also create iOS and Android apps designed to add value to people's everyday lives.",
  tr: "İstanbul Üniversitesi Çin Dili ve Edebiyatı onur öğrencisi mezunu; ayrıca Dış Ticaret ve Sivil Havacılık İşletmeciliği ön lisans derecelerine sahip. Çince, İngilizce ve Kırgızca dahil beş dil bilen, uluslararası iş ortamlarında geniş deneyime sahip çok yönlü bir profesyonelim. Yetkinlik alanım; kalite kontrol, üretim koordinasyonu ve sevkiyat yönetiminden Çince simültane tercümanlığa ve ihracat organizasyonuna uzanıyor. Kırgızistan ve Tayvan'daki yurt dışı deneyimim farklı iş kültürlerine hızla uyum sağlamamı sağlarken, operasyonel süreçlerin iyileştirilmesinde ve ekiplerin verimli yönetiminde aktif sorumluluk alıyorum. Bunların yanında AI destekli sistem geliştirme ile fabrika ve firmaların operasyonel problemlerini çözen pratik yazılım sistemleri kuruyorum. Bunun haricinde iOS ve Android'de insanların hayatına katkı sunabilecek uygulamalar oluşturuyorum.",
};

/* ------------------------------------------------------------------ */
/*  EXPERIENCE                                                         */
/* ------------------------------------------------------------------ */

export type Experience = {
  role: Loc;
  company: string;
  period: Loc;
  location: Loc;
  current?: boolean;
  summary: Loc;
  points: Loc[];
  tags: string[];
};

export const experiences: Experience[] = [
  {
    role: { en: "Quality Control Manager", tr: "Kalite Kontrol Yöneticisi" },
    company: "Akgün Soğutma",
    period: { en: "2023 — Present", tr: "2023 — Günümüz" },
    location: { en: "Türkiye", tr: "Türkiye" },
    current: true,
    summary: {
      en: "Own quality, packaging and shipment operations end to end, and act as the bridge to the company's Chinese partners, engineers and suppliers.",
      tr: "Kalite, paketleme ve sevkiyat operasyonlarını uçtan uca yönetiyor; şirketin Çinli ortakları, mühendisleri ve tedarikçileriyle köprü görevi görüyorum.",
    },
    points: [
      {
        en: "Plan the daily workflow of quality control and packaging; manage team organization and order tracking end to end.",
        tr: "Kalite kontrol ve paketleme süreçlerinde günlük iş akışını planlıyor; ekip organizasyonunu ve sipariş takibini uçtan uca yönetiyorum.",
      },
      {
        en: "Run stock control of packaging materials (boxes, cartons, insulation, labels); anticipate shortages and coordinate resupply.",
        tr: "Paketleme malzemelerinin (kutu, koli, izolasyon, etiket) stok kontrolünü yapıyor; eksiklikleri önceden tespit edip koordineli şekilde temin ediyorum.",
      },
      {
        en: "Manage shipment organization — coordinating vehicle planning, loading and waybill creation and keeping everyone informed at every step until the product leaves the factory.",
        tr: "Sevkiyat organizasyonunu yönetiyorum: araç planlaması, yükleme ve irsaliye oluşturma dahil ürünün fabrikadan çıkışına kadar tüm adımlara bilgi vererek organizasyonu yönetiyorum.",
      },
      {
        en: "Log defective products flagged by my quality-control team into the system; investigate the root cause and resolve it myself or with support from colleagues in China, organizing the corrective process when needed.",
        tr: "Kalite kontrol ekibimin fark ettiği hatalı ürünleri tespit edip sisteme işliyor; problem kaynağını araştırarak çözümü kendim ya da Çin'deki arkadaşlardan destek alarak netleştiriyor ve gerektiğinde düzeltme sürecini organize ediyorum.",
      },
      {
        en: "On machine faults, communicate directly with Chinese engineers to speed up resolution and source parts, molds and technical drawings from China.",
        tr: "Makine arızalarında Çinli mühendislerle iletişim kurarak çözümü hızlandırıyor; Türkiye'de bulunamayan parça, kalıp ve teknik çizimlerin Çin'den teminini koordine ediyorum.",
      },
      {
        en: "Handle all communication with Chinese managers, staff, suppliers and guests — welcoming, meeting interpretation, factory tours and transport.",
        tr: "Çinli yönetici, çalışan, tedarikçi ve misafirlerle tüm iletişimi yönetiyorum — karşılama, toplantı çevirisi, fabrika gezisi ve ulaşım organizasyonu.",
      },
      {
        en: "Support Chinese staff with payroll, travel and on-site adaptation; keep the QC and packaging team's daily order, motivation and cohesion.",
        tr: "Çinli çalışanların maaş, geliş-gidiş ve fabrika içi uyum süreçlerine destek veriyor; kalite kontrol ve paketleme ekibinin günlük düzenini, motivasyonunu ve uyumunu gözetiyorum.",
      },
    ],
    tags: ["Quality Management", "Shipment & Logistics", "Chinese Interpretation", "Supplier Coordination", "Team Leadership"],
  },
  {
    role: { en: "Cross-border E-commerce Seller", tr: "Yurt Dışı Satış — E-Ticaret" },
    company: "Etsy",
    period: { en: "Jan 2023 — Mar 2023", tr: "Ocak 2023 — Mart 2023" },
    location: { en: "Remote", tr: "Uzaktan" },
    summary: {
      en: "Independently ran a cross-border retail business selling Turkish handmade ceramics to the US and Canada through Etsy.",
      tr: "Türk el yapımı seramik ürünlerini Etsy üzerinden ABD ve Kanada'ya sattığım sınır ötesi perakende işini bağımsız olarak yürüttüm.",
    },
    points: [
      {
        en: "Sold Turkish handmade ceramics — bowls, mugs and decorative pieces — to buyers across the US and Canada.",
        tr: "Türk el yapımı seramik ürünlerini (kâse, kupa ve dekoratif parçalar) ABD ve Kanada'daki alıcılara sattım.",
      },
      {
        en: "Ran the whole pipeline solo: product listings and SEO, photography, pricing and international shipping.",
        tr: "Tüm süreci tek başıma yönettim: ürün listeleme ve SEO, fotoğraf, fiyatlandırma ve uluslararası kargo.",
      },
      {
        en: "Handled customer communication and after-sales in English, keeping ratings high with overseas buyers.",
        tr: "Müşteri iletişimi ve satış sonrası desteği İngilizce yürüttüm; yurt dışı alıcılarla puanları yüksek tuttum.",
      },
    ],
    tags: ["E-commerce", "Turkish Ceramics", "Export", "Customer Communication"],
  },
  {
    role: { en: "Sales & Marketing Specialist", tr: "Satış ve Pazarlama Uzmanı" },
    company: "Ayyıldız Dokuma Kumaş",
    period: { en: "Sep 2020 — Aug 2022", tr: "Eylül 2020 — Ağustos 2022" },
    location: { en: "Istanbul, Türkiye", tr: "İstanbul, Türkiye" },
    summary: {
      en: "Coordinated marketing, sales, production tracking and export across international accounts.",
      tr: "Uluslararası müşteriler genelinde pazarlama, satış, üretim takibi ve ihracatı koordine ettim.",
    },
    points: [
      {
        en: "Handled face-to-face and email communication with companies in Spain, South Korea, Tunisia, the UK and the USA.",
        tr: "İspanya, Güney Kore, Tunus, İngiltere ve ABD firmalarıyla yüz yüze ve e-posta ile müşteri iletişimi yürüttüm.",
      },
      {
        en: "Coordinated marketing, sales, production tracking, production planning and export operations together.",
        tr: "Pazarlama, satış, üretim takibi, üretim planlama ve ihracat organizasyonlarını koordineli biçimde yönettim.",
      },
      {
        en: "Kept multiple departments in sync simultaneously — from order stage through completed shipment.",
        tr: "Sipariş aşamasından sevkiyat tamamlanana dek birden fazla departmanla eş zamanlı koordinasyon sağladım.",
      },
      {
        en: "Provided Chinese–Turkish written and verbal interpretation support when needed.",
        tr: "Gerektiğinde Çince–Türkçe yazılı ve sözlü tercümanlık desteği sundum.",
      },
    ],
    tags: ["International Sales", "Export Organization", "Production Planning", "Interpretation"],
  },
  {
    role: { en: "Chinese Simultaneous Interpreter", tr: "Çince Simültane Tercüman" },
    company: "Ayyıldız Dokuma Kumaş",
    period: { en: "Feb 2020 — Aug 2020", tr: "Şubat 2020 — Ağustos 2020" },
    location: { en: "Çerkezköy, Tekirdağ", tr: "Çerkezköy, Tekirdağ" },
    summary: {
      en: "Interpreted for Chinese engineers installing textile machinery for five months.",
      tr: "Tekstil makinelerini kuran Çinli mühendislere beş ay boyunca tercümanlık yaptım.",
    },
    points: [
      {
        en: "Delivered simultaneous interpretation for Chinese engineers over five months, completing installation of all machinery successfully.",
        tr: "Çin'den gelen tekstil makinelerinin kurulumu için gelen mühendislere 5 ay simültane tercümanlık yaparak tüm cihazların kurulumunu başarıyla tamamladık.",
      },
    ],
    tags: ["Simultaneous Interpretation", "Technical Chinese", "Machinery Installation"],
  },
  {
    role: { en: "Receptionist", tr: "Resepsiyonist" },
    company: "Yellow House Hotel",
    period: { en: "Jul 2020 — Aug 2020", tr: "Temmuz 2020 — Ağustos 2020" },
    location: { en: "Taitung & Hengchun, Taiwan", tr: "Taitung & Hengchun, Tayvan" },
    summary: {
      en: "Spent a summer in Taiwan to sharpen my Chinese while running front-desk operations.",
      tr: "Çincemi geliştirmek için yazı Tayvan'da geçirdim; resepsiyon süreçlerini yürüttüm.",
    },
    points: [
      {
        en: "During a summer break at university, ran hotel reservations, guest welcome and customer-satisfaction processes in both English and Chinese.",
        tr: "Üniversite yaz döneminde otel rezervasyonu, misafir karşılama ve müşteri memnuniyeti süreçlerini İngilizce ve Çince yürüttüm.",
      },
    ],
    tags: ["Hospitality", "Chinese Immersion", "Guest Relations"],
  },
  {
    role: { en: "Private Chinese Tutor", tr: "Çince Özel Ders Öğretmeni" },
    company: "Freelance",
    period: { en: "Apr 2017 — Oct 2021", tr: "Nisan 2017 — Ekim 2021" },
    location: { en: "Istanbul, Türkiye", tr: "İstanbul, Türkiye" },
    summary: {
      en: "Taught Chinese to children and adults, in person and online.",
      tr: "Çocuk ve yetişkinlere yüz yüze ve çevrimiçi Çince dersleri verdim.",
    },
    points: [
      {
        en: "Delivered lessons in person and online; managed lesson planning, goal-setting and student progress tracking.",
        tr: "Yüz yüze ve çevrimiçi ders verdim; ders planlaması, hedef belirleme ve öğrenci gelişim takibini yönettim.",
      },
    ],
    tags: ["Teaching", "Curriculum Design", "Mandarin"],
  },
];

/* ------------------------------------------------------------------ */
/*  SKILLS                                                             */
/* ------------------------------------------------------------------ */

export type SkillGroup = { title: Loc; items: Loc[] };

export const skillGroups: SkillGroup[] = [
  {
    title: { en: "Operations & Quality", tr: "Operasyon & Kalite" },
    items: [
      { en: "Quality management & process optimization", tr: "Kalite yönetimi & süreç optimizasyonu" },
      { en: "Stock tracking & supply coordination", tr: "Stok takibi & tedarik koordinasyonu" },
      { en: "Shipment & logistics management", tr: "Sevkiyat & lojistik yönetimi" },
      { en: "Production coordination & planning", tr: "Üretim koordinasyonu & planlama" },
    ],
  },
  {
    title: { en: "Language & Communication", tr: "Dil & İletişim" },
    items: [
      { en: "Chinese simultaneous & consecutive interpretation", tr: "Çince simültane & ardıl tercümanlık" },
      { en: "International customer communication", tr: "Uluslararası müşteri iletişimi" },
      { en: "Export organization", tr: "İhracat organizasyonu" },
      { en: "Language teaching & lesson planning", tr: "Dil öğretimi & ders planlaması" },
    ],
  },
  {
    title: { en: "Software & AI", tr: "Yazılım & AI" },
    items: [
      { en: "AI-assisted software & system development", tr: "AI destekli yazılım & sistem geliştirme" },
      { en: "Web, iOS and Android app development", tr: "Web, iOS ve Android uygulama geliştirme" },
      { en: "Automating operational workflows", tr: "Operasyonel iş akışlarını otomatikleştirme" },
      { en: "E-commerce management", tr: "E-ticaret yönetimi" },
    ],
  },
  {
    title: { en: "Personal Strengths", tr: "Kişisel Özellikler" },
    items: [
      { en: "Team-oriented leadership", tr: "Takım odaklı liderlik" },
      { en: "Solution-focused, analytical thinking", tr: "Çözüm odaklı, analitik düşünce" },
      { en: "Strong communication & persuasion", tr: "Güçlü iletişim & ikna kabiliyeti" },
      { en: "Fast adaptation to multicultural teams", tr: "Çok kültürlü ekiplere hızlı uyum" },
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  LANGUAGES                                                          */
/* ------------------------------------------------------------------ */

export type Language = {
  name: Loc;
  level: Loc;
  value: number; // 0-100
  flag: string;
  note?: Loc;
};

export const languages: Language[] = [
  {
    name: { en: "Turkish", tr: "Türkçe" },
    level: { en: "Native", tr: "Anadil" },
    value: 100,
    flag: "🇹🇷",
  },
  {
    name: { en: "Chinese (Mandarin)", tr: "Çince (Mandarin)" },
    level: { en: "Advanced · HSK 4 · HSKK", tr: "İleri · HSK 4 · HSKK" },
    value: 90,
    flag: "🇨🇳",
    note: { en: "Simultaneous interpreter", tr: "Simültane tercüman" },
  },
  {
    name: { en: "English", tr: "İngilizce" },
    level: { en: "Advanced", tr: "İleri Seviye" },
    value: 88,
    flag: "🇬🇧",
  },
  {
    name: { en: "Kyrgyz", tr: "Kırgızca" },
    level: { en: "Advanced", tr: "İleri Seviye" },
    value: 85,
    flag: "🇰🇬",
  },
  {
    name: { en: "Russian", tr: "Rusça" },
    level: { en: "Beginner", tr: "Başlangıç" },
    value: 35,
    flag: "🇷🇺",
  },
  {
    name: { en: "Spanish", tr: "İspanyolca" },
    level: { en: "Beginner", tr: "Başlangıç" },
    value: 30,
    flag: "🇪🇸",
  },
];

/* ------------------------------------------------------------------ */
/*  EDUCATION                                                          */
/* ------------------------------------------------------------------ */

export type Education = {
  degree: Loc;
  school: Loc;
  period: Loc;
  detail?: Loc;
  honor?: boolean;
  gpa?: string;
};

export const education: Education[] = [
  {
    degree: { en: "BA · Chinese Language & Literature", tr: "Lisans · Çin Dili ve Edebiyatı" },
    school: { en: "Istanbul University, Faculty of Letters", tr: "İstanbul Üniversitesi, Edebiyat Fakültesi" },
    period: { en: "Sep 2017 — Jun 2020", tr: "Eylül 2017 — Haziran 2020" },
    detail: { en: "Honor Student", tr: "Onur Öğrencisi" },
    honor: true,
    gpa: "3.31",
  },
  {
    degree: { en: "Associate · Civil Aviation Management", tr: "Ön Lisans · Sivil Hava Ulaştırma İşletmeciliği" },
    school: { en: "Istanbul University (AUZEF)", tr: "İstanbul Üniversitesi (AUZEF)" },
    period: { en: "Sep 2018 — Jun 2020", tr: "Eylül 2018 — Haziran 2020" },
    gpa: "3.30",
  },
  {
    degree: { en: "Associate · Foreign Trade", tr: "Ön Lisans · Dış Ticaret" },
    school: { en: "Anadolu University (AÖF)", tr: "Anadolu Üniversitesi (AÖF)" },
    period: { en: "2018 — ", tr: "2018 — " },
  },
  {
    degree: { en: "Language Prep · Kyrgyz & Chinese", tr: "Yabancı Dil Hazırlığı · Kırgızca & Çince" },
    school: {
      en: "Kyrgyz-Turkish Manas University, Oriental Languages",
      tr: "Kırgızistan-Türkiye Manas Üniversitesi, Doğu Dilleri",
    },
    period: { en: "2015 — 2017", tr: "2015 — 2017" },
    detail: {
      en: "Completed Kyrgyz and Chinese preparatory programs.",
      tr: "Kırgızca ve Çince hazırlık eğitimlerini başarıyla tamamladım.",
    },
  },
];

/* ------------------------------------------------------------------ */
/*  INTERNATIONAL EXPERIENCE                                           */
/* ------------------------------------------------------------------ */

export type IntlPlace = {
  country: Loc;
  flag: string;
  years: Loc;
  what: Loc;
};

export const international: IntlPlace[] = [
  {
    country: { en: "Kyrgyzstan", tr: "Kırgızistan" },
    flag: "🇰🇬",
    years: { en: "2015 — 2017", tr: "2015 — 2017" },
    what: {
      en: "Two years of Kyrgyz & Chinese language preparation at Manas University — my first deep immersion in a foreign culture.",
      tr: "Manas Üniversitesi'nde iki yıl Kırgızca & Çince hazırlık — bir yabancı kültüre ilk derin dalışım.",
    },
  },
  {
    country: { en: "Taiwan", tr: "Tayvan" },
    flag: "🇹🇼",
    years: { en: "2020", tr: "2020" },
    what: {
      en: "A summer in Taitung & Hengchun running front-desk operations to sharpen my Mandarin in a native environment.",
      tr: "Taitung & Hengchun'da bir yaz; Mandarincemi ana dili ortamında geliştirmek için resepsiyon operasyonu yürüttüm.",
    },
  },
  {
    country: { en: "China (business)", tr: "Çin (iş)" },
    flag: "🇨🇳",
    years: { en: "Ongoing", tr: "Sürüyor" },
    what: {
      en: "Continuous business communication with Chinese engineers, managers and suppliers — sourcing parts, molds and technical drawings.",
      tr: "Çinli mühendisler, yöneticiler ve tedarikçilerle sürekli iş iletişimi — parça, kalıp ve teknik çizim tedariği.",
    },
  },
];

/* ------------------------------------------------------------------ */
/*  CERTIFICATIONS                                                     */
/* ------------------------------------------------------------------ */

export type Certification = { title: Loc; issuer: Loc; detail: Loc };

export const certifications: Certification[] = [
  {
    title: { en: "HSK Level 4", tr: "HSK Seviye 4" },
    issuer: { en: "Hanban Confucius Institute", tr: "Hanban Konfüçyüs Enstitüsü" },
    detail: { en: "Chinese Listening, Reading & Writing", tr: "Çince Dinleme, Okuma & Yazma" },
  },
  {
    title: { en: "HSKK — Intermediate", tr: "HSKK — Orta Seviye" },
    issuer: { en: "Hanban Confucius Institute", tr: "Hanban Konfüçyüs Enstitüsü" },
    detail: { en: "Chinese Speaking Exam", tr: "Çince Konuşma Sınavı" },
  },
  {
    title: { en: "Kyrgyz Preparatory Completion", tr: "Kırgızca Hazırlık Tamamlama" },
    issuer: { en: "Kyrgyz-Turkish Manas University", tr: "Kırgızistan-Türkiye Manas Üniversitesi" },
    detail: { en: "University Preparatory Certificate", tr: "Üniversite Hazırlık Sertifikası" },
  },
];

/* ------------------------------------------------------------------ */
/*  VOLUNTEER                                                          */
/* ------------------------------------------------------------------ */

export type Volunteer = { org: string; role: Loc; period: string };

export const volunteer: Volunteer[] = [
  { org: "LÖSEV", role: { en: "Foundation for Children with Leukemia", tr: "Lösemili Çocuklar Vakfı" }, period: "2019 — " },
  { org: "TEMA", role: { en: "Combating Soil Erosion", tr: "Erozyonla Mücadele" }, period: "2019 — " },
  { org: "TEGV", role: { en: "Educational Volunteers of Türkiye", tr: "Türkiye Eğitim Gönüllüleri" }, period: "2023 — " },
  { org: "Çorbada Tuzun Olsun", role: { en: "Community aid", tr: "Toplum yardımı" }, period: "2017" },
];

export const interests: Loc[] = [
  { en: "Language learning", tr: "Dil öğrenmek" },
  { en: "Travel", tr: "Seyahat" },
  { en: "Discovering cultures", tr: "Farklı kültürleri tanımak" },
];
