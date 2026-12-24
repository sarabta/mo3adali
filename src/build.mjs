// npm run build  ← ينتج الموقع في المجلد الرئيسي (الموقع) و preview/index.html (معاينة بملف واحد)
// العنوان الافتراضي mo3adali.com، ويمكن تغييره عبر SITE_URL
import { mkdirSync, writeFileSync, copyFileSync, readFileSync, rmSync } from 'node:fs';
import { PAGES, home, toolPage, header, footer } from './pages.js';
const SITE = (process.env.SITE_URL ?? 'https://mo3adali.com').replace(/\/$/, '');
const FONT = '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Alexandria:wght@700&family=IBM+Plex+Sans+Arabic:wght@400;600&display=swap">';
const HOME = { path: '', title: 'معدلي: حساب المعدل حسب بلدك', desc: 'حساب المعدل التراكمي ومعدل التوجيهي في الأردن، ومعدل البكالوريا والبيام في الجزائر، مع حساب العلامة المطلوبة لبلوغ هدفك.' };
const ICON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#2438b8"/><path d="M52 22C42 10 18 10 12 28c-5 16 8 26 22 25 15-1 24-14 19-27" fill="none" stroke="#ffd84a" stroke-width="5" stroke-linecap="round"/><path d="M22 33l8 8 14-17" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
for (const d of ['assets', 'jordan', 'algeria']) rmSync(d, { recursive: true, force: true });
for (const p of [HOME, ...PAGES]) {
  const up = p.path ? '../'.repeat(p.path.split('/').length) : './', href = x => up + (x ? x + '/' : ''), url = `${SITE}/${p.path ? p.path + '/' : ''}`;
  mkdirSync('./' + p.path, { recursive: true });
  writeFileSync(`${p.path ? p.path + '/' : ''}index.html`, `<!DOCTYPE html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>${p.title}</title><meta name="description" content="${p.desc}"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta property="og:title" content="${p.title}"><meta property="og:description" content="${p.desc}"><meta property="og:locale" content="ar">${SITE ? `<link rel="canonical" href="${url}">` : ''}
<link rel="icon" type="image/svg+xml" href="${up}assets/icon.svg">${FONT}<link rel="stylesheet" href="${up}assets/style.css"></head><body>
${p.path ? toolPage(p, href) : home(href)}
${footer(href)}
<script type="module">import{start}from'${up}assets/app.js';start()</script></body></html>`);
}
mkdirSync('assets', { recursive: true });
for (const f of ['app.js', 'calc.js', 'data.js', 'style.css']) copyFileSync('src/' + f, 'assets/' + f);
writeFileSync('assets/icon.svg', ICON);
writeFileSync('404.html', `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>الصفحة غير موجودة | معدلي</title><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" type="image/svg+xml" href="/assets/icon.svg">${FONT}<link rel="stylesheet" href="/assets/style.css"></head><body><header class="band">${header(x => '/' + (x ? x + '/' : ''))}<div class="wrap intro"><h1>هذه الصفحة غير موجودة</h1><p>اختر حاسبتك من الأسفل، أو <a href="/">عد إلى الرئيسية</a>.</p></div></header>${footer(x => '/' + (x ? x + '/' : ''))}</body></html>`);
writeFileSync('.nojekyll', '');
if (SITE) {
  writeFileSync('CNAME', new URL(SITE).hostname + '\n');
  writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${[HOME, ...PAGES].map(p => `<url><loc>${SITE}/${p.path ? p.path + '/' : ''}</loc></url>`).join('')}</urlset>`);
  writeFileSync('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
}
// المعاينة: كل الصفحات في ملف واحد، والتنقل عبر #id
const h = x => '#' + (PAGES.find(p => p.path === x)?.id ?? 'home');
const js = ['data.js', 'calc.js', 'app.js'].map(f => readFileSync('src/' + f, 'utf8').replace(/^import .*$/gm, '').replace(/^export /gm, '')).join('\n');
mkdirSync('preview', { recursive: true });
writeFileSync('preview/index.html', `<!DOCTYPE html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>معدلي حساب المعدل</title>
<meta name="claude:search" content="Arabic grade and GPA calculator site preview. Pick Jordan or Algeria, then calculate a university cumulative GPA, Tawjihi, Baccalaureate or BEM average, and see the mark still needed to reach a target. Blue header, white exam-paper form, result circled in red pen. Also known as: grade average calculator, GPA calculator, hasibat al-muaddal.">
<meta name="viewport" content="width=device-width,initial-scale=1">${FONT}<style>${readFileSync('src/style.css', 'utf8')}</style></head><body>
<div data-view="home">${home(h)}</div>${PAGES.map(p => `<div data-view="${p.id}" hidden>${toolPage(p, h)}</div>`).join('\n')}
${footer(h)}
<script type="module">
${js}
const views=[...document.querySelectorAll('[data-view]')],seen=new Set();
function show(){const id=location.hash.slice(1),v=views.find(x=>x.dataset.view===id)??views[0];views.forEach(x=>{x.hidden=x!==v});
  if(!seen.has(v)){seen.add(v);start(v)}scrollTo(0,0)}
addEventListener('hashchange',show);show();
</script></body></html>`);
console.log('built', PAGES.length + 1, 'pages');
