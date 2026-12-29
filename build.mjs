import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { config } from "./config.mjs";
import { content } from "./content.mjs";
import { huGuides } from "./guides.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.join(__dirname, "dist");
const ASSETS_DIR = path.join(__dirname, "assets");
const SITE_URL = config.siteUrl.replace(/\/+$/, "");
const OG_IMAGE_HU = `${SITE_URL}/og-image.png`;
const OG_IMAGE_EN = `${SITE_URL}/og-image-en.png`;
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

function guideCanonical(slug) {
  return `${SITE_URL}/${slug}/`;
}

function hrefBetween(fromLang, toLang) {
  if (fromLang === config.defaultLang) {
    return toLang === config.defaultLang ? "./" : `./${toLang}/`;
  }
  return toLang === config.defaultLang ? "../" : `../${toLang}/`;
}

function assetHref(fromRoot, filename) {
  return fromRoot ? `./${filename}` : `../${filename}`;
}

function ogImageFor(lang) {
  return lang === "hu" ? OG_IMAGE_HU : OG_IMAGE_EN;
}

const ICONS = {
  shield: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
  external: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
  alert: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
  check: `<svg class="icon-ok" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`,
  cross: `<svg class="icon-no" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  heart: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
};

function renderHeadIcons(fromRoot) {
  return `  <link rel="icon" href="${escapeHtml(assetHref(fromRoot, "favicon.ico"))}" sizes="48x48">
  <link rel="icon" type="image/png" sizes="48x48" href="${escapeHtml(assetHref(fromRoot, "favicon-48x48.png"))}">
  <link rel="icon" type="image/png" sizes="192x192" href="${escapeHtml(assetHref(fromRoot, "favicon-192x192.png"))}">
  <link rel="icon" type="image/svg+xml" href="${escapeHtml(assetHref(fromRoot, "favicon.svg"))}">
  <link rel="apple-touch-icon" sizes="180x180" href="${escapeHtml(assetHref(fromRoot, "apple-touch-icon.png"))}">
  <link rel="manifest" href="${escapeHtml(assetHref(fromRoot, "site.webmanifest"))}">`;
}

function renderSupportSection(t) {
  return `    <section class="section" id="support">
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
    </section>`;
}

function buildJsonLd(t) {
  const canonical = pageCanonical(t.code);
  const rootBrand = content[config.defaultLang].brandName;
  const hostname = new URL(SITE_URL).hostname;
  const ogImg = ogImageFor(t.code);

  const breadcrumbs =
    t.code === config.defaultLang
      ? [
          {
            "@type": "ListItem",
            position: 1,
            name: rootBrand,
            item: `${SITE_URL}/`,
          },
        ]
      : [
          {
            "@type": "ListItem",
            position: 1,
            name: rootBrand,
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: t.nativeName,
            item: canonical,
          },
        ];

  const graph = [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: rootBrand,
      alternateName: [hostname, t.brandName].filter((v, i, a) => a.indexOf(v) === i),
      inLanguage: LANG_CODES,
    },
    {
      "@type": "ImageObject",
      "@id": `${canonical}#og-image`,
      url: ogImg,
      width: 1200,
      height: 630,
    },
    {
      "@type": "WebPage",
      "@id": `${canonical}#webpage`,
      url: canonical,
      name: t.seo.title,
      description: t.seo.description,
      inLanguage: t.code,
      datePublished: config.datePublished,
      dateModified: config.lastUpdated,
      primaryImageOfPage: { "@id": `${canonical}#og-image` },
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
        url: `${canonical}#steps`,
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
      itemListElement: breadcrumbs,
    },
  ];
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replaceAll(
    "<",
    "\\u003c"
  );
}

function buildGuideJsonLd(g) {
  const canonical = guideCanonical(g.slug);
  const rootBrand = content[config.defaultLang].brandName;
  const hostname = new URL(SITE_URL).hostname;

  const graph = [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: rootBrand,
      alternateName: [hostname],
      inLanguage: LANG_CODES,
    },
    {
      "@type": "ImageObject",
      "@id": `${canonical}#og-image`,
      url: OG_IMAGE_HU,
      width: 1200,
      height: 630,
    },
    {
      "@type": "Article",
      "@id": `${canonical}#article`,
      mainEntityOfPage: canonical,
      headline: g.h1,
      description: g.seo.description,
      inLanguage: "hu",
      datePublished: config.lastUpdated,
      dateModified: config.lastUpdated,
      image: { "@id": `${canonical}#og-image` },
      author: { "@type": "Organization", name: rootBrand, url: `${SITE_URL}/` },
      publisher: { "@type": "Organization", name: rootBrand, url: `${SITE_URL}/` },
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
    {
      "@type": "HowTo",
      name: g.stepsHeading,
      inLanguage: "hu",
      estimatedCost: {
        "@type": "MonetaryAmount",
        currency: "HUF",
        value: "0",
      },
      step: g.steps.map((item, idx) => ({
        "@type": "HowToStep",
        position: idx + 1,
        url: `${canonical}#steps`,
        name: item.title,
        text: item.body,
      })),
    },
    {
      "@type": "FAQPage",
      inLanguage: "hu",
      mainEntity: g.faqs.map((item) => ({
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
          name: rootBrand,
          item: `${SITE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: g.navTitle,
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
  const isRoot = t.code === config.defaultLang;
  const canonical = pageCanonical(t.code);
  const ogImg = ogImageFor(t.code);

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

  const footerLangs = LANG_CODES.map((code) => {
    const item = content[code];
    const isCurrent = code === t.code;
    return `<a href="${escapeHtml(hrefBetween(t.code, code))}" hreflang="${escapeHtml(code)}" lang="${escapeHtml(code)}"${isCurrent ? ' aria-current="page"' : ""}>${escapeHtml(item.nativeName)}</a>`;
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

  const huGuidesSection = isRoot
    ? `
    <section class="section" id="guides">
      <div class="container">
        <h2>Részletes ingyenes útmutatók közművenként</h2>
        <p class="section-intro">Konkrét lépések, szükséges iratok és hivatalos szolgáltatói tippek minden közműhöz (mindegyik 0 Ft):</p>
        <div class="guides-grid">
          ${huGuides
            .map(
              (g) => `<a class="guide-tile" href="./${escapeHtml(g.slug)}/">
            <strong>${escapeHtml(g.navTitle)} →</strong>
            <span>${escapeHtml(g.shortDesc)}</span>
          </a>`
            )
            .join("\n          ")}
        </div>
      </div>
    </section>`
    : "";

  const extraJumpLink = isRoot ? `\n            <a href="#guides">Útmutatók közművenként</a>` : "";

  return `<!doctype html>
<html lang="${escapeHtml(t.code)}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(t.seo.title)}</title>
  <meta name="description" content="${escapeHtml(t.seo.description)}">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
  <meta name="theme-color" content="#0f6b4f">${verificationTag}
  <link rel="canonical" href="${escapeHtml(canonical)}">
${hreflangTags}
${renderHeadIcons(isRoot)}
  <meta property="og:type" content="website">
  <meta property="og:url" content="${escapeHtml(canonical)}">
  <meta property="og:title" content="${escapeHtml(t.seo.title)}">
  <meta property="og:description" content="${escapeHtml(t.seo.description)}">
  <meta property="og:site_name" content="${escapeHtml(t.brandName)}">
  <meta property="og:locale" content="${escapeHtml(t.locale)}">
${ogAlternateLocales}
  <meta property="og:image" content="${escapeHtml(ogImg)}">
  <meta property="og:image:type" content="image/png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${escapeHtml(t.seo.title)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(t.seo.title)}">
  <meta name="twitter:description" content="${escapeHtml(t.seo.description)}">
  <meta name="twitter:image" content="${escapeHtml(ogImg)}">
  <link rel="stylesheet" href="${escapeHtml(assetHref(isRoot, "styles.css"))}">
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
          <nav class="jump-nav" aria-label="Sections">
            <a href="#official-links">${escapeHtml(t.officialLinks.heading)}</a>${extraJumpLink}
            <a href="#steps">${escapeHtml(t.steps.heading)}</a>
            <a href="#checklist">${escapeHtml(t.tips.heading)}</a>
            <a href="#faq">${escapeHtml(t.faq.heading)}</a>
          </nav>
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
${huGuidesSection}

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

${renderSupportSection(t)}
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <p>${escapeHtml(t.footer.disclaimer)}</p>
      <nav class="footer-langs" aria-label="${escapeHtml(t.langSwitcherLabel)}">
        ${footerLangs}
      </nav>
      <div class="footer-meta">
        <span>${escapeHtml(t.footer.sourceLabel)} <a href="${escapeHtml(config.links.telexArticle)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t.footer.sourceText)}</a></span>
        <span>${escapeHtml(t.footer.updatedLabel)} <time datetime="${escapeHtml(config.lastUpdated)}">${escapeHtml(t.footer.updatedDate)}</time></span>
      </div>
    </div>
  </footer>
</body>
</html>
`;
}

function renderHuGuide(g) {
  const t = content.hu;
  const canonical = guideCanonical(g.slug);
  const langNav = LANG_CODES.map((code) => {
    const item = content[code];
    const href = code === config.defaultLang ? "../" : `../${code}/`;
    return `<a class="lang-link" href="${escapeHtml(href)}" hreflang="${escapeHtml(code)}" lang="${escapeHtml(code)}" title="${escapeHtml(item.nativeName)}">${escapeHtml(item.label)}</a>`;
  }).join("\n        ");

  const footerLangs = LANG_CODES.map((code) => {
    const item = content[code];
    const href = code === config.defaultLang ? "../" : `../${code}/`;
    return `<a href="${escapeHtml(href)}" hreflang="${escapeHtml(code)}" lang="${escapeHtml(code)}">${escapeHtml(item.nativeName)}</a>`;
  }).join("\n        ");

  const related = huGuides.filter((item) => item.slug !== g.slug);

  return `<!doctype html>
<html lang="hu">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(g.seo.title)}</title>
  <meta name="description" content="${escapeHtml(g.seo.description)}">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
  <meta name="theme-color" content="#0f6b4f">
  <link rel="canonical" href="${escapeHtml(canonical)}">
${renderHeadIcons(false)}
  <meta property="og:type" content="article">
  <meta property="og:url" content="${escapeHtml(canonical)}">
  <meta property="og:title" content="${escapeHtml(g.seo.title)}">
  <meta property="og:description" content="${escapeHtml(g.seo.description)}">
  <meta property="og:site_name" content="${escapeHtml(t.brandName)}">
  <meta property="og:locale" content="hu_HU">
  <meta property="og:image" content="${escapeHtml(OG_IMAGE_HU)}">
  <meta property="og:image:type" content="image/png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${escapeHtml(g.seo.title)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(g.seo.title)}">
  <meta name="twitter:description" content="${escapeHtml(g.seo.description)}">
  <meta name="twitter:image" content="${escapeHtml(OG_IMAGE_HU)}">
  <link rel="stylesheet" href="../styles.css">
  <script type="application/ld+json">${buildGuideJsonLd(g)}</script>
</head>
<body>
  <a class="skip-link" href="#main">${escapeHtml(t.skipLink)}</a>

  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="../">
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
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../">${escapeHtml(t.brandName)}</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">${escapeHtml(g.navTitle)}</span>
        </nav>
        <div class="hero-card">
          <span class="badge">${escapeHtml(g.badge)}</span>
          <h1>${escapeHtml(g.h1)}</h1>
          <p class="lead">${escapeHtml(g.lead)}</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="${escapeHtml(config.links[g.primaryLinkKey])}" target="_blank" rel="noopener noreferrer">
              ${escapeHtml(g.primaryCta)} ${ICONS.external}
            </a>
            <a class="btn btn-secondary" href="${escapeHtml(config.links[g.secondaryLinkKey])}" target="_blank" rel="noopener noreferrer">
              ${escapeHtml(g.secondaryCta)} ${ICONS.external}
            </a>
          </div>
          <nav class="jump-nav" aria-label="Sections">
            <a href="#details">${escapeHtml(g.detailsHeading)}</a>
            <a href="#steps">${escapeHtml(g.stepsHeading)}</a>
            <a href="#faq">${escapeHtml(t.faq.heading)}</a>
            <a href="#related">További útmutatók</a>
          </nav>
        </div>
      </div>
    </section>

    <section class="section" id="details">
      <div class="container">
        <div class="tips-box">
          <h2>${escapeHtml(g.detailsHeading)}</h2>
          <div class="tips-grid">
            ${g.details
              .map(
                (item) => `<div class="tip-item">
              ${ICONS.check}
              <div>
                <strong>${escapeHtml(item.title)}</strong>
                <span>${escapeHtml(item.body)}</span>
              </div>
            </div>`
              )
              .join("\n            ")}
          </div>
        </div>
      </div>
    </section>

    <section class="section" id="steps">
      <div class="container">
        <h2>${escapeHtml(g.stepsHeading)}</h2>
        <ol class="steps-list">
          ${g.steps
            .map(
              (step, idx) => `<li class="step-item">
            <span class="step-num" aria-hidden="true">${idx + 1}</span>
            <h3>${escapeHtml(step.title)}</h3>
            <p>${escapeHtml(step.body)}</p>
          </li>`
            )
            .join("\n          ")}
        </ol>
      </div>
    </section>

    <section class="section" id="faq">
      <div class="container">
        <h2>${escapeHtml(t.faq.heading)}</h2>
        <div class="faq-list">
          ${g.faqs
            .map(
              (item, idx) => `<details class="faq-item"${idx === 0 ? " open" : ""}>
            <summary>${escapeHtml(item.q)}</summary>
            <div class="faq-answer"><p>${escapeHtml(item.a)}</p></div>
          </details>`
            )
            .join("\n          ")}
        </div>
      </div>
    </section>

    <section class="section" id="related">
      <div class="container">
        <h2>További ingyenes közműátírás útmutatók</h2>
        <div class="guides-grid">
          <a class="guide-tile" href="../">
            <strong>← Főoldal: Összes közmű ingyen</strong>
            <span>Teljes áttekintés az e-bejelentőről, a fizetős közvetítőkről és a hivatalos linkekről.</span>
          </a>
          ${related
            .map(
              (item) => `<a class="guide-tile" href="../${escapeHtml(item.slug)}/">
            <strong>${escapeHtml(item.navTitle)} →</strong>
            <span>${escapeHtml(item.shortDesc)}</span>
          </a>`
            )
            .join("\n          ")}
        </div>
      </div>
    </section>

${renderSupportSection(t)}
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <p>${escapeHtml(t.footer.disclaimer)}</p>
      <nav class="footer-langs" aria-label="${escapeHtml(t.langSwitcherLabel)}">
        ${footerLangs}
      </nav>
      <div class="footer-meta">
        <span>${escapeHtml(t.footer.sourceLabel)} <a href="${escapeHtml(config.links.telexArticle)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t.footer.sourceText)}</a></span>
        <span>${escapeHtml(t.footer.updatedLabel)} <time datetime="${escapeHtml(config.lastUpdated)}">${escapeHtml(t.footer.updatedDate)}</time></span>
      </div>
    </div>
  </footer>
</body>
</html>
`;
}

function build404() {
  const langLinks = LANG_CODES.map((code) => {
    const item = content[code];
    const href = code === config.defaultLang ? "/" : `/${code}/`;
    return `<a class="btn btn-outline" href="${escapeHtml(href)}" hreflang="${escapeHtml(code)}" lang="${escapeHtml(code)}">${escapeHtml(item.nativeName)}</a>`;
  }).join("\n        ");

  return `<!doctype html>
<html lang="hu">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>404 – Közműátírás Ingyen</title>
  <meta name="robots" content="noindex, follow">
  <link rel="icon" href="/favicon.ico" sizes="48x48">
  <link rel="stylesheet" href="/styles.css">
</head>
<body>
  <main class="hero">
    <div class="container">
      <div class="hero-card">
        <span class="badge badge-neutral">404</span>
        <h1>Az oldal nem található / Page not found</h1>
        <p class="lead">Válassz nyelvet az alábbiak közül a hivatalos, ingyenes közműátírási útmutatóhoz (e-bejelento.gov.hu):</p>
        <div class="hero-actions" style="margin-bottom:1.25rem">
          <a class="btn btn-primary" href="/">Főoldal (Magyar)</a>
          <a class="btn btn-secondary" href="/en/">English</a>
        </div>
        <div class="hero-actions">
        ${langLinks}
        </div>
      </div>
    </div>
  </main>
</body>
</html>
`;
}

function buildManifest() {
  return JSON.stringify(
    {
      name: content[config.defaultLang].brandName,
      short_name: "Közműátírás",
      start_url: "/",
      display: "standalone",
      background_color: "#f6f8f6",
      theme_color: "#0f6b4f",
      icons: [
        { src: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
        { src: "/favicon-192x192.png", sizes: "192x192", type: "image/png" },
      ],
    },
    null,
    2
  );
}

function buildLlmsTxt() {
  const langLines = LANG_CODES.map(
    (code) => `- [${content[code].nativeName}](${pageCanonical(code)}): ${content[code].seo.description}`
  ).join("\n");
  const guideLines = huGuides
    .map((g) => `- [${g.navTitle}](${guideCanonical(g.slug)}): ${g.seo.description}`)
    .join("\n");

  return `# Közműátírás Ingyen (Free Utility Transfer in Hungary)

> Independent, free multilingual guide explaining that transferring residential utilities in Hungary (electricity, gas, water, district heating, waste collection) costs 0 HUF through official portals, helping residents avoid paid third-party intermediary websites.

## Official Free Hungarian Portals
- Official online utility transfer (electricity, gas, water, district heating): ${config.links.eBejelento}
- In-person government windows (Kormányablak): ${config.links.kormanyablak}
- MVM Next (electricity & gas direct transfer): ${config.links.mvmNext}
- Fővárosi Vízművek (Budapest water direct transfer): ${config.links.vizmuvek}
- MOHU (waste collection): ${config.links.mohu}
- Consumer protection authority (NKFH): ${config.links.nkfh}

## Multilingual Homepages (13 Languages)
${langLines}

## Detailed Hungarian Utility Guides
${guideLines}
`;
}

function buildSitemap() {
  const langUrls = LANG_CODES.map((code) => {
    const loc = pageCanonical(code);
    const alternates = [
      ...LANG_CODES.map(
        (alt) =>
          `    <xhtml:link rel="alternate" hreflang="${escapeHtml(alt)}" href="${escapeHtml(pageCanonical(alt))}"/>`
      ),
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeHtml(pageCanonical(config.defaultLang))}"/>`,
    ].join("\n");
    return `  <url>\n    <loc>${escapeHtml(loc)}</loc>\n    <lastmod>${escapeHtml(config.lastUpdated)}</lastmod>\n${alternates}\n  </url>`;
  });

  const guideUrls = huGuides.map(
    (g) =>
      `  <url>\n    <loc>${escapeHtml(guideCanonical(g.slug))}</loc>\n    <lastmod>${escapeHtml(config.lastUpdated)}</lastmod>\n  </url>`
  );

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[...langUrls, ...guideUrls].join("\n")}
</urlset>
`;
}

function buildRobots() {
  return `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;
}

function main() {
  fs.rmSync(DIST_DIR, { recursive: true, force: true });
  fs.mkdirSync(DIST_DIR, { recursive: true });

  fs.copyFileSync(path.join(__dirname, "styles.css"), path.join(DIST_DIR, "styles.css"));
  for (const file of fs.readdirSync(ASSETS_DIR)) {
    fs.copyFileSync(path.join(ASSETS_DIR, file), path.join(DIST_DIR, file));
  }
  fs.writeFileSync(path.join(DIST_DIR, "site.webmanifest"), buildManifest() + "\n", "utf8");
  fs.writeFileSync(path.join(DIST_DIR, "llms.txt"), buildLlmsTxt(), "utf8");
  fs.writeFileSync(path.join(DIST_DIR, "404.html"), build404(), "utf8");
  fs.writeFileSync(path.join(DIST_DIR, "sitemap.xml"), buildSitemap(), "utf8");
  fs.writeFileSync(path.join(DIST_DIR, "robots.txt"), buildRobots(), "utf8");
  fs.writeFileSync(path.join(DIST_DIR, "CNAME"), `${new URL(SITE_URL).hostname}\n`, "utf8");
  fs.writeFileSync(path.join(DIST_DIR, ".nojekyll"), "", "utf8");

  for (const code of LANG_CODES) {
    const outDir = path.join(DIST_DIR, pageRelPath(code));
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, "index.html"), renderPage(content[code]), "utf8");
  }

  for (const g of huGuides) {
    const outDir = path.join(DIST_DIR, g.slug);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, "index.html"), renderHuGuide(g), "utf8");
  }

  console.log(
    `Built ${LANG_CODES.length} localized homepages + ${huGuides.length} Hungarian guides into ${DIST_DIR}`
  );
}

main();
