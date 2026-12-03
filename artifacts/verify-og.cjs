const fs = require('node:fs');
const assert = require('node:assert/strict');
const sharp = require('sharp');

(async () => {
  const html = fs.readFileSync('.next/server/app/index.html', 'utf8');
  const base = new URL(process.env.SITE_URL || 'http://localhost:3000');
  for (const tag of [
    'property="og:title" content="Dr. Edu Mourão | Cirurgião-Dentista"',
    'property="og:description"',
    `property="og:image" content="${new URL('/images/og-image.png', base)}"`,
    'property="og:image:width" content="1200"',
    'property="og:image:height" content="630"',
    'property="og:image:type" content="image/png"',
    'name="twitter:card" content="summary_large_image"',
  ]) assert.ok(html.includes(tag), `Missing metadata: ${tag}`);
  const image = await sharp('public/images/og-image.png').metadata();
  assert.equal(image.width, 1200);
  assert.equal(image.height, 630);
  assert.equal(image.format, 'png');
  console.log('PASS: production HTML metadata; PNG 1200 x 630. Origin:', base.origin);
})().catch(error => { console.error(error); process.exitCode = 1; });
