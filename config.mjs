/**
 * Site configuration — edit these values before deploying, then run:
 *   node build.mjs
 */
export const config = {
  /**
   * Your live public URL WITHOUT a trailing slash.
   * Used for canonical tags, hreflang links, Open Graph, sitemap.xml, and robots.txt.
   * Example: "https://kozmuatirasingyen.hu"
   */
  siteUrl: "https://kozmuatiras-ingyen.hu",

  /**
   * Default language served at the root URL ("/").
   * Must match one of the keys in content.mjs.
   */
  defaultLang: "hu",

  /**
   * Optional donation / support links shown at the bottom of every page.
   * Add, remove, or edit entries as needed.
   */
  supportLinks: [
    { label: "Revolut", url: "https://revolut.me/f3c" },
    { label: "PayPal", url: "https://paypal.me/f3c0" },
  ],

  /**
   * Optional Google Search Console HTML verification tag content.
   * Paste only the `content` attribute value, e.g. "abc123XYZ...", or leave empty.
   */
  googleSiteVerification: "QR7jYOwXQEOu2CDlllDQmu3TK1hB1Du8Kdd5YnNc0Jw",

  /**
   * Publication and last updated dates (ISO format YYYY-MM-DD).
   */
  datePublished: "2026-12-18",
  lastUpdated: "2026-12-29",

  /**
   * Official free links and factual source reference.
   * Never add paid intermediary websites here.
   */
  links: {
    eBejelento: "https://e-bejelento.gov.hu/",
    kormanyablak: "https://kormanyablak.hu/",
    mohu: "https://mohu.hu/",
    nkfh: "https://nkfh.gov.hu/",
    mvmNext: "https://www.mvmnext.hu/",
    vizmuvek: "https://www.vizmuvek.hu/",
    dijnet: "https://www.dijnet.hu/",
    telexArticle:
      "https://telex.hu/gazdasag/2026/12/18/kozmuvek-atirasa-fizetos-ingyenes-kormanyhivatal-vizsgalat",
  },
};
