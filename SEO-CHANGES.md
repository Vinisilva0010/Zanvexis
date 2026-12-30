# SEO Changes: Technical SEO Overhaul

Branch: `seo-overhaul`, one commit per step. Each step was verified with `npm run build` and a
separate TypeScript check. `next.config.js` skips type checking during production builds, so the
build alone does not catch type errors.

Final verification:
- All 81 sitemap URLs return 200 from `next start`.
- Every page has exactly one `<h1>`.
- Every JSON-LD block parses.
- No broken internal links except `/profile-andre` (see Human work).
- All 428 rendered `<img>` tags have `alt` and either explicit dimensions or a sized `fill` container.

---

## 1. Metadata (`8588298`)

- **New `lib/seo.ts`** with `SITE_URL` (`https://www.zanvexis.com`) and a `pageMetadata()` helper.
  It emits the title, description, absolute canonical, Open Graph and Twitter card tags.
- **Critical fix: the root layout set `canonical: "/"`.** Every page without its own `alternates`
  (blog, about, team, profile, contact) told Google it was a duplicate of the homepage.
- **Critical fix: the 4 project pages pointed their canonical at `/projects/...` URLs that don't
  exist.** Service pages used the non-www host. All canonicals are now the www URL of the page itself.
- Titles no longer end in "| Zanvexis | Zanvexis" (the layout template already adds the suffix).
- Titles shortened to about 60 characters or less and descriptions to 160 or less.
- Added metadata for `/contact` and `/simbolo`. They were client components and couldn't export it.
- Added a default 1200×630 Open Graph image, `public/og-default.png`.
- `/simbolo` (internal logo study) and `/team` (placeholder data) are now `noindex`.
- Two "Part 2" blog posts had the same title as Part 1. Added "(Part 2)" to their frontmatter.

## 2. Server-rendered content (`1a3bbf4`)

- **`ServicePageTemplate` (10 service pages and 4 project pages) is now a server component.**
  - framer-motion entrance animations were replaced with CSS keyframes (`.zv-enter`).
  - Marquees use CSS (`.zv-marquee`).
  - Scroll reveals use a small `Reveal` component (`app/components/motion/Reveal.tsx`). It hides
    content only after hydration and only below the fold, so the server HTML is always visible.
  - The hero parallax is now `HeroParallax`.
  - Before this, the h1, intro, hero image and FAQ were `opacity:0` in the server HTML until JS ran.
  - First Load JS on these pages went from 150 kB to 102 kB.
- **Homepage `<h1>` was empty in the server HTML.** The text appeared only after the decode
  animation ran. It now always contains "ZANVEXIS".
- `/contact` is split into a server page plus a client `ContactForm.tsx`.
- Removed 252 leftover `[cite: 1]` markers that showed as visible text on 6 pages.

## 3. JSON-LD (`4849fda`)

- New `lib/jsonld.ts` and `app/components/JsonLd.tsx` (escapes `<`).
- Every page carries a site-wide `@graph` with linked nodes:
  - **Organization**: São Paulo, serving the United States and Brazil, founded 2024.
  - **Person**: Vinicius da Silva Pontual, linked to GitHub and LinkedIn.
  - **WebSite**.
- **Service** on all 10 service pages and 4 project pages:
  - `provider` points to the Organization `@id`.
  - `areaServed` is US and Brazil.
  - `crypto-security` previously had no schema.
- **BreadcrumbList** on every indexable page. Service and project pages also show a matching
  visible breadcrumb.
- Blog posts:
  - The `TechArticle` now has the author (Person), publisher (Organization), `url` and www image URLs.
  - The visible byline now reads "VINICIUS PONTUAL" and links to `/profile-vinicius`, to match the schema.
- `ProfilePage` schema on `/profile-vinicius`.

## 4. sitemap.xml and robots.txt (`a6e3378`)

- **Sitemap:**
  - Added the 10 service pages, 4 project pages, profile, privacy and terms. They were all missing.
  - It now has 81 URLs (was 64).
  - Noindex pages are excluded.
  - Static pages no longer get the build time as `lastmod`, which made it unreliable.
- **robots.txt:**
  - Explicitly allows GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot and Google-Extended.
  - `/api/` stays disallowed for all crawlers.
  - Removed the non-standard `Host:` directive.

## 5. Headings (`3243952`)

- The footer wordmark "ZANVEXIS" was an `<h2>` on every page. It is now a `<p>`.
- The marquee loop copies rendered every heading twice. The clone half is now `aria-hidden`,
  uses `<p>`, has empty image `alt` and is removed from the tab order.
- The service FAQ `<h3>`s started with a decorative "Q", which is now outside the heading.
- Added an h1 to `/simbolo`.
- **Result:** every page has exactly one h1 and no skipped heading levels.

## 6. Images (`f6684b7`)

- Converted all 18 raw `<img>` tags to `next/image` with their real intrinsic `width`/`height`,
  responsive `sizes` and lazy loading. The blog post cover is `priority`.
- Rewrote alt text to be descriptive: founder photo, project screenshots, bot interfaces, tech logos.
- Images that already used `fill` sit in fixed-size containers, so they can't cause layout shift.
  I left them on `fill` instead of adding redundant dimensions.
- The decorative hero background is now `alt=""` and no longer has `priority`.

## 7. Internal links (`e9d64a9`)

- **Broken links fixed:**
  - The header on every page linked to `/services/defi-protocol` and
    `/services/smart-contracts-audits` (both 404).
  - Project pages were linked with relative `../` paths.
  - The mobile menu linked to `/provacy`.
  - Service and project pages linked to 42 blog posts and 27 `/case-studies/` pages that don't exist.
  - Related-service cards pointed to `/services/decentralized-identity`,
    `/services/iot-cybersecurity` and `/projects/*`.
- **New `lib/related.ts`** maps each service and project page to hand-picked real blog posts.
  The template can no longer link to a missing article.
- `/services` now links to all 10 service pages and the 4 platforms. Before, it linked to none of them.
- The header services menu now links to `/services`.
- Blog posts link to their most relevant service pages and `/contact`. Related articles are ranked
  by shared topic instead of just the newest posts.
- The footer now links to Services and Blog.

## 8. Core Web Vitals (`2a99c5d`)

- **Fonts:** three font files were preloaded at high priority on every page but never used (see
  Human work #4). Preloading is disabled. There is no visual change.
- **AdSense** (auto ads) now loads `lazyOnload` instead of `afterInteractive`.
- The BotsArch and SystemReveal scroll handlers are now passive and limited to one update per
  animation frame. SystemReveal used to call `setState` on every scroll event.
- **next/image** now serves AVIF with WebP fallback and caches optimized images for 31 days.
  `im10.png` goes from 6.4 MB to a 26 KB AVIF.

---

## Human work still needed

**High priority (trust and legal risk, and it affects how Google rates the site's quality):**

1. **Testimonials and case studies on the service and project pages look fabricated.**
   - There are 20 testimonials, labelled "VERIFIED REVIEW", from people like "Dominic Thorne,
     Axiom Quantitative Capital".
   - There are 26 case studies with specific figures, like "$1.4M+ arbitrage volume" and "780µs".
   - All of them use stock images reused from the process sections.
   - One is attributed to **"TerraCycle Solutions"**, which is close to the name of a real company.
   - Hero metrics such as "10+ Audits Completed" and "0 Toxic Sandwich Losses" have the same problem.
   - If any of these aren't real, remove them. Fake reviews break FTC rules in the US and the
     consumer protection code (CDC) in Brazil, and go against Google's spam policies.
   - I didn't add Review or AggregateRating schema for this reason.
   - I removed only the links to case-study pages that don't exist. The content is unchanged.
2. **`/team` has placeholder data.** "André [Last Name]", a missing `/profile-andre.png` photo and
   a link to a non-existent `/profile-andre`. Fill it in or remove the entry, then remove
   `noIndex` in `app/team/page.tsx` and add `/team` to `app/sitemap.ts`.
3. **The `/profile-vinicius` social links are placeholders.** They point to `https://github.com/`,
   `https://linkedin.com/in/` and `https://discord.com/`. The labels (`vns-pontual`) also don't
   match the accounts in the footer (`Vinisilva0010`, `vinicius-pontual-dev`).
4. **Decide on fonts.** Inter, Fira Code and Anton are configured but never applied, because the
   root `<body className="...">` is a placeholder. The site currently renders in the browser's
   default font.
   - To use them, set the body className to
     `` `${inter.variable} ${firaCode.variable} ${anton.variable}` `` and remove
     `preload: false` in `app/layout.tsx`.
   - This changes the look of every page, and Fira Code is wider, so check for overflow.

**Medium priority:**

5. **Confirm the blog author.** All posts are now attributed to Vinicius da Silva Pontual in the
   byline and schema. If someone else wrote some of them, add an `author` field to the frontmatter.
6. **Use one contact email.** The site shows three: `contact@zanvexis.com` on the contact page,
   `zanvexistech@gmail.com` in the footer and menu, and `vns.pontual77@gmail.com` on the profile.
   None is in the schema until you pick one.
7. **Make sure `zanvexis.com` 301-redirects to `www.zanvexis.com`.** All canonicals use www.
   Set this up in Vercel's domain settings.
8. **Compress the source images.** Many files in `/public/service` and `/public/images` are 5–9 MB,
   and several are JPEGs saved with a `.png` extension. next/image handles visitors now, but the
   first request for each size is slow, and these files also serve as OG images for blog posts.
9. **Visual QA.** I couldn't run a browser here. Check:
   - The service-page animations (fade-in on load, scroll reveal, the two carousels).
   - The homepage hero ("ZANVEXIS" now shows outlined before the decode animation).
   - `/services`, which has two new link sections.
10. **Content gaps worth filling:**
    - The 42 blog topics the service pages used to link to (Jito bundles, Squads multisig,
      CSP nonces, etc.) are good article ideas.
    - The four IoT/industrial project pages have no closely matching blog posts yet. Their
      related-reading picks are the weakest.
11. **Submit the new sitemap** in Google Search Console and Bing Webmaster Tools. Then use URL
    Inspection to re-request indexing of the homepage, `/services` and the project pages, since
    their canonicals changed.
12. **Homepage `<h1>` is just "ZANVEXIS".** Consider a short visible line under it saying what
    the company does (for example "Crypto security, trading bots & AI automation"). It helps
    both rankings and conversions.
13. **Unrelated build issue:** `tsconfig.json` has `"ignoreDeprecations": "6.0"`, which TypeScript
    5.9 rejects, so a plain `tsc` exits before checking anything. Also, `next.config.js` turns off
    type checking and linting in production builds. Consider fixing both so CI catches errors.


---

## 9. Crawl/indexing cleanup (2026-12-29)

Root causes found against the live site and this repo:

- **robots.txt only disallowed `/api/`**, so `/_next/` build assets (mostly woff2
  fonts) were crawled and filled "crawled - currently not indexed". Now
  `DISALLOW = ["/api/", "/_next/"]` for `*` and every named AI crawler group.
  Trade-off: crawlers also cannot fetch JS/CSS chunks; the server-rendered HTML
  carries the content, so indexing does not depend on them.
- **Per-page metadata was already unique** (checked: no duplicate titles or
  descriptions, self-canonical www, OG/Twitter via `lib/seo.ts`). What was
  missing was hreflang. PT is a client-side toggle on the same URL with no
  `/pt` routes, so `pageMetadata()` and the root layout now declare
  `en` + `x-default` on the canonical itself. No PT URL is invented; if real
  `/pt` routes are ever built, add `pt-BR` there.
- **Organization JSON-LD** existed but had no `email`/`sameAs` and described
  "high-performance web platforms". It now carries
  `zanvexistech@gmail.com` (also on the contactPoint), `sameAs` to the LinkedIn
  company page, and a crypto+AI studio description. Web services stay only on
  `/web-services`.
- **Sitemap was missing `/web-services`** (indexable) and static entries had no
  `lastmod`. `/web-services` is added; static pages carry an explicit
  `2026-12-29` lastModified (this change touched metadata/footer site-wide;
  bump it by hand on real content changes, never from the build clock), the
  blog index follows its newest post, posts keep their own dates, and every
  entry carries en/x-default hreflang alternates.
- **Dead paths now permanent-redirect (308)** in `next.config.js`:
  `/blog/post-quase` and `/blog/post-quase-*` (truncated slugs in Search
  Console) -> `/blog`; `/automacoes` -> `/services/agentic-ai`;
  `/services/defi-protocol` -> `/services/defi-protocols`;
  `/services/smart-contracts-audits` -> `/services/smart-contract-audits`;
  `/projects/*` -> `/services`; `/case-studies/*` -> `/blog`.
  Internal hrefs were re-scanned: every internal link now points at a live
  route (the old `/profile-andre` link is already gone).
- **Apex -> www:** the live single-hop 307 comes from Vercel domain settings,
  not this repo. A host-based permanent redirect is now also in
  `next.config.js` (first, so nothing chains apex -> apex -> www); set the
  Vercel apex redirect to permanent (308) to match.
- **Footer** gained a discreet "Founder portfolio" link to
  https://viniciuspontual.zanvexis.com (was absent).

### noindex verdicts

- **`/team` stays noindex.** It is not complete: André has no surname, photo
  or profile page yet. Decision needed: fill those in, then remove `noIndex`
  in `app/team/page.tsx` and add `/team` to `app/sitemap.ts`. Do not index it
  as-is.
- **`/automacoes` does not exist as a route** in this repo, so there is no
  page to un-noindex. It now 308-redirects to `/services/agentic-ai`.
  Decision needed only if a dedicated PT automações page is wanted later.
- `/simbolo` remains noindex (internal logo study), unchanged.

### Normal Search Console buckets (no action)

- "Page with redirect" for apex URLs, the dead slugs above and any
  `?ref=producthunt`-style parameterised URLs: expected. Canonicals already
  point at the clean www URL, so parameter variants consolidate there.
- "Alternate page with proper canonical tag" for `?ref=` variants: expected.

### After merge (Search Console)

1. Resubmit `https://www.zanvexis.com/sitemap.xml` in Search Console and
   Bing Webmaster Tools.
2. URL-inspect and request indexing for `/`, `/services`, `/web-services`
   and `/blog`.
3. In Vercel domain settings, change the apex `zanvexis.com` redirect to
   permanent (308) to `www.zanvexis.com`.
4. Watch "crawled - currently not indexed" over the following weeks: the
   `/_next/` font entries should drain once robots is re-fetched; validate
   the fix in the Page indexing report.
