// export.mjs — turn an HTML carousel into Instagram-ready PNG slides.
//
// What it does: opens the carousel HTML in a real (headless) browser, waits for
// the fonts to load, finds every `.slide`, and snapshots each one to a PNG at the
// slide's exact size (1080×1350 by default). Deterministic — same input, same output.
//
// Before exporting it runs a VALIDATION pass and warns loudly (per slide) on the
// four failures that otherwise pass silently:
//   • text clipping   — content taller than the fixed 1350px box (overflow:hidden)
//   • broken images   — an <img> that failed to load (renders blank)
//   • fallback fonts  — a requested web font didn't load (Google Fonts blocked, etc.)
//   • leftover slots  — an unfilled "[ placeholder ]" left in the copy
// Warnings don't stop the export. Pass --strict to exit non-zero if any are found.
//
// Usage:
//   node export.mjs                         # exports the default Carousel Post template
//   node export.mjs path/to/carousel.html   # exports a specific carousel
//   node export.mjs carousel.html out/dir    # custom output folder
//   node export.mjs carousel.html --scale=2  # 2× resolution (2160×2700) for extra crispness
//   node export.mjs carousel.html --strict   # treat validation warnings as failures

import { chromium } from 'playwright';
import path from 'node:path';
import fs from 'node:fs';
import url from 'node:url';

const here = path.dirname(url.fileURLToPath(import.meta.url));
const rawArgs = process.argv.slice(2);
const positional = rawArgs.filter((a) => !a.startsWith('--'));
const flags = Object.fromEntries(
  rawArgs
    .filter((a) => a.startsWith('--'))
    .map((f) => {
      const [k, v] = f.replace(/^--/, '').split('=');
      return [k, v ?? true];
    }),
);

const DEFAULT_HTML = path.resolve(
  here,
  '../../assets/Carousel Post Template/Carousel Post.html',
);

const inputHtml = positional[0] ? path.resolve(positional[0]) : DEFAULT_HTML;
if (!fs.existsSync(inputHtml)) {
  console.error(`✗ HTML not found: ${inputHtml}`);
  process.exit(1);
}

const outputDir = positional[1]
  ? path.resolve(positional[1])
  : path.join(path.dirname(inputHtml), 'exports');

const scale = Number(flags.scale ?? 1);
const strict = Boolean(flags.strict);
fs.mkdirSync(outputDir, { recursive: true });

// Runs in the page. Inspects every .slide and returns a list of human-readable
// issues. Kept dependency-free so it's easy to read and trust.
function collectIssues() {
  const out = [];
  const slides = Array.from(document.querySelectorAll('.slide'));

  // Is the requested font available at the WEIGHT actually in use? Checking a
  // guessed weight (e.g. 400) false-positives when the brand only uses 600/700,
  // since Google Fonts only fetches the weights a page references. System fonts
  // count as available, so this never cries wolf over a non-web font.
  const seen = new Set();
  const fontLoaded = (weight, family) => {
    const key = `${weight}|${family}`;
    if (seen.has(key)) return true; // already checked this weight+family this slide
    seen.add(key);
    try {
      return document.fonts.check(`${weight} 32px "${family}"`);
    } catch {
      return true; // if we can't check, don't cry wolf
    }
  };

  slides.forEach((slide, idx) => {
    const n = String(idx + 1).padStart(2, '0');

    // 1. Clipping — content taller than the fixed box.
    const overflow = slide.scrollHeight - slide.clientHeight;
    if (overflow > 2) {
      out.push(`slide ${n}: text/content overflows by ${overflow}px — it is being clipped`);
    }

    // 2. Broken images.
    slide.querySelectorAll('img').forEach((img) => {
      if (!img.complete || img.naturalWidth === 0) {
        out.push(`slide ${n}: image failed to load → ${img.getAttribute('src') || '(no src)'}`);
      }
    });

    // 3. Fallback fonts — the requested family isn't available at the weight in use.
    seen.clear();
    const missing = new Set();
    slide.querySelectorAll('*').forEach((el) => {
      if (!el.textContent || !el.textContent.trim()) return; // only elements that render text
      const cs = getComputedStyle(el);
      const fam = cs.fontFamily.split(',')[0].trim().replace(/^["']|["']$/g, '');
      if (!fam) return;
      // Skip generic CSS keywords — they always "exist".
      if (/^(sans-serif|serif|monospace|system-ui|ui-|cursive|fantasy)$/i.test(fam)) return;
      if (!fontLoaded(cs.fontWeight || '400', fam)) missing.add(fam);
    });
    missing.forEach((fam) => {
      out.push(`slide ${n}: font "${fam}" did not load — rendering in a fallback face`);
    });

    // 4. Leftover "[ placeholder ]" copy.
    const text = slide.innerText || '';
    const m = text.match(/\[[^\]]{2,}\]/g);
    if (m) {
      out.push(`slide ${n}: unfilled placeholder(s) → ${m.slice(0, 3).join('  ')}`);
    }
  });

  return out;
}

async function run() {
  const browser = await chromium.launch();
  const page = await browser.newPage({
    viewport: { width: 1200, height: 1500 },
    deviceScaleFactor: scale,
  });

  await page.goto(url.pathToFileURL(inputHtml).href, { waitUntil: 'networkidle' });
  // make sure web fonts are ready, or text renders in a fallback face
  await page.evaluate(() => (document.fonts ? document.fonts.ready : null));

  const slides = await page.locator('.slide').all();
  if (slides.length === 0) {
    console.error('✗ No .slide elements found in the HTML.');
    await browser.close();
    process.exit(1);
  }

  // ── Validation pass (warn, don't block) ───────────────────────────────
  const issues = await page.evaluate(collectIssues);
  if (issues.length) {
    console.warn(`\n⚠  ${issues.length} validation warning(s) — review before posting:`);
    issues.forEach((msg) => console.warn(`   • ${msg}`));
    console.warn('');
  } else {
    console.log('✓ Validation clean — no clipping, broken images, fallback fonts, or placeholders.');
  }

  console.log(`Found ${slides.length} slides → ${outputDir} (scale ${scale}×)`);
  let i = 0;
  for (const slide of slides) {
    i += 1;
    const name = `${String(i).padStart(2, '0')}-slide.png`;
    await slide.screenshot({ path: path.join(outputDir, name) });
    console.log(`  ✓ ${name}`);
  }

  await browser.close();
  console.log(`Done — ${slides.length} Instagram-ready PNGs in ${outputDir}`);

  if (strict && issues.length) {
    console.error(`✗ --strict: ${issues.length} validation warning(s) — failing.`);
    process.exit(1);
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
