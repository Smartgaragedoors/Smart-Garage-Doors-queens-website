#!/usr/bin/env node
/**
 * IndexNow ping — tells Bing (and through it ChatGPT search, Microsoft Copilot
 * and DuckDuckGo), plus Yandex, Seznam and Naver, that pages changed, so they
 * re-crawl within hours instead of weeks. Google does not use IndexNow; use the
 * GSC Indexing API / sitemap for Google.
 *
 * Run AFTER a production deploy is live — never during the build, because the
 * search engines verify the key file on the live site.
 *
 *   npm run indexnow                       # every URL in the LIVE sitemap
 *   npm run indexnow -- /blog/new-post/    # only these paths or full URLs
 *   npm run indexnow -- --dry-run          # print what would be sent
 *
 * The key file public/<KEY>.txt must stay deployed. Do not rename or delete it:
 * a changed key makes the engines distrust earlier submissions.
 */

const HOST = 'www.smartestgaragedoors.com';
const ORIGIN = `https://${HOST}`;
const KEY = '99b61b76821cf3e503e8d2ad693885a8';
const KEY_LOCATION = `${ORIGIN}/${KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const MAX_URLS = 10000; // IndexNow limit per request

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const inputs = args.filter((a) => !a.startsWith('--'));

function toUrl(input) {
  // Git Bash on Windows rewrites "/blog/x/" into "C:/Program Files/Git/blog/x/".
  const cleaned = input.replace(/^[A-Za-z]:\/Program Files\/Git\//, '/');
  const url = cleaned.startsWith('http') ? new URL(cleaned) : new URL(cleaned, ORIGIN);
  if (url.host !== HOST) throw new Error(`Not this site: ${input}`);
  return url.toString();
}

async function sitemapUrls() {
  const res = await fetch(`${ORIGIN}/sitemap.xml`);
  if (!res.ok) throw new Error(`Live sitemap returned HTTP ${res.status}`);
  const xml = await res.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

async function main() {
  const urls = [...new Set(inputs.length ? inputs.map(toUrl) : await sitemapUrls())];
  if (urls.length === 0) throw new Error('No URLs to submit');
  if (urls.length > MAX_URLS) throw new Error(`${urls.length} URLs is over the ${MAX_URLS} limit`);

  const keyRes = await fetch(KEY_LOCATION);
  const liveKey = keyRes.ok ? (await keyRes.text()).trim() : '';
  const keyLive = liveKey === KEY;

  console.log(`IndexNow: ${urls.length} URL(s)${dryRun ? ' (dry run)' : ''}`);
  if (dryRun) {
    urls.forEach((u) => console.log(`  ${u}`));
    console.log(`Key file live: ${keyLive ? 'yes' : `NO (HTTP ${keyRes.status}) — deploy before a real run`}`);
    return;
  }
  if (!keyLive) {
    throw new Error(`Key file is not live at ${KEY_LOCATION} (HTTP ${keyRes.status}). Deploy first.`);
  }

  const body = { host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList: urls };

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(body),
  });
  // 200 = accepted, 202 = accepted, key validation pending. Anything else failed.
  const text = await res.text();
  console.log(`IndexNow responded HTTP ${res.status}${text ? `: ${text.slice(0, 300)}` : ''}`);
  if (res.status !== 200 && res.status !== 202) process.exit(1);
}

main().catch((err) => {
  console.error(`IndexNow failed: ${err.message}`);
  process.exit(1);
});
