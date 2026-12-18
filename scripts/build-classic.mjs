import { readFile, writeFile } from 'node:fs/promises';
import { Script } from 'node:vm';
const root = new URL('../', import.meta.url);
const source = new URL('src/classic/', root);
const order = JSON.parse(await readFile(new URL('order.json', source), 'utf8'));
const code = (await Promise.all(order.map(name => readFile(new URL(name, source), 'utf8')))).join('');
new Script(code, { filename: 'app.bundle.js' });
const target = new URL('app.bundle.js', root);
if (process.argv.includes('--check')) {
  if (await readFile(target, 'utf8') !== code) throw new Error('Bundle is stale. Run node scripts/build-classic.mjs');
} else {
  await writeFile(target, code);
}
