// Draws the Maungatūroto monitoring map on page 2 of the Fonterra booklet.
// Run from the site root:   node fonterra/estuary-map.mjs
//
// Redrawn (not copied) from the estuary water-quality monitoring plan the
// owner supplied (aerial photo with the eight sites). Coordinates are in that
// plan's pixel frame: about 2.3 m per unit (NL–NR is 203 m on the plan).
// Shorelines, bush, rail and road were traced against a 25-unit grid laid over
// the plan, then smoothed. The look is aerial (pasture, bush, estuary water as
// SVG textures) so it reads like the real place; labels and markers sit on top.
// The SVG is written into fonterra/index.html between <!-- map:start/end -->.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const M_PER_UNIT = 2.3;
const VB = { x: 40, y: 0, w: 620, h: 805 };

// ---------- geometry (plan pixel frame), clockwise ----------
const water = [
  // west shore: one near-straight line from the north arm down the south channel
  [110, -10], [112, 20], [117, 60], [127, 110], [139, 161], [154, 221], [171, 286], [186, 345], [195, 380], [199, 412],
  [200, 470], [199, 530], [199, 590], [200, 650], [201, 710], [202, 760], [204, 815],
  // east shore of the south channel
  [312, 815], [310, 772], [307, 742], [302, 700], [300, 650], [300, 600], [300, 550], [301, 512], [303, 482],
  // south shore of the Kaiwaka arm (the rail runs just inland of it)
  [330, 476], [400, 476], [500, 475], [600, 475], [670, 475],
  // north shore of the Kaiwaka arm, then the east shore of the north arm
  [670, 405], [600, 396], [550, 390], [515, 386], [490, 373], [460, 363], [420, 356], [380, 349], [340, 340],
  [312, 325], [292, 305], [272, 283], [250, 253], [232, 220], [224, 170], [216, 110], [208, 55], [204, -10],
];
const bush = [
  // east bank of the north arm and the north shore of the Kaiwaka arm
  [[204, -10], [262, -10], [270, 60], [262, 140], [270, 200], [292, 240], [322, 268], [362, 292], [420, 312], [480, 324],
   [540, 344], [600, 356], [670, 362], [670, 410], [600, 400], [550, 393], [515, 389], [490, 376], [460, 366], [420, 359],
   [380, 352], [340, 343], [312, 327], [292, 307], [272, 285], [250, 255], [232, 222], [224, 170], [216, 110], [208, 55]],
  // west of the junction and the north transect
  [[40, 478], [100, 452], [160, 424], [196, 414], [199, 600], [130, 598], [80, 592], [40, 588]],
  // south-west
  [[40, 588], [78, 594], [72, 680], [84, 760], [62, 815], [40, 815]],
  [[176, 600], [199, 600], [203, 815], [184, 815], [178, 700]],
  // south-east, along the east bank of the south channel
  [[302, 590], [340, 604], [395, 614], [430, 640], [470, 660], [520, 650], [562, 672], [602, 722], [622, 782], [600, 815], [312, 815], [306, 740], [302, 680]],
  // clumps and shelter belts in the paddocks
  [[46, 150], [80, 146], [96, 164], [76, 176], [50, 172]],
  [[54, 202], [78, 198], [84, 226], [60, 232]],
  [[86, 322], [104, 318], [110, 352], [92, 358]],
  [[103, 352], [150, 342], [172, 392], [140, 402], [110, 392]],
  [[397, 0], [404, 0], [404, 168], [397, 168]],
  [[328, 112], [395, 116], [395, 124], [328, 121]],
  [[330, 640], [380, 630], [396, 664], [350, 668]],
  [[470, 540], [500, 532], [510, 560], [478, 566]],
  [[600, 560], [640, 548], [660, 580], [620, 596]],
];
const rail = [[2, 10], [40, 20], [80, 30], [96, 48], [104, 89], [102, 143], [101, 179], [107, 202], [136, 244], [161, 293],
  [176, 340], [190, 378], [202, 406], [248, 447], [290, 470], [328, 479], [400, 484], [500, 487], [600, 490], [670, 497]];
const bridge = [[199, 404], [303, 477]];
const road = [[266, 262], [270, 235], [281, 207], [300, 188], [328, 176], [380, 196], [431, 212], [473, 222], [524, 222], [555, 207], [597, 204], [670, 203]];
const track = [[548, 164], [600, 150], [670, 135]];
const houses = [[562, 158, 9, 6], [578, 166, 7, 6]];

const SITES = [ // id, label, x, y, group, label side
  ["SR", "SR", 303, 744, "rw", "r"], ["SC", "SC", 262, 752, "rw", "b"], ["SL", "SL", 211, 761, "rw", "l"],
  ["NL", "NL", 200, 544, "rw", "l"], ["NC", "NC", 242, 541, "rw", "t"], ["NR", "NR", 287, 540, "rw", "r"],
  ["KW", "Kaiwaka", 557, 440, "far", "t"], ["GU", "Gundries", 120, 33, "far", "r"],
];
const DISCHARGE = [216, 652];
const LAUNCH = [199, 671];  // west bank, just south of the discharge (owner, 2026-11-27)
const START = [207, 667];
// The owner's planned visit, converted from the route drawn on the monitoring
// plan: up the west side to NL and on to Gundries, back down the east side of
// the north arm and out to Kaiwaka, back to NC and NR, down the east side to
// SR, across SC and SL, and home.
const ROUTE = [
  START, [207, 587], "NL", [205, 474], [226, 381], [234, 342], [222, 265], [199, 179], [168, 109], [133, 55], "GU",
  [176, 125], [211, 234], [242, 327], [281, 373], [312, 393], [389, 400], [482, 420], "KW",
  [529, 428], [436, 426], [327, 428], [281, 434], [265, 459], [254, 505], "NC", [257, 530], "NR",
  [273, 591], [277, 676], [300, 738], "SR", "SC", "SL", [207, 707], [207, 680], START,
];

// ---------- helpers ----------
const f = (v) => (Math.round(v * 10) / 10).toString();
function smooth(pts, closed, t = 0.5) { // Catmull-Rom through every point, as cubic Béziers
  const n = pts.length, P = (i) => pts[closed ? (i + n) % n : Math.max(0, Math.min(n - 1, i))];
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    const c1 = [p1[0] + (p2[0] - p0[0]) * t / 3, p1[1] + (p2[1] - p0[1]) * t / 3];
    const c2 = [p2[0] - (p3[0] - p1[0]) * t / 3, p2[1] - (p3[1] - p1[1]) * t / 3];
    d += `C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d + (closed ? "Z" : "");
}
const site = (id) => SITES.find((s) => s[0] === id);
const routePts = ROUTE.map((p) => (typeof p === "string" ? [site(p)[2], site(p)[3]] : p));

// Texture: fractal noise mapped to a colour range, clipped to the shape it is applied to.
// lo/hi are RGB 0–255 for noise 0 and 1; freq sets the grain.
function texture(id, freq, oct, seed, lo, hi, gamma = 1) {
  const row = (k) => `${f((hi[k] - lo[k]) / 255 * 2)} 0 0 0 ${f((lo[k] - (hi[k] - lo[k]) * 0.5) / 255 * 1000 / 1000)}`;
  return `<filter id="${id}" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="${oct}" seed="${seed}" result="n"/>
      <feComponentTransfer in="n" result="g"><feFuncR type="gamma" exponent="${gamma}"/></feComponentTransfer>
      <feColorMatrix in="g" type="matrix" values="${row(0)}  ${row(1)}  ${row(2)}  0 0 0 0 1" result="c"/>
      <feComposite in="c" in2="SourceGraphic" operator="in"/>
    </filter>`;
}

// ---------- labels and markers ----------
function label(s) {
  const [id, text, x, y, g, side] = s;
  const w = text.length * 10.5 + 18, h = 24, off = 18;
  let lx = x, ly = y, anchor = "middle";
  if (side === "r") { lx = x + off; anchor = "start"; }
  if (side === "l") { lx = x - off; anchor = "end"; }
  if (side === "t") ly = y - off - 4;
  if (side === "b") ly = y + off + 6;
  const rx = anchor === "start" ? lx : anchor === "end" ? lx - w : lx - w / 2;
  return `<g class="mm-lab ${g}" data-site="${id}"><rect x="${f(rx)}" y="${f(ly - h / 2)}" width="${f(w)}" height="${h}" rx="12"/><text x="${f(rx + w / 2)}" y="${f(ly + 6)}">${text}</text></g>`;
}
function marker(s) {
  const [id, , x, y, g] = s;
  const far = g === "far" ? `<path class="sig" d="M${x + 9} ${y - 14} a9 9 0 0 1 9 9 M${x + 9} ${y - 21} a16 16 0 0 1 16 16"/>` : "";
  return `<g class="mm-site ${g}" data-site="${id}" transform="translate(${x} ${y})"><circle class="halo" r="17"/><circle class="dot" r="9"/></g>${far}`;
}

const scaleUnits = 200 / M_PER_UNIT; // 200 m
const waterD = smooth(water, true, 0.45);
const svg = `<svg class="mm-svg" viewBox="${VB.x} ${VB.y} ${VB.w} ${VB.h}" role="img" aria-label="Map of the eight water-quality monitoring sites in the estuary: north and south transects either side of the discharge, plus Gundries up the northern arm and Kaiwaka up the eastern arm">
  <defs>
    ${texture("mm-tx-past", 0.022, 3, 4, [108, 132, 78], [150, 166, 104])}
    ${texture("mm-tx-bush", 0.07, 2, 9, [32, 54, 34], [70, 96, 58], 1.15)}
    ${texture("mm-tx-water", 0.009, 2, 2, [44, 88, 86], [78, 124, 118])}
    <clipPath id="mm-clip"><rect x="${VB.x}" y="${VB.y}" width="${VB.w}" height="${VB.h}" rx="10"/></clipPath>
  </defs>
  <g clip-path="url(#mm-clip)">
    <rect x="${VB.x}" y="${VB.y}" width="${VB.w}" height="${VB.h}" fill="#000" filter="url(#mm-tx-past)"/>
    <g filter="url(#mm-tx-bush)">${bush.map((p) => `<path d="${smooth(p, true, 0.4)}"/>`).join("")}</g>
    <path class="mm-road-c" d="${smooth(road, false)}"/><path class="mm-road" d="${smooth(road, false)}"/>
    <path class="mm-road-c thin" d="${smooth(track, false)}"/><path class="mm-road thin" d="${smooth(track, false)}"/>
    ${houses.map(([x, y, w, h]) => `<rect class="mm-house" x="${x}" y="${y}" width="${w}" height="${h}"/>`).join("")}
    <path class="mm-shore" d="${waterD}"/>
    <path d="${waterD}" filter="url(#mm-tx-water)"/>
    <path class="mm-rail-c" d="${smooth(rail, false)}"/><path class="mm-rail" d="${smooth(rail, false)}"/>
    <line class="mm-bridge" x1="${bridge[0][0]}" y1="${bridge[0][1]}" x2="${bridge[1][0]}" y2="${bridge[1][1]}"/>
    <text class="mm-place" x="520" y="242" transform="rotate(-3 520 242)">Point Curtis Rd</text>
    <text class="mm-place" x="452" y="508">North Auckland Line (rail)</text>
    <path class="mm-transect" d="M${site("NL")[2] - 10} ${site("NL")[3] + 1} L${site("NR")[2] + 10} ${site("NR")[3] - 1}"/>
    <path class="mm-transect" d="M${site("SL")[2] - 8} ${site("SL")[3] + 1} L${site("SR")[2] + 10} ${site("SR")[3] - 2}"/>
    <text class="mm-tr" x="${site("NR")[2] + 72}" y="${site("NR")[3] + 32}">North transect</text>
    <text class="mm-tr" x="${site("SR")[2] + 64}" y="${site("SR")[3] + 34}">South transect</text>
    <path class="mm-route" d="${smooth(routePts, false, 0.5)}"/>
    <path class="mm-done" d="${smooth(routePts, false, 0.5)}"/>
    <g class="mm-dis" transform="translate(${DISCHARGE[0]} ${DISCHARGE[1]})"><circle class="rip r1" r="10"/><circle class="rip r2" r="10"/><rect x="-7" y="-7" width="14" height="14" rx="2" transform="rotate(45)"/></g>
    ${SITES.map(marker).join("")}
    <g class="mm-lab dis"><rect x="${DISCHARGE[0] + 16}" y="${DISCHARGE[1] - 12}" width="94" height="24" rx="12"/><text x="${DISCHARGE[0] + 63}" y="${DISCHARGE[1] + 6}">Discharge</text></g>
    <g class="mm-launch" transform="translate(${LAUNCH[0]} ${LAUNCH[1]})"><circle r="11"/><path d="M-5 3 L5 3 L3 -1 L-3 -1 Z M0 -1 V-7 L4 -4"/></g>
    <g class="mm-lab launch"><rect x="${LAUNCH[0] - 98}" y="${LAUNCH[1] - 12}" width="82" height="24" rx="12"/><text x="${LAUNCH[0] - 57}" y="${LAUNCH[1] + 6}">Launch</text></g>
    ${SITES.map(label).join("")}
    <g class="mm-usv"><circle class="ping" r="16"/><path d="M-13 -7 L8 -7 L15 0 L8 7 L-13 7 Z"/></g>
    <g class="mm-north" transform="translate(${VB.x + VB.w - 34} 34)"><circle r="20"/><path d="M0 -13 L7 9 L0 4 L-7 9 Z"/><text y="42">N</text></g>
    <g class="mm-scale" transform="translate(${VB.x + 20} ${VB.y + VB.h - 22})"><rect width="${f(scaleUnits)}" height="6"/><rect width="${f(scaleUnits / 2)}" height="6" class="half"/><text x="${f(scaleUnits + 10)}" y="7">200 m</text></g>
  </g>
</svg>`;

const page = join(root, "fonterra/index.html");
let html = readFileSync(page, "utf8");
if (!/<!-- map:start -->[\s\S]*?<!-- map:end -->/.test(html)) throw new Error("map markers missing from fonterra/index.html");
html = html.replace(/(<!-- map:start -->)[\s\S]*?(<!-- map:end -->)/, `$1${svg}$2`);
writeFileSync(page, html);
console.log(`map written (${(svg.length / 1024).toFixed(1)} KB); 200 m = ${f(scaleUnits)} units`);
