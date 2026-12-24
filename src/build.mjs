// npm run build  ← ينتج الموقع في المجلد الرئيسي (الموقع) و preview/index.html (معاينة بملف واحد)
// العنوان الافتراضي mo3adali.com، ويمكن تغييره عبر SITE_URL
import { mkdirSync, writeFileSync, copyFileSync, readFileSync, rmSync } from 'node:fs';
import { PAGES, HUBS, COUNTRIES, privacy, home, toolPage, textPage, header, footer } from './pages.js';
import { VERIFIED } from './data.js';
const SITE = (process.env.SITE_URL ?? 'https://mo3adali.com').replace(/\/$/, '');
const GA = process.env.GA_ID ?? 'G-5YLEDW2NNX'; // معرّف Google Analytics (G-XXXX). اتركه فارغًا لإيقاف الإحصاءات
if (GA && !/^G-[A-Z0-9]+$/.test(GA)) throw new Error('GA_ID غير صالح');
const TAG = GA && `<script async src="https://www.googletagmanager.com/gtag/js?id=${GA}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA}',{allow_google_signals:false,allow_ad_personalization_signals:false})</script>`;
const INDEXNOW = '6f0b7c1e94d84a3f8e52c7a90d13be46'; // مفتاح عام لإبلاغ Bing وغيره بالتحديثات
// ينقل الزائر من http إلى https على النطاق الحقيقي فقط
const HTTPS = `<script>if(location.protocol==='http:'&&location.hostname==='${new URL(SITE).hostname}')location.replace('https:'+location.href.slice(5))</script>`;
const FONT = '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap">';
// تاريخ آخر تغيير فعلي في محتوى الصفحات، يُحدَّث يدويًا
const UPDATED = '2026-12-24';
const HOME = { path: '', title: 'حساب المعدل حسب بلدك وجامعتك | معدلي', desc: 'حساب المعدل التراكمي ومعدل التوجيهي في الأردن، والمعدل الفصلي والبكالوريا والبيام في الجزائر، والتراكمي والنسبة الموزونة في السعودية، والتراكمي في فلسطين والكويت، مع حساب العلامة المطلوبة لبلوغ هدفك.' };
const ICON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#123c32"/><path d="M8 27L32 15l24 12-24 12z" fill="#fff"/><path d="M18 35v9c8 6.500 20 6.500 28 0v-9l-14 7z" fill="#c5d8d0"/><path d="M52 29v14" stroke="#f3bd4e" stroke-width="4" stroke-linecap="round"/><circle cx="52" cy="46" r="4" fill="#f3bd4e"/></svg>';
for (const d of ['assets', 'privacy', ...HUBS.map(x => x.path)]) rmSync(d, { recursive: true, force: true });
const TEXT = [...HUBS, privacy(GA)], ALL = [HOME, ...PAGES, ...TEXT];
const abs = path => `${SITE}/${path ? path + '/' : ''}`;
function schema(p) {
  const site = { '@type': 'WebSite', '@id': SITE + '/#site', url: SITE + '/', name: 'معدلي', alternateName: 'mo3adali', inLanguage: 'ar' };
  if (!p.path) return [site];
  const hub = PAGES.includes(p) && HUBS.find(x => x.country === p.country);
  const trail = [['معدلي', ''], ...(hub ? [[COUNTRIES.find(c => c[0] === hub.country)[1], hub.path]] : []), [p.name, p.path]];
  const out = [{ '@type': 'BreadcrumbList', itemListElement: trail.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) })) }];
  if (p.tool) out.push({ '@type': 'WebApplication', name: p.h1, url: abs(p.path), description: p.desc, applicationCategory: 'EducationalApplication', operatingSystem: 'Any', inLanguage: 'ar', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, isPartOf: { '@id': site['@id'] } });
  return out;
}
for (const p of ALL) {
  const up = p.path ? '../'.repeat(p.path.split('/').length) : './', href = x => up + (x ? x + '/' : ''), url = `${SITE}/${p.path ? p.path + '/' : ''}`;
  mkdirSync('./' + p.path, { recursive: true });
  writeFileSync(`${p.path ? p.path + '/' : ''}index.html`, `<!DOCTYPE html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8">${HTTPS}<title>${p.title}</title><meta name="description" content="${p.desc}"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta property="og:title" content="${p.title}"><meta property="og:description" content="${p.desc}"><meta property="og:locale" content="ar"><meta property="og:type" content="website"><meta property="og:site_name" content="معدلي">${SITE ? `<meta property="og:url" content="${url}"><meta property="og:image" content="${SITE}/assets/og.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><link rel="canonical" href="${url}"><script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': schema(p) })}</script>` : ''}${TAG}
<link rel="icon" type="image/svg+xml" href="${up}assets/icon.svg"><link rel="apple-touch-icon" href="${up}assets/icon-180.png"><link rel="manifest" href="${up}assets/app.webmanifest"><meta name="theme-color" content="#123c32">${FONT}<link rel="stylesheet" href="${up}assets/style.css"></head><body>
${!p.path ? home(href) : p.tool ? toolPage(p, href) : textPage(p, href)}
${footer(href)}
<script type="module">import{start}from'${up}assets/app.js';start()</script></body></html>`);
}
mkdirSync('assets', { recursive: true });
for (const f of ['app.js', 'calc.js', 'data.js', 'style.css', 'og.png', 'icon-180.png', 'icon-512.png', 'study.svg']) copyFileSync('src/' + f, 'assets/' + f);
writeFileSync('assets/icon.svg', ICON);
writeFileSync('assets/app.webmanifest', JSON.stringify({ name: 'معدلي: حساب المعدل', short_name: 'معدلي', lang: 'ar', dir: 'rtl', start_url: '../', scope: '../', display: 'standalone', background_color: '#123c32', theme_color: '#123c32', icons: [{ src: 'icon-180.png', sizes: '180x180', type: 'image/png' }, { src: 'icon-512.png', sizes: '512x512', type: 'image/png' }] }));
writeFileSync('404.html', `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8">${HTTPS}<title>الصفحة غير موجودة | معدلي</title><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" type="image/svg+xml" href="/assets/icon.svg">${FONT}<link rel="stylesheet" href="/assets/style.css"></head><body><header class="band">${header(x => '/' + (x ? x + '/' : ''))}<div class="wrap intro"><h1>هذه الصفحة غير موجودة</h1><p>اختر حاسبتك من الأسفل، أو <a href="/">عد إلى الرئيسية</a>.</p></div></header>${footer(x => '/' + (x ? x + '/' : ''))}</body></html>`);
writeFileSync('.nojekyll', '');
if (SITE) {
  writeFileSync('CNAME', new URL(SITE).hostname + '\n');
  writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${ALL.map(p => `<url><loc>${SITE}/${p.path ? p.path + '/' : ''}</loc><lastmod>${UPDATED}</lastmod></url>`).join('')}</urlset>`);
  writeFileSync(INDEXNOW + '.txt', INDEXNOW);
  writeFileSync('llms.txt', `# معدلي (mo3adali.com)\n\n> حاسبات معدل مجانية بالعربية لطلبة الأردن والجزائر والسعودية وفلسطين والكويت، وتحسب العلامة المطلوبة لبلوغ الهدف. بلا تسجيل، والعلامات تبقى في متصفح الطالب.\n> Free Arabic grade and GPA calculators for students in Jordan, Algeria, Saudi Arabia, Palestine and Kuwait, with target-grade calculation. Independent site; results are for guidance only.\n\n## الحاسبات\n${PAGES.map(p => `- [${p.h1}](${abs(p.path)}): ${p.desc}`).join('\n')}\n\n## صفحات الدول\n${HUBS.map(p => `- [${p.h1}](${abs(p.path)}): ${p.desc}`).join('\n')}\n\nالجداول والمصادر مذكورة في كل صفحة. آخر مراجعة للقواعد: ${VERIFIED}.\n`);
  writeFileSync('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
}
// المعاينة: كل الصفحات في ملف واحد، والتنقل عبر #id
const h = x => '#' + (PAGES.find(p => p.path === x)?.id ?? 'home');
const js = ['data.js', 'calc.js', 'app.js'].map(f => readFileSync('src/' + f, 'utf8').replace(/^import .*$/gm, '').replace(/^export /gm, '')).join('\n');
mkdirSync('preview', { recursive: true });
writeFileSync('preview/index.html', `<!DOCTYPE html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>معدلي حساب المعدل</title>
<meta name="claude:search" content="Arabic grade and GPA calculator site preview. Pick Jordan, Algeria, Saudi Arabia, Palestine or Kuwait, then calculate a university cumulative GPA, Tawjihi, Baccalaureate or BEM average, and see the mark still needed to reach a target. Blue header, white exam-paper form, result circled in red pen. Also known as: grade average calculator, GPA calculator, hasibat al-muaddal.">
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
console.log('built', ALL.length, 'pages');
