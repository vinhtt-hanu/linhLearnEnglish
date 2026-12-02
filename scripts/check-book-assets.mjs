import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const context = { window: {} };
vm.createContext(context);
vm.runInContext(readFileSync(new URL('data/book-assets.js', root), 'utf8'), context);
const assets = context.window.BOOK_ASSETS;
const tracked = process.argv.includes('--tracked')
  ? new Set(execFileSync('git', ['ls-files', '-z'], { cwd: root, encoding: 'utf8' }).split('\0'))
  : null;
let bytes = 0;

function check(path, kind, expectedBytes) {
  assert.match(path, /^assets\/book\/(pages\/\d{3}\.webp|lessons\/[\w-]+\.pdf)$/, `Unexpected asset path: ${path}`);
  const file = new URL(path, root);
  const size = statSync(file).size;
  assert.ok(size > 0 && size <= 25 * 1024 * 1024, `Invalid or oversized Cloudflare asset: ${path}`);
  if (expectedBytes !== undefined) assert.equal(size, expectedBytes, `Manifest size mismatch: ${path}`);
  const header = readFileSync(file).subarray(0, 12);
  if (kind === 'webp') {
    assert.equal(header.toString('ascii', 0, 4), 'RIFF', path);
    assert.equal(header.toString('ascii', 8, 12), 'WEBP', path);
  } else assert.equal(header.toString('ascii', 0, 5), '%PDF-', path);
  if (tracked) assert.ok(tracked.has(path), `Asset missing from Git deployment: ${path}`);
  bytes += size;
}

for (let page = 1; page <= assets.pageCount; page++) {
  check(`${assets.pageBase}${String(page).padStart(3, '0')}.webp`, 'webp');
}
const lessons = Object.values(assets.lessons).sort((a, b) => a.start - b.start);
let nextPage = 1;
for (const lesson of lessons) {
  assert.equal(lesson.start, nextPage, `Gap or overlap in lesson pages: ${lesson.url}`);
  assert.ok(lesson.end >= lesson.start);
  check(lesson.url, 'pdf', lesson.bytes);
  nextPage = lesson.end + 1;
}
assert.equal(nextPage, assets.pageCount + 1, 'Lesson PDFs must cover the entire book');
console.log(`PASS: ${assets.pageCount} WebP pages, ${lessons.length} lesson PDFs, ${(bytes / 1048576).toFixed(1)} MiB${tracked ? ', all tracked by Git' : ''}.`);
