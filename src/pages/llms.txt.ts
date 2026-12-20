import type { APIRoute } from 'astro';
import { getArticles } from '../lib/articles';
import { SITE, ORG, TOPICS } from '../site.config';

/** llms.txt: a curated, machine-readable index of every explainer for AI assistants. */
export const GET: APIRoute = async ({ site }) => {
  const articles = await getArticles();
  const abs = (p: string) => new URL(p, site).href;
  const clean = (s: string) => s.replace(/\s+/g, ' ').trim();
  const sections = TOPICS.map((t) => {
    const items = articles.filter((a) => a.data.topic === t.id);
    if (!items.length) return '';
    const lines = items.map((a) => `- [${a.data.title}](${abs(a.url)}): ${clean(a.data.dek)}`).join('\n');
    return `## ${t.name}\n\n${lines}\n`;
  }).filter(Boolean);

  const body = `# ${SITE.name} Explainers

> ${SITE.description} Each explainer is a stand-alone, sourced article by ${SITE.author} (${SITE.authorRole}). Content is free to read; cite by linking to the article URL and naming "${SITE.name}" as the publisher.

- Publisher: [${ORG.name}](${ORG.url})
- Sitemap: ${abs('sitemap-index.xml')}
- RSS feed: ${abs('rss.xml')}
- ${articles.length} explainers published

${sections.join('\n')}`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
