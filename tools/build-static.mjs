// Generates crawlable static pages (/p/<id>/index.html), legacy redirect stubs and sitemap.xml
// from the data in assets/site.js + assets/i18n.js. Run: node tools/build-static.mjs
import fs from 'node:fs';
import path from 'node:path';
import { projects, labs, root } from './load-data.mjs';

const SITE = 'https://hanifmutaz.github.io';
const TODAY = new Date().toISOString().slice(0, 10);
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const write = (rel, content) => { const f = path.join(root, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, content); };

const css = `:root{color-scheme:dark;--bg:#080c12;--panel:#0f1620;--line:#1d2a3a;--text:#e8eef6;--muted:#9fb0c3;--cyan:#5fd7dc}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--text);font:16px/1.65 "DM Sans",system-ui,-apple-system,Segoe UI,sans-serif}
a{color:var(--cyan)}.wrap{max-width:860px;margin:0 auto;padding:28px 20px 64px}
.top{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:36px}.brand{font-weight:800;text-decoration:none;color:var(--text)}.brand b{color:var(--cyan)}
.eyebrow{font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:var(--cyan);font-weight:700}h1{font-size:clamp(28px,5vw,44px);line-height:1.15;margin:.3em 0}
h2{font-size:20px;margin:2em 0 .5em}.lead{color:var(--muted);font-size:18px}.chips{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0}
.chip{border:1px solid var(--line);background:var(--panel);border-radius:999px;padding:3px 12px;font-size:13px;color:var(--muted)}
ul{padding-left:1.2em}li{margin:.3em 0}.btn{display:inline-block;margin-top:28px;padding:11px 20px;border-radius:10px;background:var(--cyan);color:#041014;font-weight:700;text-decoration:none}
.status{display:inline-block;border:1px solid var(--line);border-radius:8px;padding:2px 10px;font-size:13px;color:var(--muted)}footer{margin-top:56px;color:var(--muted);font-size:13px}`;

function projectPage(p) {
  const url = `${SITE}/p/${p.id}/`;
  const desc = String(p.desc || '').slice(0, 300);
  const li = a => (a || []).map(x => `<li>${esc(x)}</li>`).join('');
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(p.title)} | HM Engineering</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#080c12"><meta name="color-scheme" content="dark">
<meta property="og:type" content="article"><meta property="og:title" content="${esc(p.title)} | HM Engineering">
<meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/assets/og-cover.png"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/favicon.png" type="image/png"><link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<style>${css}</style></head><body><div class="wrap">
<div class="top"><a class="brand" href="/"><img src="/assets/logo-hm.webp" alt="" width="32" height="32" style="border-radius:8px;vertical-align:middle;margin-right:8px">HM<b>.</b> Engineering</a><a href="/#/projects">All projects</a></div>
<main><span class="eyebrow">${esc(p.kind)} / ${esc(p.year)}</span><h1>${esc(p.title)}</h1>
<p class="lead">${esc(p.desc)}</p>
${p.usageStatus ? `<span class="status">${esc(p.usageStatus)}</span>` : ''}
<div class="chips">${(p.stack || []).map(x => `<span class="chip">${esc(x)}</span>`).join('')}</div>
${p.problem ? `<h2>Problem</h2><p>${esc(p.problem)}</p>` : ''}
${p.approach ? `<h2>Approach</h2><p>${esc(p.approach)}</p>` : ''}
${p.features && p.features.length ? `<h2>Scope and features</h2><ul>${li(p.features)}</ul>` : ''}
${p.result ? `<h2>Outcome</h2><p>${esc(p.result)}</p>` : ''}
<a class="btn" href="/#/project/${esc(p.id)}">Open interactive case study</a></main>
<footer>© ${new Date().getFullYear()} HM Engineering · Hanif Mu'taz</footer></div></body></html>
`;
}

function redirectStub(target, canonical) {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Moved | HM Engineering</title><meta name="robots" content="noindex">
<link rel="canonical" href="${canonical || SITE + target}">
<meta http-equiv="refresh" content="0;url=${target}">
<script>location.replace(${JSON.stringify(target)})</script></head>
<body><p>This page has moved. <a href="${target}">Continue to the new page</a>.</p></body></html>
`;
}

// 1) static project pages
const sitemap = [`${SITE}/`];
for (const p of projects) { write(`p/${p.id}/index.html`, projectPage(p)); sitemap.push(`${SITE}/p/${p.id}/`); }

// 2) legacy URL redirects (old multi-page site)
const legacyProjects = fs.readdirSync(path.join(root, 'projects')).filter(f => f.endsWith('.html'));
for (const f of legacyProjects) {
  const id = f.replace(/\.html$/, '');
  write(`projects/${f}`, id === 'index' ? redirectStub('/#/projects') : redirectStub(`/p/${id}/`, `${SITE}/p/${id}/`));
}
for (const f of fs.readdirSync(path.join(root, 'lab')).filter(f => f.endsWith('.html'))) {
  const id = f.replace(/\.html$/, '');
  write(`lab/${f}`, redirectStub(id === 'index' ? '/#/lab' : `/#/lab/${id}`));
}
write('notes/index.html', redirectStub('/#/'));

// 3) sitemap
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap.map(u => `  <url><loc>${u}</loc><lastmod>${TODAY}</lastmod></url>`).join('\n')}\n</urlset>\n`);
console.log(`built ${projects.length} project pages, ${legacyProjects.length} legacy project stubs, sitemap with ${sitemap.length} URLs`);
