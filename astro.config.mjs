// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';

// Map article slug -> last-modified date (from frontmatter) so the sitemap carries <lastmod>.
const lastmod = new Map();
for (const f of readdirSync('./src/content/articles')) {
  if (!/\.mdx?$/.test(f)) continue;
  const fm = readFileSync(`./src/content/articles/${f}`, 'utf8').split('---')[1] ?? '';
  const d = fm.match(/^updated:\s*["']?([\d-]+)/m)?.[1] ?? fm.match(/^date:\s*["']?([\d-]+)/m)?.[1];
  if (d) lastmod.set(f.replace(/\.mdx?$/, ''), new Date(d).toISOString());
}

// Set SITE_URL in Cloudflare's build environment variables once you have a domain.
const site = process.env.SITE_URL || 'https://explainers.hheuristics.com';

export default defineConfig({
  site,
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [mdx(), sitemap({
      serialize(item) {
        const slug = item.url.match(/\/articles\/([^/]+)\/?$/)?.[1];
        if (slug && lastmod.has(slug)) item.lastmod = lastmod.get(slug);
        return item;
      },
    })],
  markdown: {
    shikiConfig: { theme: 'github-light' },
  },
});
