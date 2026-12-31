/**
 * Tell IndexNow which pages changed.
 *
 * IndexNow is a push protocol: instead of waiting for a crawler to come back
 * and notice, we tell the index a page has changed and it comes to look. Bing
 * and Yandex honour it, and Bing is the index ChatGPT searches, so this is
 * the shortest route from a deploy to being quotable.
 *
 * The URL list comes from the live sitemap rather than a hand-maintained
 * array, so a page added to the site cannot be forgotten here.
 *
 * Run it AFTER a deploy, not before: submitting a URL that still serves the
 * old content gets the old content indexed faster, which is the opposite of
 * the point.
 *
 *   npm run indexnow
 */

const KEY = "cb8eba560db14b01831321339109b1bf";
const HOST = "katanylen.com";
const SITEMAP = `https://${HOST}/sitemap.xml`;
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = "https://api.indexnow.org/IndexNow";

async function urlsFromSitemap(): Promise<string[]> {
  const res = await fetch(SITEMAP, { headers: { "cache-control": "no-cache" } });
  if (!res.ok) throw new Error(`sitemap ${res.status} from ${SITEMAP}`);
  const xml = await res.text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  if (urls.length === 0) throw new Error("sitemap parsed but held no <loc> entries");
  return urls;
}

async function main() {
  // Check the key file is actually reachable first. A 403 from IndexNow tells
  // you the key is wrong but not why, and the usual why is that the file is
  // not being served.
  const keyRes = await fetch(KEY_LOCATION);
  if (!keyRes.ok) throw new Error(`key file ${keyRes.status} at ${KEY_LOCATION}`);
  const served = (await keyRes.text()).trim();
  if (served !== KEY) {
    throw new Error(`key file serves "${served.slice(0, 40)}", expected "${KEY}"`);
  }

  const urlList = await urlsFromSitemap();
  console.log(`Submitting ${urlList.length} URLs from ${SITEMAP}`);

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList }),
  });

  // 200 and 202 both mean accepted. Anything else is worth reading aloud:
  // 403 is a key problem, 422 a host or URL mismatch, 429 too many submissions.
  const body = await res.text();
  if (res.status === 200 || res.status === 202) {
    console.log(`IndexNow accepted ${urlList.length} URLs (HTTP ${res.status})`);
    return;
  }
  throw new Error(`IndexNow returned ${res.status}: ${body || "(no body)"}`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
