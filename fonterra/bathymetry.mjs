// Builds the demo wastewater-pond bathymetry used on page 4 of the Fonterra
// capability booklet. Run from the site root:   node fonterra/bathymetry.mjs
//
// Everything here is SYNTHETIC demo data (no client survey is used): a lined
// treatment lagoon with batters, a design floor and a sludge layer that builds
// up near the inlet. It writes:
//   assets/fonterra/pond-depth.png  the depth surface (hill-shaded) on an aerial-style surround
//   fonterra/index.html             the vector overlay (contours, survey lines, structures)
//                                    and the A–A′ cross-section, between the
//                                    <!-- bathy:… --> / <!-- section:… --> markers
// It also prints the demo volumes quoted in the booklet.
import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { deflateSync } from "node:zlib";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const W = 1000, H = 540;
const M_PER_PX = 0.2;                       // 760 px pond = 152 m
const P = { x0: 120, x1: 880, y0: 62, y1: 478, r: 70 };

// ---------- fields ----------
function sdPond(x, y) {                      // + inside the waterline, px
  const cx = (P.x0 + P.x1) / 2, cy = (P.y0 + P.y1) / 2;
  const hx = (P.x1 - P.x0) / 2 - P.r, hy = (P.y1 - P.y0) / 2 - P.r;
  const qx = Math.abs(x - cx) - hx, qy = Math.abs(y - cy) - hy;
  const out = Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - P.r;
  return -out;
}
function hash(i, j) { let h = (i * 374761393 + j * 668265263) ^ 0x5bd1e995; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967295; }
function vnoise(x, y) {
  const i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j;
  const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
  const a = hash(i, j), b = hash(i + 1, j), c = hash(i, j + 1), d = hash(i + 1, j + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
function fbm(x, y, oct = 4) { let s = 0, a = 0.5, f = 1; for (let k = 0; k < oct; k++) { s += a * vnoise(x * f, y * f); a *= 0.5; f *= 2.03; } return s; }
const g2 = (x, y, cx, cy, sx, sy) => Math.exp(-(((x - cx) ** 2) / (2 * sx * sx) + ((y - cy) ** 2) / (2 * sy * sy)));
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

const AER = [[455, 206], [700, 342]];
const SY = 270;                             // section A–A′ runs along this row       // floating aerators
function designDepth(x, y, s) {              // liner floor below water surface, m
  const floor = 3.35 + 0.3 * (x - P.x0) / (P.x1 - P.x0);
  const k = s / 62;                           // batter, softened at the toe
  const t = k >= 1 ? 1 : k <= 0 ? 0 : k * (2 - k);
  return floor * t;
}
function sludge(x, y, s) {                    // sludge thickness, m
  let t = 2.05 * g2(x, y, 225, 270, 140, 110) + 0.8 * g2(x, y, 430, 395, 160, 75) + 0.35 * g2(x, y, 770, 140, 120, 80);
  t += 0.22 + 0.28 * (fbm(x / 70, y / 70, 3) - 0.5);
  AER.forEach(([ax, ay]) => { t *= 1 - 0.8 * g2(x, y, ax, ay, 34, 34); });
  return Math.max(0, t) * smooth(8, 75, s);
}
function waterDepth(x, y) {
  const s = sdPond(x, y);
  if (s <= 0) return 0;
  const d = designDepth(x, y, s);
  return Math.max(0, d - Math.min(sludge(x, y, s), d - 0.05));
}

// ---------- colour ----------
const RAMP = [ // depth m -> colour (shallow pale to deep navy, light blue in the middle)
  [0.0, [233, 241, 196]], [0.5, [190, 226, 178]], [1.0, [133, 205, 186]], [1.6, [86, 178, 196]],
  [2.2, [64, 146, 190]], [2.8, [52, 110, 165]], [3.4, [40, 76, 132]], [4.0, [28, 50, 96]],
];
function ramp(d) {
  for (let i = 1; i < RAMP.length; i++) if (d <= RAMP[i][0]) {
    const [d0, c0] = RAMP[i - 1], [d1, c1] = RAMP[i], t = (d - d0) / (d1 - d0);
    return c0.map((v, k) => v + (c1[k] - v) * t);
  }
  return RAMP[RAMP.length - 1][1];
}
const mix = (a, b, t) => a.map((v, k) => v + (b[k] - v) * t);

// ---------- raster ----------
const depth = new Float32Array(W * H);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) depth[y * W + x] = waterDepth(x + 0.5, y + 0.5);
const img = Buffer.alloc((W * 3 + 1) * H);
const L = [-0.6, -0.7, 0.62]; const Ln = Math.hypot(...L); L.forEach((v, i) => (L[i] = v / Ln));
for (let y = 0; y < H; y++) {
  img[y * (W * 3 + 1)] = 0;
  for (let x = 0; x < W; x++) {
    const s = sdPond(x + 0.5, y + 0.5);
    let c;
    if (s > 0) {
      const d = depth[y * W + x];
      const dx = (depth[y * W + Math.min(W - 1, x + 1)] - depth[y * W + Math.max(0, x - 1)]) / (2 * M_PER_PX);
      const dy = (depth[Math.min(H - 1, y + 1) * W + x] - depth[Math.max(0, y - 1) * W + x]) / (2 * M_PER_PX);
      const ex = 7; // vertical exaggeration for the shading only
      const n = [dx * ex, dy * ex, 1], nl = Math.hypot(...n); // elevation = -depth
      const sh = (n[0] * L[0] + n[1] * L[1] + n[2] * L[2]) / nl;
      c = ramp(d).map((v) => v * (0.62 + 0.48 * sh));
      c = mix(c, [255, 255, 255], 0.04 * fbm(x / 9, y / 9, 2)); // a little sounding texture
    } else if (s > -3) {
      c = [52, 62, 56];                                       // liner / waterline
    } else if (s > -17) {
      const n = fbm(x / 6, y / 6, 3);
      c = mix([118, 128, 86], [150, 152, 110], n);             // batter above water
      c = mix(c, [86, 96, 70], smooth(-6, -3, s) * 0.6);
    } else if (s > -41) {
      const n = fbm(x / 3, y / 3, 3);
      c = mix([176, 164, 138], [206, 196, 172], n);            // gravel crest track
      const rut = Math.abs(s + 29) < 3 ? 0.12 : 0;
      c = mix(c, [150, 138, 112], rut + 0.25 * smooth(-20, -17, s));
    } else {
      const n = fbm(x / 40, y / 40, 4), m = fbm(x / 5, y / 5, 2);
      c = mix([84, 112, 58], [122, 146, 78], n * 0.75 + m * 0.35);  // pasture
      if (Math.abs(s + 44) < 2) c = mix(c, [70, 90, 50], 0.5);     // verge
    }
    const o = y * (W * 3 + 1) + 1 + x * 3;
    img[o] = Math.max(0, Math.min(255, c[0])); img[o + 1] = Math.max(0, Math.min(255, c[1])); img[o + 2] = Math.max(0, Math.min(255, c[2]));
  }
}
const CRC = new Uint32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
const crc32 = (b) => { let c = 0xffffffff; for (const v of b) c = CRC[(c ^ v) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type), data]); const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
}
const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(W, 0); ihdr.writeUInt32BE(H, 4); ihdr[8] = 8; ihdr[9] = 2;
const png = Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", ihdr), chunk("IDAT", deflateSync(img, { level: 9 })), chunk("IEND", Buffer.alloc(0))]);
mkdirSync(join(root, "assets/fonterra"), { recursive: true });
writeFileSync(join(root, "assets/fonterra/pond-depth.png"), png);

// ---------- contours (marching squares, joined into polylines) ----------
const G = 4, gw = Math.floor(W / G) + 1, gh = Math.floor(H / G) + 1;
const gd = new Float32Array(gw * gh);
for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) gd[j * gw + i] = waterDepth(i * G, j * G);
function contour(level) {
  const segs = [];
  const at = (i, j) => gd[j * gw + i];
  const lerp = (x0, y0, v0, x1, y1, v1) => { const t = (level - v0) / (v1 - v0); return [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t]; };
  for (let j = 0; j < gh - 1; j++) for (let i = 0; i < gw - 1; i++) {
    const a = at(i, j), b = at(i + 1, j), c = at(i + 1, j + 1), d = at(i, j + 1);
    const idx = (a > level) | ((b > level) << 1) | ((c > level) << 2) | ((d > level) << 3);
    if (idx === 0 || idx === 15) continue;
    const x = i * G, y = j * G;
    const E = { t: () => lerp(x, y, a, x + G, y, b), r: () => lerp(x + G, y, b, x + G, y + G, c), b: () => lerp(x, y + G, d, x + G, y + G, c), l: () => lerp(x, y, a, x, y + G, d) };
    const key = { t: `h${i},${j}`, b: `h${i},${j + 1}`, l: `v${i},${j}`, r: `v${i + 1},${j}` };
    const pairs = { 1: ["l", "t"], 2: ["t", "r"], 3: ["l", "r"], 4: ["r", "b"], 6: ["t", "b"], 7: ["l", "b"], 8: ["b", "l"], 9: ["b", "t"], 11: ["b", "r"], 12: ["r", "l"], 13: ["r", "t"], 14: ["t", "l"] };
    const add = (p, q) => segs.push([key[p], E[p](), key[q], E[q]()]);
    if (idx === 5) { add("l", "t"); add("r", "b"); } else if (idx === 10) { add("t", "r"); add("b", "l"); } else add(...pairs[idx]);
  }
  // join segments that share an edge key
  const byKey = new Map();
  segs.forEach((s, n) => { [s[0], s[2]].forEach((k) => { if (!byKey.has(k)) byKey.set(k, []); byKey.get(k).push(n); }); });
  const used = new Uint8Array(segs.length), lines = [];
  for (let n = 0; n < segs.length; n++) {
    if (used[n]) continue; used[n] = 1;
    const line = [segs[n][1], segs[n][3]]; let head = segs[n][0], tail = segs[n][2];
    for (const end of ["tail", "head"]) {
      for (;;) {
        const k = end === "tail" ? tail : head;
        const nx = (byKey.get(k) || []).find((m) => !used[m]);
        if (nx === undefined) break;
        used[nx] = 1; const s = segs[nx];
        const [nk, np] = s[0] === k ? [s[2], s[3]] : [s[0], s[1]];
        if (end === "tail") { line.push(np); tail = nk; } else { line.unshift(np); head = nk; }
      }
    }
    if (line.length > 6) lines.push(line);
  }
  return lines;
}
const f1 = (v) => (Math.round(v * 10) / 10).toString();
const pathOf = (pts) => "M" + pts.map((p) => f1(p[0]) + " " + f1(p[1])).join("L");
let contours = "", labels = "";
for (let lv = 0.5; lv <= 3.51; lv += 0.5) {
  const major = Math.abs(lv - Math.round(lv)) < 1e-6;
  const lines = contour(lv);
  contours += `<path class="${major ? "c-major" : "c-minor"}" d="${lines.map(pathOf).join("")}"/>`;
  if (major) lines.filter((l) => l.length > 40).forEach((l) => {
    // label where the line is furthest from the batter, so labels don't stack up at the edge
    let p = l[0], best = -1;
    l.forEach((q, k) => { const v = sdPond(q[0], q[1]) - 0.02 * Math.abs(k - l.length / 2) - (Math.abs(q[1] - SY) < 22 ? 60 : 0); if (v > best) { best = v; p = q; } });
    if (best < 40) return;
    labels += `<text x="${f1(p[0])}" y="${f1(p[1] + 4)}">${lv.toFixed(1)}</text>`;
  });
}

// ---------- survey lines (boustrophedon, inside the waterline) ----------
let track = [];
let down = true;
for (let x = 136; x <= 866; x += 22) {
  const ys = [];
  for (let y = P.y0; y <= P.y1; y += 6) { const wob = 1.4 * Math.sin(y / 23 + x / 9); if (sdPond(x + wob, y) > 7) ys.push([x + wob, y]); }
  if (!ys.length) continue;
  track.push(...(down ? ys : ys.reverse()));
  down = !down;
}
const trackPath = pathOf(track);

// ---------- cross-section A–A′ along y = 300 ----------
const sx0 = 96, sx1 = 904;
const X = (x) => 60 + (x - sx0) / (sx1 - sx0) * 900;     // map px -> section px
const D = (d) => 40 + d * 36;                             // depth m -> section px (water surface at 46)
const surf = [], top = [], floor = [];
for (let x = sx0; x <= sx1; x += 4) {
  const s = sdPond(x, SY);
  if (s > 0) { const dd = designDepth(x, SY, s); const wd = waterDepth(x, SY); floor.push([X(x), D(dd)]); top.push([X(x), D(wd)]); }
  else { const e = Math.min(1.3, -s * M_PER_PX * 1.3 / 3.2); surf.push([X(x), D(-e)]); floor.push([X(x), D(-e)]); top.push([X(x), D(-e)]); }
}
const poly = (a, b) => "M" + a.concat(b.slice().reverse()).map((p) => f1(p[0]) + " " + f1(p[1])).join("L") + "Z";
const water = top.filter((p) => p[1] > D(0) + 0.01);
const wx0 = water[0][0] - 2, wx1 = water[water.length - 1][0] + 2;
const sectionSvg = `<svg class="section-svg" viewBox="0 0 1000 214" role="img" aria-label="Cross-section A to A prime through the demo pond, showing the water, the sludge layer and the pond floor">
  <defs><pattern id="sl" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="8" height="8" fill="#9a7b55"/><line x1="0" y1="0" x2="0" y2="8" stroke="#86684447" stroke-width="3"/></pattern>
  <pattern id="gr" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><rect width="10" height="10" fill="#e9e4d8"/><line x1="0" y1="0" x2="0" y2="10" stroke="#d3ccbb" stroke-width="2"/></pattern></defs>
  <g class="s-grid">${[1, 2, 3, 4].map((d) => `<line x1="60" x2="960" y1="${D(d)}" y2="${D(d)}"/>`).join("")}</g>
  <path d="${poly(floor, floor.map((p) => [p[0], 204]))}" fill="url(#gr)"/>
  <path d="M${f1(wx0)} ${D(0)}L${f1(wx1)} ${D(0)}${top.filter((p) => p[0] >= wx0 && p[0] <= wx1).reverse().map((p) => "L" + f1(p[0]) + " " + f1(p[1])).join("")}Z" fill="#cfe8f0"/>
  <path d="${poly(top, floor)}" fill="url(#sl)"/>
  <path class="s-floor" d="${pathOf(floor)}"/>
  <path class="s-top" d="${pathOf(top.filter((p) => p[0] > wx0 && p[0] < wx1))}"/>
  <line class="s-surf" x1="${f1(wx0)}" x2="${f1(wx1)}" y1="${D(0)}" y2="${D(0)}"/>
  <g class="s-ax">${[0, 1, 2, 3, 4].map((d) => `<text x="52" y="${D(d) + 4}">${d}</text>`).join("")}<text x="18" y="${D(2) + 4}" transform="rotate(-90 18 ${D(2)})" text-anchor="middle">Depth (m)</text></g>
  <g class="s-lab"><text x="${X(560)}" y="${D(0.75)}">Water</text><text x="${X(205)}" y="${D(2.9)}" class="on-dark">Sludge layer</text><text x="${X(640)}" y="${D(3.95)}">Pond floor</text><text x="${X(560)}" y="${D(0) - 10}" class="blue">Water surface</text></g>
  <g class="s-end"><text x="${X(sx0) - 2}" y="24">A</text><text x="${X(sx1) - 14}" y="24">A′</text></g>
  <text class="s-note" x="960" y="212" text-anchor="end">Vertical scale exaggerated ×10 · 0 m to 150 m along the section</text>
</svg>`;

const ox = 120, oy = 270;
const overlaySvg = `<svg class="bathy-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Demo bathymetric survey of a wastewater pond: depth colours, 0.5 m contours and the USV survey lines">
  <path class="track" d="${trackPath}"/>
  <g class="contours">${contours}</g>
  <g class="c-lab">${labels}</g>
  <g class="aer">${AER.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="15"/><circle cx="${x}" cy="${y}" r="6" class="hub"/><circle cx="${x}" cy="${y}" r="24" class="rip"/>`).join("")}</g>
  <g class="struct"><rect x="${ox - 22}" y="${oy - 9}" width="26" height="18" rx="2"/><line x1="${ox - 60}" y1="${oy}" x2="${ox - 22}" y2="${oy}" class="pipe"/>
    <rect x="${P.x1 - 4}" y="${380}" width="26" height="18" rx="2"/><line x1="${P.x1 + 22}" y1="389" x2="${P.x1 + 62}" y2="389" class="pipe"/></g>
  <g class="sect"><line x1="${sx0}" y1="${SY}" x2="${sx1}" y2="${SY}"/><text x="${sx0 - 4}" y="${SY - 10}">A</text><text x="${sx1 - 14}" y="${SY - 10}">A′</text></g>
  <g class="tag"><text x="${ox - 30}" y="${oy + 30}">Inlet</text><text x="${P.x1 - 10}" y="${418}">Outlet</text><text x="${AER[0][0] + 30}" y="${AER[0][1] + 5}">Aerator</text></g>
</svg>`;

// ---------- demo volumes ----------
let vWater = 0, vSludge = 0, area = 0;
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  const s = sdPond(x + 0.5, y + 0.5); if (s <= 0) continue;
  const dd = designDepth(x + 0.5, y + 0.5, s), wd = depth[y * W + x];
  vWater += wd; vSludge += dd - wd; area++;
}
const A = M_PER_PX * M_PER_PX;
console.log(`pond-depth.png ${(png.length / 1024).toFixed(0)} KB`);
console.log(`demo pond: area ${(area * A).toFixed(0)} m², water ${(vWater * A).toFixed(0)} m³, sludge ${(vSludge * A).toFixed(0)} m³ (${(100 * vSludge / (vWater + vSludge)).toFixed(1)}% of capacity)`);

const page = join(root, "fonterra/index.html");
let html = readFileSync(page, "utf8");
const put = (name, body) => { html = html.replace(new RegExp(`(<!-- ${name}:start -->)[\\s\\S]*?(<!-- ${name}:end -->)`), `$1${body}$2`); };
put("bathy", overlaySvg); put("section", sectionSvg);
writeFileSync(page, html);
console.log("overlay + section written into fonterra/index.html");
