// npm run ping  ← بعد النشر: يبلغ Bing وغيره عبر IndexNow بكل صفحات الموقع
import { readFileSync, readdirSync } from 'node:fs';
const key = readdirSync('.').find(f => /^[0-9a-f]{32}\.txt$/.test(f)).slice(0, -4);
const urlList = [...readFileSync('sitemap.xml', 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
const r = await fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'content-type': 'application/json; charset=utf-8' }, body: JSON.stringify({ host: new URL(urlList[0]).host, key, urlList }) });
console.log('IndexNow', r.status, r.statusText, urlList.length, 'pages', await r.text());
if (!r.ok) process.exitCode = 1;
