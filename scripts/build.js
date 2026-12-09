import { mkdirSync, writeFileSync } from 'node:fs';
import { greet } from '../src/greet.js';

mkdirSync('dist', { recursive: true });
const sha = process.env.GITHUB_SHA ?? process.env.BUILD_SOURCEVERSION ?? 'local';
writeFileSync('dist/index.html', `<h1>${greet('migration')}</h1>\n<p>commit ${sha}</p>\n`);
writeFileSync('dist/version.json', JSON.stringify({ sha, node: process.version }, null, 2) + '\n');
console.log('built dist/ for', sha);
