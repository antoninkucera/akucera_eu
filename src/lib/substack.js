// Načtení a parsování Substack RSS feedu. Sdílí ho build (SubstackArticles.astro)
// i skript scripts/update-feed.mjs, který ukládá snapshot do src/data/substack-posts.json.
// Plain JS, aby šel spustit přímo přes `node` bez překladu TypeScriptu.

export const FEED_URL = 'https://antoninkucera.substack.com/feed';

/**
 * @typedef {{ title: string, link: string, date: string, description: string }} SubstackPost
 * date je ISO řetězec (YYYY-MM-DD)
 */

const NAMED_ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

/** Převede HTML entity (&#8217;, &#x27;, &amp;) na znaky. */
export function decodeEntities(text) {
  return text
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&([a-z]+);/gi, (match, name) => NAMED_ENTITIES[name.toLowerCase()] ?? match);
}

/**
 * Vytáhne články z RSS XML. Vynechá placeholder "Coming soon" a položky bez data.
 * @param {string} xml
 * @returns {SubstackPost[]}
 */
export function parseFeed(xml) {
  const items = xml.match(/<item>[\s\S]*?<\/item>/g) || [];
  /** @type {SubstackPost[]} */
  const posts = [];

  for (const itemXml of items) {
    const pick = (tag) => {
      const m = itemXml.match(new RegExp(`<${tag}>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?</${tag}>`));
      return m ? m[1].trim() : '';
    };

    const title = decodeEntities(pick('title'));
    const link = pick('link');
    const date = new Date(pick('pubDate'));
    let description = decodeEntities(pick('description').replace(/<[^>]*>/g, '')).trim();

    if (!title || title.toLowerCase().includes('coming soon') || Number.isNaN(date.getTime())) continue;
    if (description.length > 160) description = description.slice(0, 160) + '...';

    posts.push({ title, link, date: date.toISOString().slice(0, 10), description });
  }

  return posts;
}

/**
 * Stáhne feed. Při chybě vyhodí výjimku s HTTP statusem, aby byl důvod vidět v logu.
 * @returns {Promise<SubstackPost[]>}
 */
export async function fetchFeed() {
  const res = await fetch(FEED_URL, { headers: { 'User-Agent': 'Mozilla/5.0' } });
  if (!res.ok) throw new Error(`Substack feed returned HTTP ${res.status}`);
  const posts = parseFeed(await res.text());
  if (posts.length === 0) throw new Error('Substack feed contained no posts');
  return posts;
}
