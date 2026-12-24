// Checks that links in the documentation resolve and that every README translation still matches
// README.md in everything that must not be translated.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, normalize, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const repositoryUrl = /^https:\/\/github\.com\/aliyilmazco\/asciiloom\/(?:raw|blob|tree)\/main\//u;
const translationDirectory = 'docs/i18n';
const errors = [];

const read = (path) => readFileSync(join(root, path), 'utf8');
const markdownIn = (directory) =>
  readdirSync(join(root, directory), { recursive: true })
    .map((name) => join(directory, name).replaceAll('\\', '/'))
    .filter((path) => path.endsWith('.md'));

const translations = markdownIn(translationDirectory).toSorted();
const documents = [
  ...readdirSync(root).filter((name) => name.endsWith('.md')),
  ...markdownIn('docs'),
];

const fencePattern = /^(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\1$/gmu;
const withoutFences = (text) => text.replaceAll(fencePattern, '');

function targets(text) {
  const prose = withoutFences(text).replaceAll(/`[^`\n]+`/gu, '');
  return [
    ...[...prose.matchAll(/\]\(([^)\s]+)\)/gu)].map((match) => match[1]),
    ...[...prose.matchAll(/\b(?:href|src|srcset)="([^"]+)"/gu)].map((match) => match[1]),
  ];
}

// Returns { path, anchor } for a target inside this repository, or null for an external one.
function resolveTarget(target, from) {
  const [location, anchor = ''] = target.split('#');
  if (repositoryUrl.test(location)) {
    return { path: normalize(location.replace(repositoryUrl, '')), anchor };
  }
  if (/^[a-z][a-z+.-]*:/iu.test(location)) return null;
  return { path: location ? normalize(join(dirname(from), location)) : from, anchor };
}

function anchors(path) {
  const text = withoutFences(read(path));
  const slugs = [...text.matchAll(/^#{1,6} (.+)$/gmu)].map((match) =>
    match[1]
      .replaceAll(/<[^>]+>/gu, '')
      .trim()
      .toLowerCase()
      .replaceAll(/[^\p{L}\p{M}\p{N}\p{Pc}\- ]/gu, '')
      .replaceAll(' ', '-'),
  );
  const named = [...text.matchAll(/<a (?:name|id)="([^"]+)"/gu)].map((match) => match[1]);
  return new Set([...slugs, ...named]);
}

for (const document of documents) {
  for (const target of targets(read(document))) {
    const resolved = resolveTarget(target, document);
    if (!resolved) continue;
    if (relative('.', resolved.path).startsWith('..') || !existsSync(join(root, resolved.path))) {
      errors.push(`${document}: missing target ${target}`);
    } else if (
      resolved.anchor &&
      resolved.path.endsWith('.md') &&
      !anchors(resolved.path).has(decodeURIComponent(resolved.anchor))
    ) {
      errors.push(`${document}: missing anchor ${target}`);
    }
  }
}

// The parts of a README that every translation has to repeat unchanged.
function fixedParts(path) {
  const text = read(path);
  const prose = withoutFences(text);
  const languageLinks = new Set(['README.md', ...translations]);
  return {
    'code blocks': [...text.matchAll(fencePattern)].map((match) => match[0]),
    'heading levels': [...prose.matchAll(/^(#{1,6}) /gmu)].map((match) => match[1]),
    'table rows': [String([...prose.matchAll(/^\|/gmu)].length)],
    'inline code': [...prose.matchAll(/`[^`\n]+`|<code>.*?<\/code>/gu)]
      .map((match) => match[0])
      .toSorted(),
    'links and images': targets(text)
      .map((target) => {
        const resolved = resolveTarget(target, path);
        return resolved
          ? `${resolved.path === path ? '' : resolved.path}#${resolved.anchor}`
          : target;
      })
      .filter((target) => !languageLinks.has(target.slice(0, -1)))
      .toSorted(),
  };
}

const source = fixedParts('README.md');
for (const translation of translations) {
  const translated = fixedParts(translation);
  for (const [part, expected] of Object.entries(source)) {
    const actual = translated[part];
    if (JSON.stringify(actual) === JSON.stringify(expected)) continue;
    const missing = expected.filter((item) => !actual.includes(item));
    const extra = actual.filter((item) => !expected.includes(item));
    errors.push(
      `${translation}: ${part} differ from README.md (missing: ${missing.join(', ') || 'none'}; extra: ${extra.join(', ') || 'none'})`,
    );
  }
}

for (const page of ['README.md', ...translations]) {
  const linked = new Set(targets(read(page)).map((target) => resolveTarget(target, page)?.path));
  for (const other of ['README.md', ...translations]) {
    if (other !== page && !linked.has(other)) errors.push(`${page}: no link to ${other}`);
  }
}

if (errors.length > 0) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log(
    `Verified ${documents.length} documents, including ${translations.length} README translations.`,
  );
}
