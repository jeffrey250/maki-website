// Prerender the JS-rendered pages into their index.html files.
//
// Why: every page whose body is just <div id="app"></div> is empty to any
// crawler that does not run JavaScript — which is most AI crawlers (GPTBot,
// ClaudeBot, PerplexityBot) and the first pass of Googlebot. This bakes the
// rendered markup into the HTML so those crawlers see the real content. The
// browser still runs app.js and re-renders the same markup over the top, so
// nothing changes for visitors and the site stays build-step-free to serve.
//
// Run it after editing content in app.js:
//
//   node prerender.mjs
//
// The four main service pages are built from service-pages.mjs. The other
// hand-written pages (services/*, case-studies/*) keep their own content but get
// the same menu and footer as the rest of the site, and the cache-busting stamps.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { SERVICES, servicePage } from "./service-pages.mjs";

const root = dirname(fileURLToPath(import.meta.url));

// Routes to prerender: [url path, file to write].
const ROUTES = [
  ["/", "index.html"],
  ["/about/", "about/index.html"],
  ["/blog/", "blog/index.html"],
  ["/services/", "services/index.html"],
  ["/solutions/", "solutions/index.html"],
  ["/products/", "products/index.html"],
  ["/vehicles/", "vehicles/index.html"],
  ["/recreational/", "recreational/index.html"],
  ["/enquire/", "enquire/index.html"],
];

// app.js ends with a render() call that needs a live DOM; drop it and call the
// page builders directly instead — they are pure string functions.
const source = readFileSync(join(root, "app.js"), "utf8").replace(/render\(\);\s*$/, "");

const noop = () => {};

// app.js bakes asset() paths into its top-level data using pathPrefix(), which
// reads location.pathname — so each route needs its own freshly evaluated
// context with the path already set, exactly as a browser load would see it.
function contextFor(path) {
  const el = { innerHTML: "", textContent: "", style: {}, classList: { add: noop, remove: noop, toggle: noop }, addEventListener: noop, querySelector: () => null, querySelectorAll: () => [], appendChild: noop, setAttribute: noop, getAttribute: () => null };
  const sandbox = {
    location: { pathname: path, search: "", href: "https://www.maki.nz" + path },
    document: { getElementById: () => el, querySelector: () => null, querySelectorAll: () => [], createElement: () => el, body: el, head: el, addEventListener: noop, documentElement: el },
    localStorage: { getItem: () => null, setItem: noop, removeItem: noop },
    navigator: { clipboard: null },
    IntersectionObserver: class { observe() {} disconnect() {} },
    URLSearchParams,
    console,
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  const ctx = vm.createContext(sandbox);
  vm.runInContext(source, ctx, { filename: "app.js" });
  return ctx;
}

// Every post/<slug>/index.html is driven by the same posts data in app.js.
for (const slug of vm.runInContext("posts.map(p => p.slug)", contextFor("/"))) {
  ROUTES.push([`/post/${slug}/`, `post/${slug}/index.html`]);
}

const ORIGIN = "https://www.maki.nz";

// Post dates in app.js are display strings ("Aug 20, 2025"). Parse to ISO for
// schema; return null for anything that does not yield a real date so the
// caller can leave datePublished out rather than emit something invented.
const MONTHS = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };
function isoDate(text) {
  const m = /^([A-Za-z]{3})[a-z]*\s+(\d{1,2}),\s*(\d{4})$/.exec((text || "").trim());
  if (!m) return null;
  const month = MONTHS[m[1].toLowerCase()];
  if (!month) return null;
  return `${m[3]}-${String(month).padStart(2, "0")}-${m[2].padStart(2, "0")}`;
}

// JSON-LD is valid anywhere in the document, so it is emitted with the body
// rather than surgically inserted into each hand-maintained <head>. That keeps
// it regenerating in step with the content it describes.
//
// Note there is deliberately no VideoObject markup for the home page's video
// grid: those are links to YouTube, not players embedded on the page, and
// Google's structured data guidelines treat marking up a video that a visitor
// cannot watch on the page as spam.
function schemaFor(path, ctx) {
  const graph = [];
  const crumbs = [{ name: "Home", item: ORIGIN + "/" }];

  if (path.startsWith("/post/")) {
    const post = vm.runInContext(`getPosts().find(p => p.slug === ${JSON.stringify(path.split("/")[2])}) || null`, ctx);
    if (!post) return "";
    crumbs.push({ name: "News & Articles", item: `${ORIGIN}/blog/` }, { name: post.title, item: ORIGIN + path });
    graph.push({
      "@type": "BlogPosting",
      "@id": ORIGIN + path + "#article",
      headline: post.title,
      description: post.excerpt,
      image: ORIGIN + "/assets/media/" + post.image.split("/assets/media/")[1],
      articleSection: post.category,
      // Omitted rather than guessed if a post's date is ever left unparseable —
      // a wrong datePublished is worse than none.
      ...(isoDate(post.date) ? { datePublished: isoDate(post.date), dateModified: isoDate(post.date) } : {}),
      author: { "@id": ORIGIN + "/#organization" },
      publisher: { "@id": ORIGIN + "/#organization" },
      mainEntityOfPage: ORIGIN + path,
      inLanguage: "en-NZ",
    });
    // A youtube block is a real embedded player, so unlike the home page's
    // link grid it can carry VideoObject markup.
    for (const block of post.content.filter(b => b.tag === "youtube")) {
      graph.push({
        "@type": "VideoObject",
        name: block.title.replace(/&amp;/g, "&"),
        description: block.description,
        thumbnailUrl: `https://i.ytimg.com/vi/${block.id}/hqdefault.jpg`,
        uploadDate: block.uploadDate,
        duration: block.duration,
        embedUrl: `https://www.youtube-nocookie.com/embed/${block.id}`,
        url: `https://www.youtube.com/watch?v=${block.id}`,
        publisher: { "@id": ORIGIN + "/#organization" },
      });
    }
  } else if (path !== "/") {
    const label = { "/about/": "About", "/blog/": "News & Articles", "/services/": "Services", "/solutions/": "Solutions", "/products/": "Products", "/vehicles/": "Survey boats, ROVs and drones", "/recreational/": "Recreational", "/enquire/": "Enquire" }[path];
    if (!label) return "";
    crumbs.push({ name: label, item: ORIGIN + path });
    if (path === "/vehicles/") {
      graph.push({ "@type": "FAQPage", mainEntity: vm.runInContext("USV_FAQ", ctx).map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });
    }
  } else {
    return ""; // home already carries its full graph in the head
  }

  graph.push({
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: c.item })),
  });

  return `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph })}</script>`;
}

function renderRoute(path) {
  const ctx = contextFor(path);
  const body = vm.runInContext(
    `(function(){
       const map={services:servicesPage,solutions:solutionsPage,products:productsPage,recreational:recreationalPage,vehicles:vehiclesPage,about:aboutPage,enquire:enquirePage,blog:blogPage,post:postPage};
       const page=currentPage();
       return nav()+(map[page]?map[page]():home())+footer();
     })()`,
    ctx
  );
  return body + schemaFor(path, ctx);
}

let written = 0;
for (const [path, file] of ROUTES) {
  const full = join(root, file);
  let html;
  try {
    html = readFileSync(full, "utf8");
  } catch {
    console.warn(`skip (missing): ${file}`);
    continue;
  }

  // Match the whole app container, however much markup is already inside it.
  const container = /<div id="app">[\s\S]*<\/div>(\s*<\/body>)/;
  if (!container.test(html)) {
    console.warn(`skip (no #app container): ${file}`);
    continue;
  }

  // Replacer must be a function so $-sequences in the rendered markup are not
  // treated as substitution patterns — which also means building the tail from
  // the captured group rather than writing "$1".
  const body = renderRoute(path);
  const next = html.replace(container, (_match, tail) => `<div id="app">${body}</div>${tail}`);
  if (next !== html) {
    writeFileSync(full, next);
    written++;
  }
  console.log(`${path.padEnd(80)} ${body.length.toLocaleString()} chars`);
}

// ---------------------------------------------------------------------------
// Service pages, and one shared menu and footer for the hand-written pages.
// ---------------------------------------------------------------------------
const hash = (file) => createHash("sha1").update(readFileSync(join(root, file))).digest("hex").slice(0, 8);
const versions = { "app.js": hash("app.js"), "styles.css": hash("styles.css"), "site.js": hash("assets/site.js"), "service.css": hash("assets/service.css") };
const stamp = (html) => html.replace(
  /((?:href|src)="[^"]*?\/?)(app\.js|styles\.css|site\.js|service\.css)(?:\?v=[^"]*)?"/g,
  (_m, prefix, name) => `${prefix}${name}?v=${versions[name]}"`
);

// nav() and footer() write links relative to a page one level down; these pages
// sit at different depths, so make the links absolute.
const shared = (path, call) => vm.runInContext(call, contextFor(path)).replace(/="\.\.?\//g, '="/');
const saveIfChanged = (file, next) => {
  const full = join(root, file);
  let old = "";
  try { old = readFileSync(full, "utf8"); } catch { mkdirSync(dirname(full), { recursive: true }); }
  if (old !== next) { writeFileSync(full, next); written++; }
};
for (const s of SERVICES) {
  saveIfChanged(`services/${s.slug}/index.html`, stamp(servicePage(s, shared("/services/", "nav()"), shared("/services/", "footer()"))));
}
// The question-and-answer search markup must say what the page says, so rebuild
// it from the questions visible on the page.
const plain = (h) => h.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&nbsp;/g, " ").replace(/&rsquo;/g, "’").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ").trim();
function matchFaq(html) {
  const qa = [...html.matchAll(/<details[^>]*>\s*<summary>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g)].map((m) => [plain(m[1]), plain(m[2])]);
  if (!qa.length) return html;
  return html.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g, (all, open, json, close) => {
    const data = JSON.parse(json), faq = (data["@graph"] || [data]).find((x) => x["@type"] === "FAQPage");
    if (!faq) return all;
    const want = qa.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } }));
    if (JSON.stringify(faq.mainEntity) === JSON.stringify(want)) return all;
    faq.mainEntity = want;
    return `${open}\n${JSON.stringify(data, null, 2)}\n    ${close}`;
  });
}
const STATIC = ["services/bathymetry", "services/topography", "services/coastal", "case-studies", "case-studies/lakes-mapping", "case-studies/aotea-harbour", "case-studies/algae-bloom", "case-studies/ngaroto", "case-studies/rov-reservoir", "case-studies/taupo-reservoir", "case-studies/sediment-analysis", "case-studies/hobsonville-jetty", "case-studies/omokoroa-ponds", "privacy", "demo-report"];
for (const dir of STATIC) {
  const file = `${dir}/index.html`, isService = dir.startsWith("services/");
  let menu = shared(isService ? "/services/" : "/about/", "nav()");
  if (dir === "privacy" || dir === "demo-report") menu = menu.replace('nav-link active"', 'nav-link "');
  else if (!isService) menu = menu.replace('nav-link active" href="/about/"', 'nav-link " href="/about/"').replace('nav-link " href="/case-studies/"', 'nav-link active" href="/case-studies/"');
  const foot = shared("/services/", "footer()");
  const html = readFileSync(join(root, file), "utf8");
  if (!/<header class="site-header[^"]*">/.test(html) || !/<footer class="/.test(html)) { console.warn(`no menu or footer found: ${file}`); continue; }
  saveIfChanged(file, matchFaq(html).replace(/<header class="(site-header[^"]*)">[\s\S]*?<\/header>/, (_m, cls) => menu.replace('class="site-header"', `class="${cls}"`)).replace(/<footer class="[^"]*">[\s\S]*?<\/footer>/, () => foot));
}
console.log(`${SERVICES.length} service pages built, menu and footer shared with ${STATIC.length} static pages.`);

console.log(`\n${written} file(s) updated, ${ROUTES.length} route(s) rendered.`);

// ---------------------------------------------------------------------------
// sitemap.xml
//
// Generated here so it cannot drift out of step with the pages themselves.
// lastmod comes from the file's last commit date, falling back to today for
// anything not yet committed — so it stays honest rather than being a fixed
// date crawlers learn to ignore.
// ---------------------------------------------------------------------------

// [url path, file, changefreq, priority]. Static pages (services/*,
// case-studies/*) are listed explicitly since they are not prerendered above.
const SITEMAP = [
  ["/", "index.html", "weekly", "1.0"],
  ["/services/", "services/index.html", "monthly", "0.9"],
  ["/services/wastewater/", "services/wastewater/index.html", "monthly", "0.9"],
  ["/services/stormwater/", "services/stormwater/index.html", "monthly", "0.9"],
  ["/services/environmental/", "services/environmental/index.html", "monthly", "0.9"],
  ["/services/bathymetry/", "services/bathymetry/index.html", "monthly", "0.85"],
  ["/services/topography/", "services/topography/index.html", "monthly", "0.85"],
  ["/services/reservoir/", "services/reservoir/index.html", "monthly", "0.9"],
  ["/services/coastal/", "services/coastal/index.html", "monthly", "0.85"],
  ["/solutions/", "solutions/index.html", "monthly", "0.9"],
  ["/case-studies/", "case-studies/index.html", "monthly", "0.8"],
  ["/case-studies/lakes-mapping/", "case-studies/lakes-mapping/index.html", "yearly", "0.8"],
  ["/case-studies/aotea-harbour/", "case-studies/aotea-harbour/index.html", "yearly", "0.8"],
  ["/case-studies/algae-bloom/", "case-studies/algae-bloom/index.html", "yearly", "0.8"],
  ["/case-studies/ngaroto/", "case-studies/ngaroto/index.html", "yearly", "0.8"],
  ["/case-studies/rov-reservoir/", "case-studies/rov-reservoir/index.html", "yearly", "0.8"],
  ["/case-studies/taupo-reservoir/", "case-studies/taupo-reservoir/index.html", "yearly", "0.8"],
  ["/case-studies/sediment-analysis/", "case-studies/sediment-analysis/index.html", "yearly", "0.8"],
  ["/case-studies/hobsonville-jetty/", "case-studies/hobsonville-jetty/index.html", "yearly", "0.8"],
  ["/case-studies/omokoroa-ponds/", "case-studies/omokoroa-ponds/index.html", "yearly", "0.8"],
  ["/profile/", "profile/index.html", "monthly", "0.8"],
  ["/products/", "products/index.html", "monthly", "0.8"],
  ["/vehicles/", "vehicles/index.html", "monthly", "0.8"],
  ["/recreational/", "recreational/index.html", "monthly", "0.7"],
  ["/about/", "about/index.html", "monthly", "0.7"],
  ["/blog/", "blog/index.html", "weekly", "0.8"],
  ["/enquire/", "enquire/index.html", "yearly", "0.6"],
];
for (const [path, file] of ROUTES.filter(([p]) => p.startsWith("/post/"))) {
  SITEMAP.push([path, file, "yearly", "0.6"]);
}

// Local date, not toISOString(): that is UTC, which is still yesterday for most
// of a New Zealand morning.
const today = new Date().toLocaleDateString("en-CA");
const git = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8", maxBuffer: 1 << 26 });

// Only the page's own title, description, wording and pictures count as a change.
// Every page is rewritten when the menu, the footer, a ?v= stamp or a font link
// changes; dating those as updates would give all pages the same lastmod, which
// search engines learn to ignore.
const ownContent = (html) => {
  const head = [/<title>[\s\S]*?<\/title>/, /<meta name="description"[^>]*>/].map((re) => (html.match(re) || [""])[0]).join(" ");
  const body = html.slice(html.indexOf("<body"))
    .replace(/<header class="site-header[\s\S]*?<\/header>/g, "")
    .replace(/<footer class="[\s\S]*?<\/footer>/g, "")
    .replace(/<(script|style)\b[\s\S]*?<\/\1>/g, "")
    .replace(/<(?:img|source)[^>]*?\bsrc="(?:[^"]*\/)?([^"\/]+)"[^>]*>/g, " $1 ")
    .replace(/<[^>]+>/g, " ");
  return `${head} ${body}`.replace(/\s+/g, " ").trim();
};
const dates = new Map();
function lastModified(file) {
  if (dates.has(file)) return dates.get(file);
  let date = today;
  try {
    const now = ownContent(readFileSync(join(root, file), "utf8"));
    for (const line of git("log", "--format=%H %cs", "--", file).trim().split("\n").filter(Boolean)) {
      const [commit, day] = line.split(" ");
      if (ownContent(git("show", `${commit}:${file}`)) !== now) break;
      date = day;
    }
  } catch { /* not in git yet: today */ }
  dates.set(file, date);
  return date;
}

const entries = SITEMAP.map(([path, file, changefreq, priority]) =>
  `  <url><loc>https://www.maki.nz${path}</loc><lastmod>${lastModified(file)}</lastmod><changefreq>${changefreq}</changefreq><priority>${priority}</priority></url>`
).join("\n");

writeFileSync(
  join(root, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`
);
console.log(`sitemap.xml written with ${SITEMAP.length} urls.`);

// Case studies are hand-written, so keep their Article dateModified in step with
// git the same way sitemap lastmod is — search and AI answer engines weigh
// freshness, and a stale date undersells work that has been updated.
let dated = 0;
for (const [, file] of SITEMAP.filter(([p]) => /^\/case-studies\/[^/]+\/$/.test(p))) {
  const html = readFileSync(join(root, file), "utf8");
  const next = html.replace(/("dateModified":\s*")\d{4}-\d{2}-\d{2}(")/, `$1${lastModified(file)}$2`);
  if (next !== html) {
    writeFileSync(join(root, file), next);
    dated++;
  }
}
console.log(`case-study dateModified refreshed in ${dated} file(s).`);

// ---------------------------------------------------------------------------
// RSS feed of the articles (blog/feed.xml), so feed readers, news aggregators
// and AI crawlers pick up new posts without re-crawling the whole site.
// ---------------------------------------------------------------------------
{
  const appSrc = readFileSync(join(root, "app.js"), "utf8");
  const block = appSrc.slice(appSrc.indexOf("const posts = ["));
  const field = (chunk, key) => {
    const m = chunk.match(new RegExp(`\\b${key}:\\s*"((?:[^"\\\\]|\\\\.)*)"`));
    return m ? m[1].replace(/\\"/g, '"') : "";
  };
  const xml = (s) => s.replace(/&(?!(?:amp|lt|gt|quot|#\d+);)/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const items = block.split(/\n  \{\n/).slice(1).map((chunk) => ({
    slug: field(chunk, "slug"), title: field(chunk, "title"), date: field(chunk, "date"), excerpt: field(chunk, "excerpt"),
  })).filter((p) => p.slug && p.title);
  const rss = items.map((p) => {
    const url = `https://www.maki.nz/post/${p.slug}/`;
    const d = new Date(p.date + " 12:00 GMT+1200");
    return `    <item>\n      <title>${xml(p.title)}</title>\n      <link>${url}</link>\n      <guid isPermaLink="true">${url}</guid>\n` +
      (isNaN(d) ? "" : `      <pubDate>${d.toUTCString()}</pubDate>\n`) +
      `      <description>${xml(p.excerpt)}</description>\n    </item>`;
  }).join("\n");
  writeFileSync(join(root, "blog", "feed.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n  <channel>\n` +
    `    <title>MĀKI News &amp; Articles</title>\n    <link>https://www.maki.nz/blog/</link>\n` +
    `    <atom:link href="https://www.maki.nz/blog/feed.xml" rel="self" type="application/rss+xml"/>\n` +
    `    <description>Projects, case studies and news from MĀKI Autonomous Systems, New Zealand.</description>\n    <language>en-nz</language>\n` +
    `${rss}\n  </channel>\n</rss>\n`);
  console.log(`blog/feed.xml written with ${items.length} articles.`);
}

// ---------------------------------------------------------------------------
// Cache busting
//
// Pages had drifted to three different ?v= values for the same two files, so a
// returning visitor could be served a stale app.js while another page served a
// fresh one. Stamping every page with a hash of the file's actual contents
// keeps them in step: the query string changes when — and only when — the file
// does.
// ---------------------------------------------------------------------------


let stamped = 0;
for (const file of [...new Set([...SITEMAP.map(([, f]) => f), "404.html", "privacy/index.html", "demo-report/index.html", "kayaksolo/index.html"])]) {
  let html;
  try {
    html = readFileSync(join(root, file), "utf8");
  } catch {
    continue;
  }
  const next = stamp(html);
  if (next !== html) {
    writeFileSync(join(root, file), next);
    stamped++;
  }
}
console.log(`cache-bust stamped ${stamped} file(s): app.js?v=${versions["app.js"]}, styles.css?v=${versions["styles.css"]}, site.js?v=${versions["site.js"]}`);
