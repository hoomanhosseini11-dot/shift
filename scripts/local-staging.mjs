import { spawnSync } from 'node:child_process';
import { readFile, writeFile } from 'node:fs/promises';
import { createReadStream } from 'node:fs';
import { createServer } from 'node:http';
import { dirname, extname, join, relative, resolve, isAbsolute } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
assert(process.argv[2], 'Specify a fresh output directory outside the repository');
const output = resolve(process.argv[2]);
const rel = relative(root, output);
assert(rel && (rel === '..' || rel.startsWith('..' + (process.platform === 'win32' ? '\\' : '/')) || isAbsolute(rel)), 'Output must be outside the repository');
const stagingOrigin = 'https://pharmashift-staging-28102.hooman-sarrasid.workers.dev';
const localOrigin = 'http://127.0.0.1:8765';
const run = (script, ...args) => {
  const result = spawnSync(process.execPath, [join(root, 'scripts', script), ...args], { stdio: 'inherit', env: {...process.env, PHARMASHIFT_STAGING_ADMIN: '0'} });
  if (result.error) throw result.error;
  assert.equal(result.status, 0, `${script} failed`);
};
run('build-staging.mjs', output);
for (const file of ['src/classic/core.js', 'app.bundle.js']) {
  const path = join(output, file);
  const text = await readFile(path, 'utf8');
  assert(text.includes(stagingOrigin), `Expected staging guard in ${file}`);
  await writeFile(path, text.replaceAll(stagingOrigin, localOrigin));
}
run('shell-integrity.mjs', output);
run('shell-integrity.mjs', output, '--check');
const worker = await readFile(join(output, 'sw.js'), 'utf8');
const files = JSON.parse(worker.match(/^const shellFiles=(\[.*\]);/m)[1].replaceAll("'", '"'));
const allowed = new Set([...files, 'sw.js', 'recover.html']);
const types = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.mjs': 'application/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
createServer((req, res) => {
  if (!['GET', 'HEAD'].includes(req.method)) { res.writeHead(405); return res.end(); }
  let name;
  try { name = decodeURIComponent(new URL(req.url, localOrigin).pathname).replace(/^\/+/, '') || 'index.html'; }
  catch { res.writeHead(400); return res.end(); }
  if (!allowed.has(name)) { res.writeHead(404); return res.end(); }
  res.setHeader('Content-Type', types[extname(name)] || 'application/octet-stream');
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'HEAD') return res.end();
  const stream = createReadStream(join(output, name));
  stream.on('error', () => { if (!res.headersSent) res.writeHead(500); res.end(); });
  stream.pipe(res);
}).listen(8765, '127.0.0.1', () => console.log(`Local staging: ${localOrigin}/\nOutput: ${output}`));
