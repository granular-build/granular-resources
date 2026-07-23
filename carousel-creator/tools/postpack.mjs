// postpack.mjs — bundle a carousel into a scheduler-ready "publish pack".
//
// Reads meta.json (caption, hashtags, comment-to-DM CTA) + the exported slide PNGs,
// and writes a publish/ folder: ordered slides, caption.txt, first-comment.txt, and
// post.csv (a Publer-aligned bulk-import row). Run the exporter first so exports/ exists.
//
// Guardrail-aware: hashtags go in the FIRST COMMENT (not the caption), and the
// comment-to-DM CTA goes in the caption so people actually act on it.
//
// Usage:
//   node postpack.mjs                          # default Carousel Post Template
//   node postpack.mjs "path/to/carousel-dir"   # a folder with meta.json + exports/

import fs from 'node:fs';
import path from 'node:path';
import url from 'node:url';

const here = path.dirname(url.fileURLToPath(import.meta.url));
const DEFAULT_DIR = path.resolve(here, '../../assets/Carousel Post Template');
const dir = process.argv[2] ? path.resolve(process.argv[2]) : DEFAULT_DIR;

const metaPath = path.join(dir, 'meta.json');
if (!fs.existsSync(metaPath)) {
  console.error(`✗ meta.json not found in ${dir}`);
  process.exit(1);
}
const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));

const exportsDir = path.join(dir, 'exports');
const slides = fs.existsSync(exportsDir)
  ? fs.readdirSync(exportsDir).filter((f) => /\d+-slide\.png$/i.test(f)).sort()
  : [];
if (slides.length === 0) {
  console.error(`✗ No exported slides in ${exportsDir}. Run "node export.mjs" first.`);
  process.exit(1);
}

const outDir = path.join(dir, 'publish');
const slidesOut = path.join(outDir, 'slides');
fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(slidesOut, { recursive: true });
slides.forEach((f) => fs.copyFileSync(path.join(exportsDir, f), path.join(slidesOut, f)));

// Caption = value body + the comment-to-DM CTA (hashtags live in the first comment).
const cta = meta.cta || {};
const ctaLine = cta.line || (cta.keyword ? `Comment "${cta.keyword}" and I'll DM it to you.` : '');
const caption = [meta.caption?.trim(), ctaLine].filter(Boolean).join('\n\n');
fs.writeFileSync(path.join(outDir, 'caption.txt'), caption + '\n');

// First comment = 3–6 varied hashtags + optional save-prompt line.
const tags = (meta.hashtags || []).slice(0, 6);
const firstComment = [tags.join(' '), cta.commentEcho].filter(Boolean).join('\n\n');
fs.writeFileSync(path.join(outDir, 'first-comment.txt'), firstComment + '\n');

// Publer-aligned bulk-import row (adjust columns to Publer's current template if needed).
const esc = (s = '') => `"${String(s).replace(/"/g, '""')}"`;
const media = slides.map((f) => `slides/${f}`).join(' | ');
const header = ['Date', 'Time', 'Type', 'Text', 'Media', 'First Comment'];
const row = [
  meta.schedule?.date || '',
  meta.schedule?.time || '',
  meta.type || 'carousel',
  caption,
  media,
  firstComment,
];
fs.writeFileSync(
  path.join(outDir, 'post.csv'),
  header.map(esc).join(',') + '\n' + row.map(esc).join(',') + '\n',
);

console.log(`✓ Publish pack ready → ${outDir}`);
console.log(`  slides/ (${slides.length} PNGs)  ·  caption.txt  ·  first-comment.txt  ·  post.csv`);
