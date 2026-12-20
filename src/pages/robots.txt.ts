import type { APIRoute } from 'astro';

// Explicitly welcome search and AI crawlers so explainers can be indexed and cited.
const BOTS = [
  'Googlebot', 'Google-Extended', 'Bingbot', 'OAI-SearchBot', 'GPTBot', 'ChatGPT-User',
  'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'anthropic-ai', 'PerplexityBot', 'Perplexity-User',
  'Applebot', 'Applebot-Extended', 'DuckDuckBot', 'CCBot', 'Meta-ExternalAgent', 'Bytespider', 'cohere-ai',
];

export const GET: APIRoute = ({ site }) => {
  const groups = BOTS.map((b) => `User-agent: ${b}\nAllow: /\n`).join('\n');
  return new Response(
    `${groups}\nUser-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', site).href}\n`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
};
