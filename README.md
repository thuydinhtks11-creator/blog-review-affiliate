# Blushlyra

Astro static site for Blushlyra Web 1: simple K-beauty-inspired makeup, skincare, body, nail and lash routines for US readers.

## Local development

```bash
npm install
npm run dev
```

## Add a post

1. Create a Markdown file in `src/content/blog/`, for example `new-guide.md`.
2. Fill frontmatter: `title`, `description`, `pubDate`, `category`, `quickAnswer`, `pros`, `cons`, `productTypes`, `affiliateUrl`, `ctaText`, `tags`, `draft`.
3. Keep `affiliateUrl: "#"` until Amazon Associates approval. Replace it with a SiteStripe link only after approval.
4. Do not add hand-typed prices, star ratings, review counts or tested-product claims.

## Deploy to Cloudflare Pages

- Build command: `npm run build`
- Output directory: `dist`
- Current canonical site: `https://blushlyra.com`. If the purchased domain differs, update `astro.config.mjs`, `public/robots.txt` and redeploy.

## Amazon readiness

- 10 core guides are published from Markdown.
- About, Contact, Privacy Policy and Affiliate Disclosure pages are included.
- Register for Amazon Associates only after the site is live on the owned domain.
