import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { config } from "./config.mjs";
import { content } from "./content.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.join(__dirname, "dist");
const SITE_URL = config.siteUrl.replace(/\/+$/, "");
const LANG_CODES = Object.keys(content);

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function pageRelPath(lang) {
  return lang === config.defaultLang ? "" : `${lang}/`;
}

function pageCanonical(lang) {
  const rel = pageRelPath(lang);
  return rel ? `${SITE_URL}/${rel}` : `${SITE_URL}/`;
}

function hrefBetween(fromLang, toLang) {
  if (fromLang === config.defaultLang) {
    return toLang === config.defaultLang ? "./" : `./${toLang}/`;
  }
  return toLang === config.defaultLang ? "../" : `../${toLang}/`;
}

function assetHref(fromLang, filename) {
  return fromLang === config.defaultLang ? `./${filename}` : `../${filename}`;
}

const ICONS = {
  shield: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
  external: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
  alert: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
  check: `<svg class="icon-ok" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`,
  cross: `<svg class="icon-no" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  heart: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
};

function buildJsonLd(t) {
  const canonical = pageCanonical(t.code);
  const graph = [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: t.brandName,
      inLanguage: LANG_CODES,
    },
    {
      "@type": "WebPage",
      "@id": `${canonical}#webpage`,
      url: canonical,
      name: t.seo.title,
      description: t.seo.description,
      inLanguage: t.code,
      dateModified: config.lastUpdated,
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
    {
      "@type": "HowTo",
      name: t.steps.heading,
      description: t.steps.intro,
      inLanguage: t.code,
      estimatedCost: {
        "@type": "MonetaryAmount",
        currency: "HUF",
        value: "0",
      },
      step: t.steps.items.map((item, idx) => ({
        "@type": "HowToStep",
        position: idx + 1,
        name: item.title,
        text: item.body,
      })),
    },
    {
      "@type": "FAQPage",
      inLanguage: t.code,
      mainEntity: t.faq.items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: t.brandName,
          item: canonical,
        },
      ],
    },
  ];
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replaceAll(
    "<",
    "\\u003c"
  );
}

function renderPage(t) {
  const canonical = pageCanonical(t.code);
  const hreflangTags = [
    ...LANG_CODES.map(
      (code) =>
        `  <link rel="alternate" hreflang="${escapeHtml(code)}" href="${escapeHtml(pageCanonical(code))}">`
    ),
    `  <link rel="alternate" hreflang="x-default" href="${escapeHtml(pageCanonical(config.defaultLang))}">`,
  ].join("\n");

  const ogAlternateLocales = LANG_CODES.filter((c) => c !== t.code)
    .map(
      (c) =>
        `  <meta property="og:locale:alternate" content="${escapeHtml(content[c].locale)}">`
    )
    .join("\n");

  const verificationTag = config.googleSiteVerification
    ? `\n  <meta name="google-site-verification" content="${escapeHtml(config.googleSiteVerification)}">`
    : "";

  const langNav = LANG_CODES.map((code) => {
    const item = content[code];
    const isCurrent = code === t.code;
    return `<a class="lang-link" href="${escapeHtml(hrefBetween(t.code, code))}" hreflang="${escapeHtml(code)}" lang="${escapeHtml(code)}" title="${escapeHtml(item.nativeName)}"${isCurrent ? ' aria-current="page"' : ""}>${escapeHtml(item.label)}</a>`;
  }).join("\n        ");

  const officialPoints = t.situation.officialPoints
    .map((p) => `<li>${ICONS.check}<span>${escapeHtml(p)}</span></li>`)
    .join("\n            ");

  const paidPoints = t.situation.paidPoints
    .map((p) => `<li>${ICONS.cross}<span>${escapeHtml(p)}</span></li>`)
    .join("\n            ");

  const cards = t.officialLinks.cards
    .map((card) => {
      const url = config.links[card.linkKey];
      const btnClass = card.featured ? "btn btn-primary" : "btn btn-outline";
      return `
        <article class="link-card${card.featured ? " featured" : ""}">
          <div>
            <span class="domain-label">${escapeHtml(card.domain)}</span>
            <h3>${escapeHtml(card.title)}</h3>
            <p>${escapeHtml(card.body)}</p>
          </div>
          <a class="${btnClass}" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">
            ${escapeHtml(card.cta)} ${ICONS.external}
          </a>
        </article>`;
    })
    .join("\n");

  const steps = t.steps.items
    .map(
      (step, i) => `
        <li class="step-item">
          <span class="step-num" aria-hidden="true">${i + 1}</span>
          <h3>${escapeHtml(step.title)}</h3>
          <p>${escapeHtml(step.body)}</p>
        </li>`
    )
    .join("\n");

  const tips = t.tips.items
    .map(
      (tip) => `
        <div class="tip-item">
          ${ICONS.check}
          <div>
            <strong>${escapeHtml(tip.title)}</strong>
            <span>${escapeHtml(tip.body)}</span>
          </div>
        </div>`
    )
    .join("\n");

  const faqs = t.faq.items
    .map(
      (item, idx) => `
        <details class="faq-item"${idx === 0 ? " open" : ""}>
          <summary>${escapeHtml(item.q)}</summary>
          <div class="faq-answer"><p>${escapeHtml(item.a)}</p></div>
        </details>`
    )
    .join("\n");

  return `<!doctype html>
<html lang="${escapeHtml(t.code)}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(t.seo.title)}</title>
  <meta name="description" content="${escapeHtml(t.seo.description)}">
  <meta name="keywords" content="${escapeHtml(t.seo.keywords)}">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large">
  <meta name="theme-color" content="#0f6b4f">${verificationTag}
  <link rel="canonical" href="${escapeHtml(canonical)}">
${hreflangTags}
  <link rel="icon" type="image/svg+xml" href="${escapeHtml(assetHref(t.code, "favicon.svg"))}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${escapeHtml(canonical)}">
  <meta property="og:title" content="${escapeHtml(t.seo.title)}">
  <meta property="og:description" content="${escapeHtml(t.seo.description)}">
  <meta property="og:site_name" content="${escapeHtml(t.brandName)}">
  <meta property="og:locale" content="${escapeHtml(t.locale)}">
${ogAlternateLocales}
  <meta name="twitter:card" content="summary">
  <meta name="twitter:title" content="${escapeHtml(t.seo.title)}">
  <meta name="twitter:description" content="${escapeHtml(t.seo.description)}">
  <link rel="stylesheet" href="${escapeHtml(assetHref(t.code, "styles.css"))}">
  <script type="application/ld+json">${buildJsonLd(t)}</script>
</head>
<body>
  <a class="skip-link" href="#main">${escapeHtml(t.skipLink)}</a>

  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="./">
        <span class="brand-icon">${ICONS.shield}</span>
        <span class="brand-text">
          <span class="brand-name">${escapeHtml(t.brandName)}</span>
          <span class="brand-note">${escapeHtml(t.brandNote)}</span>
        </span>
      </a>
      <nav class="lang-nav" aria-label="${escapeHtml(t.langSwitcherLabel)}">
        ${langNav}
      </nav>
    </div>
  </header>

  <main id="main">
    <section class="hero">
      <div class="container">
        <div class="hero-card">
          <span class="badge">${escapeHtml(t.hero.badge)}</span>
          <h1>${escapeHtml(t.hero.title)}</h1>
          <p class="lead">${escapeHtml(t.hero.lead)}</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="${escapeHtml(config.links.eBejelento)}" target="_blank" rel="noopener noreferrer">
              ${escapeHtml(t.hero.primaryCta)} ${ICONS.external}
            </a>
            <a class="btn btn-secondary" href="#steps">${escapeHtml(t.hero.secondaryCta)}</a>
          </div>
          <p class="url-hint">
            ${escapeHtml(t.hero.urlHintPrefix)}
            <code>https://e-bejelento.gov.hu</code>
            ${escapeHtml(t.hero.urlHintSuffix)}
          </p>
        </div>
      </div>
    </section>

    <section class="section" id="situation">
      <div class="container">
        <h2>${escapeHtml(t.situation.heading)}</h2>
        <p class="section-intro">${escapeHtml(t.situation.intro)}</p>

        <div class="callout-warn" role="note">
          <span class="callout-warn-icon">${ICONS.alert}</span>
          <div>
            <h3>${escapeHtml(t.situation.warnTitle)}</h3>
            <p>${escapeHtml(t.situation.warnBody)}</p>
          </div>
        </div>

        <div class="compare-grid">
          <div class="compare-card is-official">
            <h3>
              <span>${escapeHtml(t.situation.officialTitle)}</span>
              <span class="price-tag price-free">${escapeHtml(t.situation.officialPrice)}</span>
            </h3>
            <ul class="check-list">
              ${officialPoints}
            </ul>
          </div>
          <div class="compare-card">
            <h3>
              <span>${escapeHtml(t.situation.paidTitle)}</span>
              <span class="price-tag price-paid">${escapeHtml(t.situation.paidPrice)}</span>
            </h3>
            <ul class="check-list">
              ${paidPoints}
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="section" id="official-links">
      <div class="container">
        <h2>${escapeHtml(t.officialLinks.heading)}</h2>
        <p class="section-intro">${escapeHtml(t.officialLinks.intro)}</p>
        <div class="cards-grid">
          ${cards}
        </div>
      </div>
    </section>

    <section class="section" id="steps">
      <div class="container">
        <h2>${escapeHtml(t.steps.heading)}</h2>
        <p class="section-intro">${escapeHtml(t.steps.intro)}</p>
        <ol class="steps-list">
          ${steps}
        </ol>
      </div>
    </section>

    <section class="section" id="checklist">
      <div class="container">
        <div class="tips-box">
          <h2>${escapeHtml(t.tips.heading)}</h2>
          <p class="section-intro" style="margin-bottom:0">${escapeHtml(t.tips.intro)}</p>
          <div class="tips-grid">
            ${tips}
          </div>
          <p style="margin:1.2rem 0 0;font-size:0.9rem;">
            <a href="${escapeHtml(config.links.nkfh)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t.tips.nkfhLinkText)}</a>
          </p>
        </div>
      </div>
    </section>

    <section class="section" id="faq">
      <div class="container">
        <h2>${escapeHtml(t.faq.heading)}</h2>
        <div class="faq-list">
          ${faqs}
        </div>
      </div>
    </section>

    <section class="section" id="support">
      <div class="container">
        <div class="support-card">
          <div class="support-copy">
            <span class="badge badge-neutral">${escapeHtml(t.support.badge)}</span>
            <h2>${escapeHtml(t.support.heading)}</h2>
            <p>${escapeHtml(t.support.body)}</p>
          </div>
          <div class="support-action">
            <span class="support-label">${ICONS.heart} ${escapeHtml(t.support.cta)}</span>
            <div class="support-buttons">
              ${config.supportLinks
                .map(
                  (item) =>
                    `<a class="btn btn-primary btn-support" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(t.support.cta)} (${escapeHtml(item.label)})">${escapeHtml(item.label)} ${ICONS.external}</a>`
                )
                .join("\n              ")}
            </div>
            <p class="support-card-hint">${escapeHtml(t.support.cardHint)}</p>
            <p class="support-micro">${escapeHtml(t.support.micro)}</p>
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <p>${escapeHtml(t.footer.disclaimer)}</p>
      <div class="footer-meta">
        <span>${escapeHtml(t.footer.sourceLabel)} <a href="${escapeHtml(config.links.telexArticle)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t.footer.sourceText)}</a></span>
        <span>${escapeHtml(t.footer.updatedLabel)} ${escapeHtml(t.footer.updatedDate)}</span>
      </div>
    </div>
  </footer>
</body>
</html>
`;
}

function buildSitemap() {
  const urls = LANG_CODES.map((code) => {
    const loc = pageCanonical(code);
    const alternates = [
      ...LANG_CODES.map(
        (alt) =>
          `    <xhtml:link rel="alternate" hreflang="${escapeHtml(alt)}" href="${escapeHtml(pageCanonical(alt))}"/>`
      ),
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeHtml(pageCanonical(config.defaultLang))}"/>`,
    ].join("\n");
    return `  <url>\n    <loc>${escapeHtml(loc)}</loc>\n    <lastmod>${escapeHtml(config.lastUpdated)}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${code === config.defaultLang ? "1.0" : "0.9"}</priority>\n${alternates}\n  </url>`;
  }).join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;
}

function buildRobots() {
  return `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;
}

const FAVICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="16" fill="#0f6b4f"/>
  <path d="M32 12 16 18v12c0 11.2 6.8 20.4 16 24 9.2-3.6 16-12.8 16-24V18L32 12z" fill="none" stroke="#ffffff" stroke-width="4" stroke-linejoin="round"/>
  <path d="m25 32 5 5 10-10" fill="none" stroke="#ffffff" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`;

function main() {
  fs.rmSync(DIST_DIR, { recursive: true, force: true });
  fs.mkdirSync(DIST_DIR, { recursive: true });

  fs.copyFileSync(path.join(__dirname, "styles.css"), path.join(DIST_DIR, "styles.css"));
  fs.writeFileSync(path.join(DIST_DIR, "favicon.svg"), FAVICON_SVG, "utf8");
  fs.writeFileSync(path.join(DIST_DIR, "sitemap.xml"), buildSitemap(), "utf8");
  fs.writeFileSync(path.join(DIST_DIR, "robots.txt"), buildRobots(), "utf8");
  fs.writeFileSync(path.join(DIST_DIR, "CNAME"), `${new URL(SITE_URL).hostname}\n`, "utf8");
  fs.writeFileSync(path.join(DIST_DIR, ".nojekyll"), "", "utf8");

  for (const code of LANG_CODES) {
    const outDir = path.join(DIST_DIR, pageRelPath(code));
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, "index.html"), renderPage(content[code]), "utf8");
  }

  console.log(`Built ${LANG_CODES.length} localized pages into ${DIST_DIR}`);
}

main();
