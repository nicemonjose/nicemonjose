# nicemonjose.com — v2

Next.js 16 (App Router, static export) · TypeScript · Motion · hand-written CSS. No three.js: the hero's 3D entity sphere is a ~200-line canvas component.

## Open in VS Code (first time)
1. Install **Node.js LTS** from https://nodejs.org (accept the defaults), and **VS Code** from https://code.visualstudio.com.
2. Extract this zip to a normal folder, e.g. `Documents\nicemonjose-site`.
3. In VS Code: **File → Open Folder…** and pick that folder. Accept the recommended extensions if asked.
4. Open the terminal: **Terminal → New Terminal**, then run once:
   ```
   npm install
   ```
5. Start the live preview:
   ```
   npm run dev
   ```
   Open http://localhost:3000. Edits you save appear in the browser instantly. Press `Ctrl+C` in the terminal to stop.

## Edit content
All copy lives in `src/data/site.ts`. Components only read from it. Schema (JSON-LD) is generated from the same data in `src/lib/schema.ts`. Styles are in `src/app/globals.css`.

To change a photo, replace the file in `scripts/source/` (`nicemon-jose-hero.webp` = hero, `nicemon-jose.jpg` = About + share image) and run `npm run images`.

## Commands
```
npm install       # once, after downloading
npm run dev       # live dev server at http://localhost:3000
npm run images    # regenerate AVIF/WebP portraits + OG image from scripts/source/
npm run build     # writes the finished static site to /out
npm start         # preview /out at http://localhost:4173
```

## Deploy
**Hostinger:** run `npm run build`, delete the old `_next` folder in `public_html`, then upload the **contents** of `out/` into `public_html/` (not inside a subfolder). `out/` already includes `.htaccess`, `robots.txt`, `sitemap.xml`, `llms.txt`, `index.md` and `images/`. Flush the CDN cache in hPanel afterwards.

**Vercel:** push this folder to GitHub (without `node_modules`, `.next`, `out`; `.gitignore` handles that). Vercel builds it automatically.

## Structure
```
src/app/            layout (metadata, OG, GTM, schema), page, globals.css (design system)
src/components/     Header, Interactions (cursor, magnetic, reveals), EntitySphere,
                    EntityMap, SplitWords, Portrait, Widgets (counters, tilt, clock)
src/components/sections/  Hero, Clients, About, Expertise, Work, Journey, Toolkit, Insights, Contact, Footer
public/             files copied as-is: images, robots.txt, sitemap.xml, llms.txt, index.md, .htaccess
scripts/            image generator + static preview server; scripts/source holds original photos
```

## Notes
- All text is server-rendered into `index.html`; animations only enhance it (no-JS and reduced-motion users see everything).
- Contact form posts to the existing Formspree endpoint.
- The Insights section is built from the existing FAQ. When articles are published, add them to `insights` in `site.ts` with a link.

## Pages (since December 2026)

| URL | File |
|---|---|
| `/` | `src/app/page.tsx` |
| `/about/` | `src/app/about/page.tsx` |
| `/services/` | `src/app/services/page.tsx` |
| `/services/<slug>/` (9 pages) | `src/app/services/[slug]/page.tsx`, built from `services` in `src/data/site.ts` |
| `/blog/` and `/blog/<slug>/` | `src/app/blog/`, posts in `content/blog/*.md` |
| `/contact/` | `src/app/contact/page.tsx` |

- **Edit a service:** change it in `services` in `src/data/site.ts`. Its card, its page, the footer and the sitemap all update. FAQs and case studies shown on each service page are set in `serviceExtras` in the same file.
- **Add a blog post:** copy `content/blog/_template.md`, rename it (the file name becomes the URL), fill in the header and write the post in Markdown. Set `service:` to show it on that service page too. Then rebuild.
- **Sitemap:** generated automatically by `src/app/sitemap.ts`. Don't add a `public/sitemap.xml`.
- **SEO per page:** each page sets its own title, description, canonical and JSON-LD with `pageMeta()` and `JsonLd` from `src/lib/seo.tsx`.