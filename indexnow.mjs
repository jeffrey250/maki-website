// Tell Bing and the other IndexNow search engines (not Google) which pages
// changed, so they re-read them within days instead of weeks. Bing's results
// also feed Copilot and other AI assistants.
//
// Run it after a push has gone live:
//
//   node indexnow.mjs            pages dated today in sitemap.xml
//   node indexnow.mjs --all      every page in sitemap.xml
//   node indexnow.mjs --dry      show the list, send nothing
//
// The key is not a secret: it only proves we control the site, and has to stay
// online at https://www.maki.nz/124b516781f72af0c409b9d2e823b0df.txt
import { readFileSync } from "node:fs";

const KEY = "124b516781f72af0c409b9d2e823b0df";
const today = new Date().toLocaleDateString("en-CA");
const all = process.argv.includes("--all");
const urlList = [...readFileSync(new URL("./sitemap.xml", import.meta.url), "utf8")
  .matchAll(/<loc>([^<]+)<\/loc><lastmod>([^<]+)/g)]
  .filter(([, , day]) => all || day === today).map(([, url]) => url);

console.log(urlList.join("\n") || "No pages dated today.");
if (urlList.length && !process.argv.includes("--dry")) {
  const keyLocation = `https://www.maki.nz/${KEY}.txt`;
  const live = await fetch(keyLocation);
  if (!live.ok || (await live.text()).trim() !== KEY) throw new Error("The key file is not live yet. Push first, then try again.");
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: "www.maki.nz", key: KEY, keyLocation, urlList }),
  });
  console.log(`Sent ${urlList.length} page(s): HTTP ${res.status} (200 or 202 means accepted)`);
}
