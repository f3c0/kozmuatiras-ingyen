# Free Utility Transfer Hungary (Közműátírás Ingyen)

A fast, static, multilingual website explaining that transferring residential utilities in Hungary (*közműátírás*) is **free** through the official government portal (`e-bejelento.gov.hu`), warning visitors about paid third-party intermediary sites (without naming or linking them), and offering optional support buttons (Revolut and PayPal) at the bottom to fund hosting, improvements, and search ads.

## Included Languages

Each language is generated as its own static HTML page with proper `<html lang>`, `canonical`, `hreflang` (including `x-default`), Open Graph tags, and localized JSON-LD (`WebSite`, `HowTo`, `FAQPage`, `BreadcrumbList`):

| Code | Language | URL path |
| ---- | -------- | -------- |
| `hu` | Magyar (default) | `/` |
| `en` | English | `/en/` |
| `de` | Deutsch | `/de/` |
| `uk` | Українська | `/uk/` |
| `ro` | Română | `/ro/` |
| `sk` | Slovenčina | `/sk/` |
| `nl` | Nederlands | `/nl/` |
| `sr` | Srpski | `/sr/` |
| `hr` | Hrvatski | `/hr/` |
| `pl` | Polski | `/pl/` |
| `fr` | Français | `/fr/` |
| `es` | Español | `/es/` |
| `zh` | 中文 | `/zh/` |

## Quick Start

1. **Edit `config.mjs`**:
   - Set `siteUrl` to your real domain (no trailing slash), e.g. `https://kozmuatirasingyen.hu`.
   - Edit `supportLinks` to manage your optional donation links (currently configured with Revolut and PayPal).
   - Optionally paste your `googleSiteVerification` token from Google Search Console.
2. **Build the static site** (requires Node.js 18+, zero npm dependencies):
   ```bash
   node build.mjs
   ```
3. **Preview locally**:
   ```bash
   python3 -m http.server 8080 -d dist
   ```
   Open `http://localhost:8080/`.
4. **Deploy the `dist/` folder** to any static host (free tiers work great):
   - **Cloudflare Pages**: connect repo, build command `node build.mjs`, output directory `dist`.
   - **Netlify**: same settings.
   - **GitHub Pages** (workflow included in `.github/workflows/pages.yml`):
     1. Create an empty repository on GitHub and push the `main` branch.
     2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
     3. Wait for the workflow to finish (it builds `dist/` with `CNAME` and `.nojekyll`), set **Custom domain** to `kozmuatiras-ingyen.hu`, and point your DNS:
        - Four `A` records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
        - Optional `AAAA` records for `@`: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
        - Optional `CNAME` record for `www`: `<your-github-username>.github.io`
     4. Once DNS propagates, enable **Enforce HTTPS**.

## How to Rank High on Google (Honest Checklist)

No HTML code alone can guarantee the #1 position in Google search results, because ranking also depends on your domain, indexing, backlinks, and competition (including paid ads). Here is what actually moves the needle:

1. **Pick a clear, trustworthy domain** (ideally `.hu` if targeting Hungary, e.g. `kozmuatirasingyen.hu` or `ingyenes-kozmuatiras.hu` — avoid names that look like you're impersonating the government or `e-bejelento.gov.hu`).
2. **Submit to Google Search Console**:
   - Verify your domain and submit `https://YOUR-DOMAIN.hu/sitemap.xml`.
   - Request indexing for `/` and the language subdirectories listed above.
3. **Get genuine, relevant links** (the biggest organic ranking factor):
   - Share your guide where people actually ask about moving/utilities in Hungary (e.g., `r/hungary`, `r/budapest`, `r/kiszamolo`, expat groups, homebuyer blogs, local community pages).
4. **Optional: Run transparent Google Ads** (using visitor donations):
   - Target high-intent searches like `közműátírás`, `közműátírás online`, `villany átírás`, `gáz átírás`, `transfer utilities Hungary`.
   - **Important:** Follow Google Ads policies — clearly describe the site as an independent free guide, never claim official government affiliation, and check trademark rules before using brand names.
5. **Keep content accurate**:
   - Update `lastUpdated` in `config.mjs` whenever rules, login methods (Ügyfélkapu+ / DÁP), or official links change, then rebuild.

## Adding or Editing a Language

All text lives in `content.mjs`. Duplicate an existing language block, translate the strings, and run `node build.mjs`. The language switcher, `hreflang` tags, and `sitemap.xml` update automatically.
