// Colours live in src/styles/brick-tokens.css and nowhere else.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = (path) => readFileSync(root + path, 'utf8');
const TOKENS = 'src/styles/brick-tokens.css';
const tokens = read(TOKENS);
const dark = tokens.slice(0, tokens.indexOf('[data-olive-theme="day"], .olive-day {'));
const value = (name) => dark.match(new RegExp(`--${name}:\\s*(#[0-9a-f]{6})`, 'i'))[1].toLowerCase();

// Static files that cannot read a CSS variable, with the tokens they may repeat.
const copies = { 'public/favicon.svg': ['bg', 'brick'], 'public/site.webmanifest': ['bg'] };

// #rgb to #rrggbbaa (not HTML entities), and rgb()/hsl() with literal numbers.
const COLOUR = /(?<!&)#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})(?![\w-])|\b(?:rgba?|hsla?)\(\s*[\d.]/gi;

// Prose (src/content, src/data) is left out: "#123" there is an issue number.
const files = execFileSync('git', ['ls-files', '-co', '--exclude-standard', 'src', 'public', 'scripts', 'astro.config.mjs'], { cwd: root, encoding: 'utf8' })
  .split('\n')
  .filter((f) => /\.(astro|css|m?[jt]s|html|svg|json|webmanifest|py)$/.test(f))
  .filter((f) => !/^src\/(content|data)\//.test(f) && f !== TOKENS && f !== 'scripts/colors.test.mjs');

test('no hard-coded colours outside the tokens file', () => {
  const stray = files.flatMap((file) => {
    const allowed = (copies[file] ?? []).map(value);
    return (read(file).match(COLOUR) ?? [])
      .filter((colour) => !allowed.includes(colour.toLowerCase()))
      .map((colour) => `${file}: ${colour}`);
  });
  assert.deepEqual(stray, []);
});

test('the docs copy of the tokens matches the source', () => {
  assert.equal(read('docs/brick-tokens.css'), tokens);
});
