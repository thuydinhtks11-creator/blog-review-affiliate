import { getCollection } from 'astro:content';

const staticPaths = ['/', '/blog/', '/about/', '/contact/', '/privacy-policy/', '/affiliate-disclosure/', '/category/face-skincare/', '/category/body/', '/category/makeup/', '/category/nail/', '/category/lash/'];

export async function GET({ site }: { site?: URL }) {
  const base = site?.toString().replace(/\/$/, '') ?? 'https://blushlyra.com';
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  const urls = [...staticPaths, ...posts.map((post) => `/blog/${post.slug}/`)];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((url) => `  <url><loc>${base}${url}</loc></url>`).join('\n')}\n</urlset>`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
