const LAST_UPDATED = "2026-11-26T12:00:00";
const GH = "https://github.com/Omercanbasboga/";
const PAGES = "https://omercanbasboga.github.io/";

const demos = [
  {
    name: "campus-portal",
    kind: { en: "Micro-frontends", tr: "Micro-frontend" },
    shot: "campus-portal",
    desc: {
      en: "A university admin portal made of three React apps that are built and deployed on their own and joined in the browser with Module Federation: login analytics, staff and student records, and an org chart you can browse as a tree or a sunburst.",
      tr: "Ayrı ayrı derlenip yayınlanan üç React uygulamasının tarayıcıda Module Federation ile birleştiği bir üniversite yönetim portalı: giriş analitiği, personel ve öğrenci kayıtları, ağaç ya da halka olarak gezilebilen bir organizasyon şeması."
    },
    tags: ["React", "Module Federation", "MUI", "Highcharts", "d3"],
    demo: PAGES + "campus-portal/",
    repos: [["campus-portal", GH + "campus-portal"]]
  },
  {
    name: "monitoring-hub",
    kind: { en: "Sensor data with failover", tr: "Yedekli sensör verisi" },
    shot: "monitoring-hub",
    desc: {
      en: "Eight water-level gauges, each reported by two feeds. When the primary goes quiet, readings from the backup fill the hole and every missed polling slot is logged. A Spring Boot service with a Redis cache in front; the dashboard runs the same rules in your browser.",
      tr: "Her biri iki ayrı kaynaktan gelen sekiz su seviyesi ölçeri. Birincil kaynak susunca boşluğu yedek dolduruyor ve kaçan her okuma kaydediliyor. Önünde Redis önbelleği olan bir Spring Boot servisi; panel aynı kuralları tarayıcıda çalıştırıyor."
    },
    tags: ["Java", "Spring Boot", "Redis", "PostgreSQL", "React"],
    demo: PAGES + "monitoring-hub/",
    repos: [["monitoring-hub", GH + "monitoring-hub"]]
  },
  {
    name: "Club Office",
    kind: { en: "Two-step approvals", tr: "İki aşamalı onay" },
    shot: "club-office",
    desc: {
      en: "Student clubs, their members, meetings, books and bylaws. New members and meetings need the club advisor's signature, then an admin's. Switch between the two seats and push a request through both steps.",
      tr: "Öğrenci kulüpleri; üyeleri, toplantıları, bütçeleri ve tüzükleri. Yeni üyeler ve toplantılar önce kulüp danışmanının, sonra bir yöneticinin imzasını bekliyor. İki koltuk arasında geçip bir talebi iki adımdan da geçirebilirsin."
    },
    tags: ["Spring Boot", "Spring Security", "React", "MUI"],
    demo: PAGES + "org-management-console/",
    repos: [
      ["console", GH + "org-management-console"],
      ["service", GH + "org-management-service"]
    ]
  },
  {
    name: "Hollowmere",
    kind: { en: "A small game", tr: "Küçük bir oyun" },
    shot: "hollowmere",
    desc: {
      en: "A match-3 set in a dark-fantasy world I made up for it. Matching a creature's tiles fills its ward meter; once it's full the creature is sealed for the rest of the run. Level settings come from a small config service, with defaults if it's away.",
      tr: "Kendi uydurduğum bir dark-fantasy dünyasında geçen match-3. Bir yaratığın taşlarını eşleştirmek onun mühür barını dolduruyor, bar dolunca yaratık run boyunca mühürleniyor. Level ayarları küçük bir config servisinden geliyor; servis yoksa varsayılanlarla oynanıyor."
    },
    tags: ["JavaScript", "Spring Boot"],
    demo: PAGES + "hollowmere/",
    repos: [
      ["game", GH + "hollowmere"],
      ["config service", GH + "hollowmere-liveops"]
    ]
  }
];

const more = [
  {
    group: { en: "Backend and data", tr: "Backend ve veri" },
    items: [
      {
        name: "unit-matcher",
        en: "Matches messy unit names from several HR systems to one org tree. Rules first, a local LLM only for the unsure cases, and a person for whatever is left. Their answers get learned.",
        tr: "Farklı personel sistemlerinden gelen dağınık birim adlarını tek bir birim ağacına eşliyor. Önce kurallar, emin olunamayanlarda yerel bir LLM, kalanlar için bir insan. Verilen cevaplar öğreniliyor."
      },
      {
        name: "sso-gateway-bff",
        en: "Reactive OAuth2/OIDC backend-for-frontend. Tokens stay on the server, so there's nothing worth stealing in the browser.",
        tr: "Reactive bir OAuth2/OIDC backend-for-frontend. Token'lar sunucuda kalıyor, tarayıcıda çalmaya değer bir şey yok."
      },
      {
        name: "minmax-lttb-downsampler",
        en: "Shrinks long time series to a fixed number of points without losing the spike you care about. Tested by burying one spike in 30,000 points.",
        tr: "Uzun zaman serilerini, önemli sıçramayı kaybetmeden sabit sayıda noktaya indiriyor. 30.000 noktaya gömülen tek bir sıçramayla test ediliyor."
      },
      {
        name: "installment-scheduler",
        en: "Buy-now-pay-later payment plans that don't lose a cent to rounding, and late fees that a retried job can't charge twice.",
        tr: "Kuruş yuvarlamasında para kaybetmeyen taksit planları ve tekrar çalışan bir işin iki kez kesemediği gecikme ücretleri."
      },
      {
        name: "tallyup",
        en: "Splits group expenses and settles them with as few transfers as possible.",
        tr: "Grup harcamalarını bölüp mümkün olan en az transferle kapatıyor."
      }
    ]
  },
  {
    group: { en: "Frontend", tr: "Frontend" },
    items: [
      {
        name: "iam-admin-console",
        en: "Admin console for the gateway: clients, users, roles and scopes. Five near-identical assignment screens became one reusable checklist.",
        tr: "Gateway'in yönetim konsolu: client, kullanıcı, rol ve scope. Birbirinin neredeyse aynısı beş atama ekranı tek bir checklist bileşenine indi."
      },
      {
        name: "monitoring-hub-dashboard",
        en: "The first, standalone version of the monitoring-hub charts, with LTTB downsampling for very long series.",
        tr: "monitoring-hub grafiklerinin ilk, tek başına çalışan sürümü; çok uzun seriler için LTTB downsampling ile."
      }
    ]
  },
  {
    group: { en: "Games", tr: "Oyunlar" },
    items: [
      {
        name: "hollowmere-vigil",
        demo: PAGES + "hollowmere-vigil/",
        en: "One night as the new Warden, written in Ink. Five ancestries, five callings, twelve endings, and the game remembers your earlier runs. All the pixel art is drawn in code. English and Turkish.",
        tr: "Yeni Bekçi olarak tek bir gece, Ink ile yazıldı. Beş soy, beş sınıf, on iki son; oyun önceki oynayışlarını hatırlıyor. Bütün pixel art kodla çizildi. İngilizce ve Türkçe."
      }
    ]
  }
];

const T = {
  open: { en: "Open the demo", tr: "Demoyu aç" },
  code: { en: "Code", tr: "Kod" },
  demo: { en: "demo", tr: "demo" }
};

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (k === "class") node.className = v;
    else node.setAttribute(k, v);
  });
  children.flat().forEach((c) => c != null && node.append(c));
  return node;
}

function renderDemos(lang) {
  const root = document.getElementById("demos");
  root.replaceChildren(
    ...demos.map((d) =>
      el("article", { class: "demo" },
        el("a", { class: "shot", href: d.demo, "aria-label": `${d.name}: ${T.open[lang]}` },
          el("img", { src: `assets/shots/${d.shot}.webp`, alt: "", loading: "lazy", width: "960", height: "600" })),
        el("div", { class: "body" },
          el("h3", {}, d.name),
          el("p", { class: "kind" }, d.kind[lang]),
          el("p", { class: "desc" }, d.desc[lang]),
          el("ul", { class: "tags", "aria-label": "Stack" }, d.tags.map((t) => el("li", {}, t))),
          el("div", { class: "actions" },
            el("a", { class: "open", href: d.demo }, T.open[lang]),
            d.repos.map(([label, href]) =>
              el("a", { href }, d.repos.length > 1 ? `${T.code[lang]}: ${label}` : T.code[lang]))))))
  );
}

function renderMore(lang) {
  const root = document.getElementById("more");
  root.replaceChildren(
    ...more.map((g) =>
      el("div", {},
        el("h3", {}, g.group[lang]),
        el("ul", {},
          g.items.map((it) =>
            el("li", {},
              el("a", { class: "repo", href: GH + it.name }, it.name),
              it.demo ? el("a", { class: "demo-link", href: it.demo }, T.demo[lang]) : null,
              el("p", {}, it[lang]))))))
  );
}

// ---- language ----

const langBtn = document.getElementById("lang-toggle");

function getLang() {
  try {
    return localStorage.getItem("lang") || "en";
  } catch (e) {
    return "en";
  }
}

function applyLang(lang) {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-en]").forEach((node) => {
    node.textContent = node.dataset[lang];
  });
  langBtn.textContent = lang === "en" ? "TR" : "EN";
  langBtn.setAttribute("aria-label", lang === "en" ? "Türkçeye geç" : "Switch to English");
  renderDemos(lang);
  renderMore(lang);
  document.getElementById("updated").textContent = new Date(LAST_UPDATED).toLocaleDateString(
    lang === "tr" ? "tr-TR" : "en-GB", { year: "numeric", month: "long", day: "numeric" });
}

langBtn.addEventListener("click", () => {
  const next = getLang() === "en" ? "tr" : "en";
  try {
    localStorage.setItem("lang", next);
  } catch (e) {}
  applyLang(next);
});

// ---- theme ----

const themeBtn = document.getElementById("theme-toggle");
themeBtn.addEventListener("click", () => {
  const root = document.documentElement;
  const dark = root.dataset.theme
    ? root.dataset.theme === "dark"
    : window.matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = dark ? "light" : "dark";
  try {
    localStorage.setItem("theme", root.dataset.theme);
  } catch (e) {}
});

applyLang(getLang());

// ---- photo lightbox ----

const photo = document.getElementById("profile-photo");
photo.addEventListener("click", () => {
  const overlay = el("div", { class: "lightbox-overlay", role: "dialog", "aria-label": photo.alt },
    el("img", { src: photo.src, alt: photo.alt }));
  const close = () => {
    overlay.remove();
    document.removeEventListener("keydown", onKey);
  };
  function onKey(e) {
    if (e.key === "Escape") close();
  }
  overlay.addEventListener("click", close);
  document.addEventListener("keydown", onKey);
  document.body.append(overlay);
});
