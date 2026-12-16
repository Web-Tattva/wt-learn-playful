/**
 * Generates bespoke Playful Illustrated WebP images (using sharp) and lightweight
 * Lottie JSON animations for the wt-learn-playful demo.
 */
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import sharp from "sharp";

const root = process.cwd();
const imgDir = join(root, "public", "images");
const lottieDir = join(root, "public", "lottie");

mkdirSync(imgDir, { recursive: true });
mkdirSync(lottieDir, { recursive: true });

// Remove wt-base placeholder files if present
for (const old of [
  "placeholder-hero.svg",
  "placeholder-about.svg",
  "placeholder-service-1.svg",
  "placeholder-service-2.svg",
  "placeholder-service-3.svg",
  "placeholder-gallery-1.svg",
  "placeholder-gallery-2.svg",
  "placeholder-gallery-3.svg",
  "placeholder-gallery-4.svg",
]) {
  rmSync(join(imgDir, old), { force: true });
}

type Scene = {
  name: string;
  width: number;
  height: number;
  bg1: string;
  bg2: string;
  accent1: string;
  accent2: string;
  accent3: string;
  motif: "hero" | "blocks" | "paint" | "books" | "science" | "daycare" | "campus" | "music" | "garden" | "circle";
};

function renderSceneSvg(s: Scene): string {
  const { width: w, height: h, bg1, bg2, accent1, accent2, accent3, motif } = s;

  let illustration = "";
  if (motif === "hero") {
    illustration = `
      <circle cx="960" cy="170" r="90" fill="#FDE047" opacity="0.95"/>
      <circle cx="960" cy="170" r="122" fill="#FDE047" opacity="0.25"/>
      <g fill="#FFFFFF" opacity="0.92">
        <ellipse cx="220" cy="160" rx="95" ry="42"/>
        <circle cx="195" cy="140" r="44"/>
        <circle cx="255" cy="138" r="38"/>
        <ellipse cx="700" cy="125" rx="75" ry="32"/>
        <circle cx="680" cy="110" r="34"/>
      </g>
      <path d="M0 640 Q 300 540 620 620 T 1200 580 L 1200 900 L 0 900 Z" fill="#86EFAC"/>
      <path d="M0 710 Q 360 640 760 710 T 1200 680 L 1200 900 L 0 900 Z" fill="#4ADE80"/>
      <!-- Schoolhouse -->
      <rect x="290" y="380" width="380" height="270" rx="28" fill="#FFFBEB" stroke="#F59E0B" stroke-width="8"/>
      <path d="M255 395 L 480 235 L 705 395 Z" fill="${accent1}" stroke="#9A3412" stroke-width="8" stroke-linejoin="round"/>
      <rect x="440" y="510" width="80" height="140" rx="40" fill="#0EA5E9"/>
      <circle cx="360" cy="485" r="34" fill="#BAE6FD" stroke="#0284C7" stroke-width="6"/>
      <circle cx="600" cy="485" r="34" fill="#BAE6FD" stroke="#0284C7" stroke-width="6"/>
      <!-- Rainbow arch -->
      <path d="M 730 650 A 180 180 0 0 1 1090 650" fill="none" stroke="#FB7185" stroke-width="22" stroke-linecap="round"/>
      <path d="M 758 650 A 152 152 0 0 1 1062 650" fill="none" stroke="#FBBF24" stroke-width="22" stroke-linecap="round"/>
      <path d="M 786 650 A 124 124 0 0 1 1034 650" fill="none" stroke="#38BDF8" stroke-width="22" stroke-linecap="round"/>
      <!-- Playful blocks -->
      <rect x="130" y="590" width="74" height="74" rx="16" fill="${accent2}" transform="rotate(-8 167 627)"/>
      <rect x="180" y="530" width="66" height="66" rx="16" fill="${accent3}" transform="rotate(10 213 563)"/>
      <circle cx="910" cy="610" r="34" fill="#F472B6"/>
    `;
  } else if (motif === "blocks") {
    illustration = `
      <rect x="140" y="360" width="160" height="140" rx="24" fill="${accent1}" transform="rotate(-6 220 430)"/>
      <rect x="330" y="320" width="150" height="180" rx="24" fill="${accent2}" transform="rotate(4 405 410)"/>
      <rect x="510" y="375" width="150" height="125" rx="24" fill="${accent3}" transform="rotate(-4 585 437)"/>
      <path d="M220 340 L 295 220 L 370 340 Z" fill="#FBBF24" stroke="#B45309" stroke-width="6" stroke-linejoin="round"/>
      <path d="M 240 240 A 160 160 0 0 1 560 240" fill="none" stroke="#FB7185" stroke-width="26" stroke-linecap="round"/>
      <path d="M 272 240 A 128 128 0 0 1 528 240" fill="none" stroke="#38BDF8" stroke-width="26" stroke-linecap="round"/>
      <circle cx="170" cy="160" r="38" fill="#FDE047"/>
      <circle cx="650" cy="190" r="28" fill="#A78BFA"/>
    `;
  } else if (motif === "paint") {
    illustration = `
      <ellipse cx="380" cy="340" rx="230" ry="155" fill="#FFFBEB" stroke="#F59E0B" stroke-width="8" transform="rotate(-8 380 340)"/>
      <circle cx="250" cy="295" r="38" fill="#FB7185"/>
      <circle cx="345" cy="245" r="36" fill="#FBBF24"/>
      <circle cx="455" cy="255" r="38" fill="#34D399"/>
      <circle cx="525" cy="335" r="36" fill="#38BDF8"/>
      <circle cx="445" cy="415" r="34" fill="#A78BFA"/>
      <circle cx="240" cy="395" r="26" fill="${bg1}"/>
      <!-- Paintbrush -->
      <rect x="500" y="130" width="28" height="260" rx="14" fill="#F97316" transform="rotate(32 514 260)"/>
      <path d="M 380 410 Q 420 385 445 415 Q 410 445 380 410 Z" fill="#0EA5E9"/>
    `;
  } else if (motif === "books") {
    illustration = `
      <rect x="170" y="210" width="220" height="270" rx="20" fill="${accent1}" transform="rotate(-6 280 345)"/>
      <rect x="390" y="195" width="220" height="270" rx="20" fill="#FFFBEB" stroke="${accent2}" stroke-width="8" transform="rotate(5 500 330)"/>
      <line x1="430" y1="255" x2="570" y2="265" stroke="#94A3B8" stroke-width="10" stroke-linecap="round"/>
      <line x1="426" y1="295" x2="565" y2="305" stroke="#CBD5E1" stroke-width="10" stroke-linecap="round"/>
      <line x1="422" y1="335" x2="530" y2="342" stroke="#CBD5E1" stroke-width="10" stroke-linecap="round"/>
      <circle cx="280" cy="310" r="52" fill="#FDE047"/>
      <path d="M256 315 Q280 340 304 315" fill="none" stroke="#9A3412" stroke-width="6" stroke-linecap="round"/>
      <circle cx="620" cy="140" r="36" fill="#F472B6"/>
    `;
  } else if (motif === "science") {
    illustration = `
      <circle cx="400" cy="300" r="150" fill="#FEF3C7" stroke="#F59E0B" stroke-width="10"/>
      <circle cx="400" cy="300" r="105" fill="#E0F2FE"/>
      <path d="M 355 340 Q 400 220 445 340 Z" fill="#34D399"/>
      <circle cx="385" cy="260" r="24" fill="#FB7185"/>
      <circle cx="430" cy="280" r="18" fill="#FBBF24"/>
      <rect x="515" y="405" width="40" height="145" rx="20" fill="#F97316" transform="rotate(-42 535 477)"/>
      <circle cx="175" cy="175" r="32" fill="#A78BFA"/>
      <circle cx="635" cy="165" r="28" fill="#38BDF8"/>
    `;
  } else if (motif === "daycare") {
    illustration = `
      <path d="M160 360 A 240 200 0 0 1 640 360 L 640 480 L 160 480 Z" fill="#FFFBEB" stroke="#F59E0B" stroke-width="8"/>
      <circle cx="400" cy="290" r="76" fill="#FDE047"/>
      <circle cx="250" cy="370" r="44" fill="${accent1}"/>
      <circle cx="550" cy="370" r="44" fill="${accent2}"/>
      <rect x="330" y="390" width="140" height="70" rx="35" fill="${accent3}"/>
      <circle cx="660" cy="145" r="36" fill="#FDE047" opacity="0.9"/>
    `;
  } else if (motif === "campus") {
    illustration = `
      <path d="M0 560 Q 320 470 640 540 T 1200 500 L 1200 800 L 0 800 Z" fill="#86EFAC"/>
      <rect x="230" y="250" width="500" height="310" rx="32" fill="#FFFBEB" stroke="#F59E0B" stroke-width="8"/>
      <path d="M190 270 L 480 110 L 770 270 Z" fill="${accent1}"/>
      <rect x="430" y="400" width="100" height="160" rx="50" fill="#0EA5E9"/>
      <circle cx="330" cy="370" r="42" fill="#BAE6FD" stroke="#0284C7" stroke-width="6"/>
      <circle cx="630" cy="370" r="42" fill="#BAE6FD" stroke="#0284C7" stroke-width="6"/>
      <circle cx="940" cy="430" r="95" fill="#4ADE80"/>
      <rect x="925" y="500" width="30" height="90" rx="12" fill="#B45309"/>
      <circle cx="1010" cy="140" r="64" fill="#FDE047"/>
    `;
  } else if (motif === "music") {
    illustration = `
      <circle cx="290" cy="380" r="64" fill="${accent1}"/>
      <rect x="334" y="160" width="24" height="220" rx="12" fill="${accent1}"/>
      <circle cx="490" cy="340" r="64" fill="${accent2}"/>
      <rect x="534" y="130" width="24" height="210" rx="12" fill="${accent2}"/>
      <path d="M334 175 L 558 145 L 558 190 L 334 220 Z" fill="${accent3}"/>
      <circle cx="170" cy="170" r="30" fill="#FDE047"/>
      <circle cx="650" cy="420" r="38" fill="#34D399"/>
    `;
  } else if (motif === "garden") {
    illustration = `
      <path d="M0 440 Q 250 380 500 430 T 800 400 L 800 600 L 0 600 Z" fill="#86EFAC"/>
      <circle cx="260" cy="350" r="56" fill="#FB7185"/>
      <circle cx="260" cy="350" r="24" fill="#FDE047"/>
      <rect x="252" y="400" width="16" height="90" rx="8" fill="#16A34A"/>
      <circle cx="460" cy="320" r="64" fill="#A78BFA"/>
      <circle cx="460" cy="320" r="28" fill="#FDE047"/>
      <rect x="452" y="380" width="16" height="100" rx="8" fill="#16A34A"/>
      <circle cx="640" cy="150" r="54" fill="#FDE047"/>
    `;
  } else {
    // circle time
    illustration = `
      <circle cx="400" cy="300" r="190" fill="#FEF3C7" stroke="#F59E0B" stroke-width="8" stroke-dasharray="18 14"/>
      <circle cx="400" cy="160" r="46" fill="${accent1}"/>
      <circle cx="535" cy="260" r="46" fill="${accent2}"/>
      <circle cx="480" cy="420" r="46" fill="${accent3}"/>
      <circle cx="320" cy="420" r="46" fill="#34D399"/>
      <circle cx="265" cy="260" r="46" fill="#A78BFA"/>
      <circle cx="400" cy="300" r="42" fill="#FDE047"/>
    `;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
    </defs>
    <rect width="${w}" height="${h}" fill="url(#bg)"/>
    <circle cx="${Math.round(w * 0.12)}" cy="${Math.round(h * 0.18)}" r="${Math.round(w * 0.11)}" fill="#FFFFFF" opacity="0.35"/>
    <circle cx="${Math.round(w * 0.88)}" cy="${Math.round(h * 0.82)}" r="${Math.round(w * 0.14)}" fill="#FFFFFF" opacity="0.35"/>
    ${illustration}
  </svg>`;
}

const scenes: Scene[] = [
  { name: "hero-world.webp", width: 1200, height: 900, bg1: "#FEF3C7", bg2: "#BAE6FD", accent1: "#F97316", accent2: "#FB7185", accent3: "#38BDF8", motif: "hero" },
  { name: "program-playgroup.webp", width: 800, height: 600, bg1: "#FFEDD5", bg2: "#FEF9C3", accent1: "#F97316", accent2: "#38BDF8", accent3: "#34D399", motif: "blocks" },
  { name: "program-nursery.webp", width: 800, height: 600, bg1: "#FCE7F3", bg2: "#FEF3C7", accent1: "#EC4899", accent2: "#F59E0B", accent3: "#38BDF8", motif: "paint" },
  { name: "program-juniorkg.webp", width: 800, height: 600, bg1: "#E0F2FE", bg2: "#EDE9FE", accent1: "#0EA5E9", accent2: "#8B5CF6", accent3: "#F97316", motif: "books" },
  { name: "program-seniorkg.webp", width: 800, height: 600, bg1: "#DCFCE7", bg2: "#E0F2FE", accent1: "#10B981", accent2: "#0EA5E9", accent3: "#F59E0B", motif: "science" },
  { name: "program-daycare.webp", width: 800, height: 600, bg1: "#FEF3C7", bg2: "#FFE4E6", accent1: "#FB7185", accent2: "#38BDF8", accent3: "#34D399", motif: "daycare" },
  { name: "about-campus.webp", width: 1200, height: 800, bg1: "#E0F2FE", bg2: "#FEF9C3", accent1: "#EA580C", accent2: "#0EA5E9", accent3: "#22C55E", motif: "campus" },
  { name: "gallery-1.webp", width: 800, height: 600, bg1: "#FFEDD5", bg2: "#FCE7F3", accent1: "#F97316", accent2: "#EC4899", accent3: "#38BDF8", motif: "paint" },
  { name: "gallery-2.webp", width: 800, height: 600, bg1: "#DCFCE7", bg2: "#FEF9C3", accent1: "#22C55E", accent2: "#F59E0B", accent3: "#0EA5E9", motif: "garden" },
  { name: "gallery-3.webp", width: 800, height: 600, bg1: "#EDE9FE", bg2: "#E0F2FE", accent1: "#8B5CF6", accent2: "#0EA5E9", accent3: "#F472B6", motif: "music" },
  { name: "gallery-4.webp", width: 800, height: 600, bg1: "#FEF3C7", bg2: "#E0F2FE", accent1: "#F97316", accent2: "#38BDF8", accent3: "#FB7185", motif: "circle" },
  { name: "gallery-5.webp", width: 800, height: 600, bg1: "#E0F2FE", bg2: "#DCFCE7", accent1: "#0EA5E9", accent2: "#10B981", accent3: "#F59E0B", motif: "books" },
  { name: "gallery-6.webp", width: 800, height: 600, bg1: "#FFE4E6", bg2: "#FEF3C7", accent1: "#FB7185", accent2: "#F59E0B", accent3: "#8B5CF6", motif: "blocks" },
];

// Minimal valid Lottie JSON animations (bouncing sun + floating star/circle)
const heroLottie = {
  v: "5.7.4",
  fr: 30,
  ip: 0,
  op: 90,
  w: 240,
  h: 240,
  nm: "Playful Sun & Shapes",
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "Sun",
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 1, k: [{ t: 0, s: [0] }, { t: 90, s: [360] }] },
        p: {
          a: 1,
          k: [
            { t: 0, s: [120, 115, 0], to: [0, -6, 0], ti: [0, 6, 0] },
            { t: 45, s: [120, 100, 0], to: [0, 6, 0], ti: [0, -6, 0] },
            { t: 90, s: [120, 115, 0] },
          ],
        },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] },
      },
      shapes: [
        {
          ty: "gr",
          it: [
            { ty: "sr", sy: 1, d: 1, pt: { a: 0, k: 8 }, p: { a: 0, k: [0, 0] }, r: { a: 0, k: 0 }, ir: { a: 0, k: 34 }, is: { a: 0, k: 0 }, or: { a: 0, k: 48 }, os: { a: 0, k: 40 } },
            { ty: "fl", c: { a: 0, k: [0.99, 0.78, 0.18, 1] }, o: { a: 0, k: 100 } },
            { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } },
          ],
        },
      ],
      ip: 0,
      op: 90,
      st: 0,
    },
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: "Orbiting Star",
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 1, k: [{ t: 0, s: [0] }, { t: 90, s: [-180] }] },
        p: {
          a: 1,
          k: [
            { t: 0, s: [56, 70, 0] },
            { t: 45, s: [56, 54, 0] },
            { t: 90, s: [56, 70, 0] },
          ],
        },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { t: 0, s: [90, 90, 100] },
            { t: 45, s: [115, 115, 100] },
            { t: 90, s: [90, 90, 100] },
          ],
        },
      },
      shapes: [
        {
          ty: "gr",
          it: [
            { ty: "sr", sy: 1, d: 1, pt: { a: 0, k: 5 }, p: { a: 0, k: [0, 0] }, r: { a: 0, k: 0 }, ir: { a: 0, k: 10 }, is: { a: 0, k: 0 }, or: { a: 0, k: 22 }, os: { a: 0, k: 20 } },
            { ty: "fl", c: { a: 0, k: [0.96, 0.44, 0.52, 1] }, o: { a: 0, k: 100 } },
            { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } },
          ],
        },
      ],
      ip: 0,
      op: 90,
      st: 0,
    },
    {
      ddd: 0,
      ind: 3,
      ty: 4,
      nm: "Floating Bubble",
      sr: 1,
      ks: {
        o: { a: 0, k: 95 },
        r: { a: 0, k: 0 },
        p: {
          a: 1,
          k: [
            { t: 0, s: [186, 165, 0] },
            { t: 45, s: [186, 148, 0] },
            { t: 90, s: [186, 165, 0] },
          ],
        },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] },
      },
      shapes: [
        {
          ty: "gr",
          it: [
            { ty: "el", d: 1, s: { a: 0, k: [34, 34] }, p: { a: 0, k: [0, 0] } },
            { ty: "fl", c: { a: 0, k: [0.22, 0.74, 0.97, 1] }, o: { a: 0, k: 100 } },
            { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } },
          ],
        },
      ],
      ip: 0,
      op: 90,
      st: 0,
    },
  ],
};

async function main() {
  for (const scene of scenes) {
    const svg = renderSceneSvg(scene);
    const out = join(imgDir, scene.name);
    const info = await sharp(Buffer.from(svg)).webp({ quality: 82 }).toFile(out);
    console.log(`${scene.name}: ${info.width}x${info.height} (${Math.round(info.size / 1024)} KB)`);
  }
  writeFileSync(join(lottieDir, "hero-playful.json"), JSON.stringify(heroLottie));
  console.log("hero-playful.json written");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
