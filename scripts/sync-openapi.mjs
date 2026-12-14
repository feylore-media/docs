import { mkdir, readFile, cp, writeFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

const source = process.env.FEYLORE_OPENAPI_SOURCE;
const version = process.env.FEYLORE_OPENAPI_VERSION;
const root = path.resolve('src/content/docs/api/specs');

if (!source || !version) {
  console.error('FEYLORE_OPENAPI_SOURCE and FEYLORE_OPENAPI_VERSION are required.');
  process.exit(1);
}

const document = JSON.parse(await readFile(source, 'utf8'));
if (!['3.0', '3.1'].some((prefix) => document.openapi?.startsWith(prefix))) {
  throw new Error('The source is not an OpenAPI 3.0 or 3.1 document.');
}
if (!document.info?.version || !document.paths || typeof document.paths !== 'object') {
  throw new Error('The OpenAPI document must include info.version and paths.');
}
if (document.info.version !== version) {
  throw new Error(`Version mismatch: document=${document.info.version}, requested=${version}`);
}
if (Object.keys(document.paths).some((route) => !route.startsWith('/api/v1/'))) {
  throw new Error('Only versioned public /api/v1/ routes may be published.');
}

const targetDirectory = path.join(root, version);
await mkdir(targetDirectory, { recursive: true });
await cp(source, path.join(targetDirectory, 'openapi.json'));
await writeFile(path.join(root, 'latest.json'), `${JSON.stringify(document, null, 2)}\n`);
console.log(`Synchronized OpenAPI ${version} and latest reference.`);
