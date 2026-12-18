import {readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {resolve,join} from 'node:path';
const root=resolve(process.argv[2]||'.');
const path=join(root,'sw.js');
const worker=await readFile(path,'utf8');
const paths=JSON.parse(worker.match(/^const shellFiles=(\[.*\]);/m)[1].replaceAll("'",'"'));
const hashes={};
for(const name of paths)hashes[name]=createHash('sha256').update(await readFile(join(root,name))).digest('hex');
const marker=/^const shellHashes=.*;$/m;
if(!marker.test(worker))throw Error('Missing integrity manifest');
const updated=worker.replace(marker,'const shellHashes='+JSON.stringify(hashes)+';');
if(process.argv.includes('--check')){
 if(worker!==updated)throw Error('Stale shell hashes');
}else await writeFile(path,updated);
