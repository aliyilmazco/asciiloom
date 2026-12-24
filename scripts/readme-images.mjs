// Rebuilds the README artwork from docs/images/planet.svg with the compiled CLI:
//   docs/images/hero-{dark,light}.svg            image on the left, its ASCII rendering on the right
//   docs/images/styles/<style>-{dark,light}.svg  one card per character style
// Run `npm run readme:images` after changing the source image, a ramp, or a renderer.
import { execFile } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { toSvg } from '../dist-cli/core/svg.js';

const execFileAsync = promisify(execFile);
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const imagesDirectory = join(root, 'docs/images');
const sourcePath = join(imagesDirectory, 'planet.svg');

const FONT_STACK =
  "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', monospace";
const THEMES = [
  { name: 'dark', foreground: '#fff04f', background: '#0c0b04' },
  { name: 'light', foreground: '#3a2f0a', background: '#faf7e6' },
];

const CARD_STYLES = [
  'readme',
  'shape',
  'detailed',
  'blocks-fine',
  'braille',
  'structure',
  'matrix',
];
const CARD_COLUMNS = 88;

// The hero is a grid of 8 × 16 px cells. Between the two columns below, an ordered Bayer matrix
// decides cell by cell whether the picture or its character shows.
const HERO = { columns: 140, rows: 28, cellWidth: 8, cellHeight: 16, fadeFrom: 52, fadeTo: 84 };
const BAYER = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

function escapeXml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

async function renderRows(style, columns, rows) {
  const args = [join(root, 'dist-cli/cli.js'), sourcePath, '--style', style];
  args.push('--width', String(columns), '--format', 'text', '--keep-trailing-spaces');
  if (rows !== undefined) args.push('--height', String(rows));
  const { stdout } = await execFileAsync(process.execPath, args);
  return stdout.replace(/\n$/, '').split('\n');
}

function showsPicture(row, column) {
  const progress = (column - HERO.fadeFrom) / (HERO.fadeTo - HERO.fadeFrom);
  return progress <= (BAYER[row % 4][column % 4] + 0.5) / 16;
}

function buildHero(source, artRows, theme) {
  const width = HERO.columns * HERO.cellWidth;
  const height = HERO.rows * HERO.cellHeight;
  const picture = source.replace(/^[\s\S]*?<\/title>\s*/, '').replace(/\s*<\/svg>\s*$/, '');
  const clip = [`M0 0h${HERO.fadeFrom * HERO.cellWidth}v${height}H0z`];
  const text = [];

  for (let row = 0; row < HERO.rows; row += 1) {
    let characters = '';
    for (let column = 0; column < HERO.columns; column += 1) {
      const picturesCell = showsPicture(row, column);
      characters += picturesCell ? ' ' : (artRows[row]?.[column] ?? ' ');
      if (picturesCell && column >= HERO.fadeFrom) {
        clip.push(`M${column * HERO.cellWidth} ${row * HERO.cellHeight}h8v16h-8z`);
      }
    }
    // Each run gets its own x and textLength, so the grid holds whatever monospace font is used.
    for (const run of characters.matchAll(/\S+(?: {1,2}\S+)*/g)) {
      const x = run.index * HERO.cellWidth;
      const y = row * HERO.cellHeight + 13;
      const length = run[0].length * HERO.cellWidth;
      text.push(
        `    <text x="${x}" y="${y}" textLength="${length}" xml:space="preserve">${escapeXml(run[0])}</text>`,
      );
    }
  }

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="hero-title">`,
    '  <title id="hero-title">A ringed planet that turns from a picture into ASCII characters</title>',
    `  <clipPath id="picture"><path d="${clip.join('')}"/></clipPath>`,
    `  <g clip-path="url(#picture)">\n  ${picture}\n  </g>`,
    `  <g fill="${theme.foreground}" font-family="${FONT_STACK}" font-size="15.5">`,
    ...text,
    '  </g>',
    '</svg>',
    '',
  ].join('\n');
}

await mkdir(join(imagesDirectory, 'styles'), { recursive: true });

const source = await readFile(sourcePath, 'utf8');
const heroRows = await renderRows('readme', HERO.columns, HERO.rows);
await Promise.all(
  THEMES.map((theme) =>
    writeFile(join(imagesDirectory, `hero-${theme.name}.svg`), buildHero(source, heroRows, theme)),
  ),
);

await Promise.all(
  CARD_STYLES.map(async (style) => {
    const art = (await renderRows(style, CARD_COLUMNS)).join('\n');
    await Promise.all(
      THEMES.map(({ name, foreground, background }) =>
        writeFile(
          join(imagesDirectory, 'styles', `${style}-${name}.svg`),
          toSvg(art, { title: `${style} character style`, foreground, background }),
        ),
      ),
    );
  }),
);

console.log(`Wrote ${THEMES.length * (CARD_STYLES.length + 1)} README images.`);
