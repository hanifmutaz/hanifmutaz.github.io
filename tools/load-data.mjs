// Loads portfolio data (projects, labs) from assets/site.js and the EN overrides from assets/i18n.js
// without a browser. Used by build-static.mjs.
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const site = fs.readFileSync(path.join(root, 'assets/site.js'), 'utf8');
const i18n = fs.readFileSync(path.join(root, 'assets/i18n.js'), 'utf8');

const dataEnd = site.indexOf('const projectScreenshots');
const dataSrc = site.slice(0, dataEnd);
const enStart = i18n.indexOf('const projectEN = ');
const enEnd = i18n.indexOf('\n  };', enStart) + 5;
const enSrc = i18n.slice(enStart, enEnd);

const ctx = vm.createContext({});
vm.runInContext(dataSrc + '\n;globalThis.__d={projects,labs};', ctx);
vm.runInContext(enSrc + '\n;globalThis.__en=projectEN;', ctx);

const { projects, labs } = ctx.__d;
const en = ctx.__en;
projects.forEach(p => Object.assign(p, en[p.id] || {}));
export { projects, labs, root };
