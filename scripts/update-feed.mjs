// Uloží aktuální seznam článků ze Substacku do src/data/substack-posts.json.
// Spouští se lokálně (`npm run feed:update`), protože Substack (Cloudflare) blokuje
// požadavky ze serverů GitHub Actions a build tam feed nestáhne. Viz README.
import { writeFile } from 'node:fs/promises';
import { fetchFeed } from '../src/lib/substack.js';

const target = new URL('../src/data/substack-posts.json', import.meta.url);

const posts = await fetchFeed();
await writeFile(target, JSON.stringify(posts, null, 2) + '\n');
console.log(`Saved ${posts.length} posts to src/data/substack-posts.json (newest: ${posts[0].date} ${posts[0].title})`);
