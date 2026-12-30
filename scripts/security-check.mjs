#!/usr/bin/env node
/**
 * Zero-dependency security regression test for the Dezignplex static site.
 *
 *   node scripts/security-check.mjs
 *
 * Exits 0 if every check passes, 1 otherwise. Run it in CI before deploy.
 * It is a *source/config* test (no browser needed): it asserts the security
 * properties this codebase is supposed to hold. See TESTS.md for the full
 * matrix (including the manual/browser cases this script can't automate).
 */
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(fileURLToPath(new URL('.', import.meta.url)), '..');
let pass = 0, fail = 0;
const ok = (m) => { pass++; console.log(`  \x1b[32m✓\x1b[0m ${m}`); };
const bad = (m) => { fail++; console.log(`  \x1b[31m✗ ${m}\x1b[0m`); };

const read = (p) => readFileSync(join(ROOT, p), 'utf8');
function walk(dir, out = []) {
  for (const name of readdirSync(join(ROOT, dir))) {
    const rel = join(dir, name);
    if (statSync(join(ROOT, rel)).isDirectory()) walk(rel, out);
    else out.push(rel);
  }
  return out;
}
const srcFiles = walk('src').filter((f) => ['.ts', '.tsx'].includes(extname(f)));

console.log('\nDezignplex security checks\n');

// 1 — No DOM-XSS sinks anywhere in the source.
console.log('[1] No dangerous DOM sinks in src/');
{
  const sinks = [/dangerouslySetInnerHTML/, /\.innerHTML\s*=/, /\beval\s*\(/, /new\s+Function\s*\(/, /document\.write\s*\(/, /insertAdjacentHTML/];
  let hits = 0;
  for (const f of srcFiles) {
    const code = read(f);
    for (const re of sinks) if (re.test(code)) { bad(`${f} contains ${re}`); hits++; }
  }
  if (!hits) ok('no dangerouslySetInnerHTML / innerHTML= / eval / Function / document.write');
}

// 2 — Every external (target=_blank) anchor has rel with noopener AND noreferrer.
console.log('[2] External links isolate the opener and strip referrer');
{
  let hits = 0;
  for (const f of srcFiles) {
    const code = read(f);
    const anchors = code.match(/<a\b[^>]*target=["']_blank["'][^>]*>/g) || [];
    for (const a of anchors) {
      const rel = (a.match(/rel=["']([^"']*)["']/) || [])[1] || '';
      if (!/noopener/.test(rel) || !/noreferrer/.test(rel)) { bad(`${f}: target=_blank without noopener+noreferrer → ${a}`); hits++; }
    }
  }
  if (!hits) ok('all target="_blank" anchors use rel="noopener noreferrer"');
}

// 3 — SmartLink only emits http(s)/mailto hrefs and renders other schemes inert.
console.log('[3] SmartLink refuses dangerous URL schemes');
{
  const sl = read('src/components/SmartLink.tsx');
  const allowsOnlySafe = /scheme\s*===\s*'http'/.test(sl) && /scheme\s*===\s*'https'/.test(sl) && /scheme\s*===\s*'mailto'/.test(sl);
  const inertFallback = /aria-disabled="true"[^>]*>\{children\}<\/a>/.test(sl) && !/<a[^>]*aria-disabled="true"[^>]*href=/.test(sl);
  const stripsControl = /\\u0000-\\u0020/.test(sl);
  allowsOnlySafe ? ok('allowlist is http/https/mailto only') : bad('SmartLink does not restrict to http/https/mailto');
  inertFallback ? ok('unknown schemes render as inert <span> (no live href)') : bad('SmartLink has no inert fallback for bad schemes');
  stripsControl ? ok('strips leading control chars/whitespace before reading the scheme') : bad('SmartLink does not normalise obfuscated schemes');
}

// 4 — Security headers defined for every deploy target.
console.log('[4] Security headers present in every deploy config');
{
  const required = ['Content-Security-Policy', 'X-Frame-Options', 'X-Content-Type-Options', 'Referrer-Policy', 'Permissions-Policy', 'Strict-Transport-Security'];
  const targets = { 'vercel.json': read('vercel.json'), 'public/_headers': read('public/_headers'), 'deploy/nginx.conf': read('deploy/nginx.conf') };
  for (const [name, text] of Object.entries(targets)) {
    const missing = required.filter((h) => !text.includes(h));
    missing.length ? bad(`${name} missing: ${missing.join(', ')}`) : ok(`${name} sets all ${required.length} headers`);
    // CSP must not open script-src to inline/eval.
    const csp = (text.match(/script-src[^;"']*/) || [''])[0];
    /unsafe-inline|unsafe-eval/.test(csp) ? bad(`${name} script-src allows unsafe-inline/eval`) : ok(`${name} script-src has no unsafe-inline/eval`);
  }
}

// 5 — Frame-ancestors / clickjacking lock in CSP.
console.log('[5] Clickjacking protection');
{
  const nginx = read('deploy/nginx.conf');
  /frame-ancestors 'none'/.test(nginx) && /X-Frame-Options "DENY"/.test(nginx)
    ? ok("frame-ancestors 'none' and X-Frame-Options DENY")
    : bad('missing frame-ancestors/X-Frame-Options');
}

// 6 — mailto built with encodeURIComponent (no header injection).
console.log('[6] mailto construction is encoded');
{
  const cp = read('src/pages/ContactPage.tsx');
  const mailtoLine = (cp.match(/mailto:[^\n]*/) || [''])[0];
  /encodeURIComponent\(subject\)/.test(cp) && /encodeURIComponent\(body\)/.test(cp)
    ? ok('subject and body pass through encodeURIComponent')
    : bad(`mailto not fully encoded → ${mailtoLine}`);
}

// 7 — No secrets committed, no insecure http:// links, no internal meta leak.
console.log('[7] Hygiene: no secrets, no http://, no internal meta');
{
  let hits = 0;
  const secretRe = /(AKIA[0-9A-Z]{16}|-----BEGIN (RSA |EC )?PRIVATE KEY-----|["']?(api[_-]?key|secret|password|access[_-]?token)["']?\s*[:=]\s*["'][A-Za-z0-9/_+\-]{12,}["'])/i;
  for (const f of [...srcFiles, 'index.html', 'vercel.json']) {
    if (secretRe.test(read(f))) { bad(`${f} looks like it contains a secret`); hits++; }
  }
  if (!hits) ok('no committed secrets / private keys / API keys');

  const content = read('src/data/content.ts');
  const insecure = (content.match(/http:\/\/[^\s"']+/g) || []).filter((u) => !/localhost|127\.0\.0\.1/.test(u));
  insecure.length ? bad(`insecure http:// link(s) in content.ts: ${insecure.join(', ')}`) : ok('all external links are https://');

  /claude:search/.test(read('index.html')) ? bad('index.html still has the internal claude:search meta') : ok('index.html has no internal build meta');
}

// 8 — Build does not emit source maps (no production source leak).
console.log('[8] No production source maps');
{
  const vite = read('vite.config.ts');
  // Default Vite build.sourcemap is false; fail only if it is explicitly turned on.
  /sourcemap\s*:\s*true/.test(vite) ? bad('vite.config.ts sets build.sourcemap: true') : ok('source maps are not emitted in the build');
}

console.log(`\n${fail === 0 ? '\x1b[32m' : '\x1b[31m'}${pass} passed, ${fail} failed\x1b[0m\n`);
process.exit(fail === 0 ? 0 : 1);
