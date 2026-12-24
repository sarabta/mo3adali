import test from 'node:test';
import assert from 'node:assert/strict';
import * as c from './calc.js';
import * as d from './data.js';
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-6, `${a} != ${b}`);

test('مجاميع المعاملات', () => {
  const sum = (s, f = () => true) => s.filter(x => !x.bonus && (!x.optional || x.on)).reduce((t, x) => t + x.weight, 0);
  const want = { science: 30, math: 29, tech: 33, gestion: 34, letters: 27, languages: 28 };
  for (const k in want) assert.equal(sum(d.BAC[k].subjects), want[k], k);
  assert.equal(sum(d.BEM.subjects), 25);
});
test('قراءة العلامات', () => {
  assert.equal(c.parseMark(''), null); assert.equal(c.parseMark('١٢٫٥', 20), 12.5); assert.equal(c.parseMark('12,25', 20), 12.25);
  assert.equal(c.parseMark('0', 20), 0); for (const bad of ['21', '-1', 'abc', '1.2.3']) assert.ok(Number.isNaN(c.parseMark(bad, 20)), bad);
});
test('المعدل الموزون والمطلوب', () => {
  const r = c.weighted([{ weight: 6, mark: 15 }, { weight: 4, mark: 10 }]); near(r.average, 13); assert.ok(r.complete);
  const p = c.weighted([{ weight: 6, mark: 8 }, { weight: 4, mark: null }]); assert.equal(p.complete, false); near(p.average, 8);
  near(c.neededMark(p, 10), 13); near((8 * 6 + 13 * 4) / 10, 10);
  assert.equal(c.weighted([{ weight: 3, mark: null }]).average, null);
});
test('نقاط البيام الإضافية: 19 تضيف 9 نقاط', () => {
  const s = d.BEM.subjects.filter(x => !x.bonus && (!x.optional || x.on)).map(x => ({ weight: x.weight, mark: 10 }));
  near(c.weighted([...s, { bonus: true, mark: 19 }]).average, (250 + 9) / 25);
  near(c.weighted([...s, { bonus: true, mark: 7 }]).average, 10);
});
test('التراكمي والمادة المعادة', () => {
  const r = c.gpa([{ grade: 4, hours: 3 }, { grade: 3, hours: 3 }], { gpa: 3, hours: 30 }); near(r.term, 3.5); near(r.cumulative, 111 / 36);
  const m = c.gpa([{ grade: 3, hours: 3, old: 1 }], { gpa: 2, hours: 30 }); assert.equal(m.hours, 30); near(m.cumulative, 66 / 30);
  const n = c.neededGpa(r, 3.2, 15); near((r.points + n * 15) / 51, 3.2);
  near(c.gpa([{ grade: 80, hours: 3 }]).cumulative, 80);
});
test('السعودية: مثال لائحة الملك سعود 48.25 ÷ 12 = 4.02، والأعلى في المعاد', () => {
  const g = (u, x) => d.UNIS[u].grades.find(([n]) => n === x)[1], ex = [['ب+', 2], ['ج', 3], ['أ', 3], ['ب', 4]];
  const f = u => c.gpa(ex.map(([x, h]) => ({ grade: g(u, x), hours: h })));
  near(f('ksa5').points, 48.25); assert.equal(c.round(f('ksa5').cumulative), 4.02); near(f('ksa4').points, 36.25);
  assert.equal(g('ksa5', 'هـ'), 1); assert.equal(g('ksa4', 'هـ'), 0);
  near(c.gpa([{ grade: 2, hours: 3, old: 3 }], { gpa: 3, hours: 30 }, true).cumulative, 3);
  near(c.gpa([{ grade: 5, hours: 3, old: 1 }], { gpa: 3, hours: 30 }, true).cumulative, 102 / 30);
  assert.equal(c.band(d.UNIS.ksa5.bands, 4.5), 'ممتاز'); assert.equal(c.band(d.UNIS.ksa4.bands, 2.74), 'جيد');
});
test('النسبة الموزونة: 95 و85 و80 تعطي 86، والأوزان 100', () => {
  for (const [k, a] of Object.entries(d.ADMIT)) if (a.w) assert.equal(a.w.reduce((t, x) => t + x), 100, k);
  const f = (w, m) => c.weighted(w.map((weight, i) => ({ weight, mark: m[i] ?? null })).filter(x => x.weight));
  near(f(d.ADMIT.ksu.w, [95, 85, 80]).average, 86); near(c.neededMark(f(d.ADMIT.ksu.w, [95, 85]), 90), 90);
  near(f(d.ADMIT.kau.w, [90, 80, 70, 60]).average, 78);
});
test('فلسطين والكويت: التقديرات والمساق المعاد', () => {
  assert.equal(c.band(d.UNIS.najah.bands, 2.35), 'جيد'); assert.equal(c.band(d.UNIS.najah.bands, 1.69), 'ضعيف'); assert.equal(c.band(d.UNIS.ku.bands, 3.66), 'جيد جدًا');
  near(c.gpa([{ grade: 60, hours: 3, old: 70 }], { gpa: 80, hours: 30 }).cumulative, 79);
  assert.equal(d.UNIS.najah.repeat, 'best'); assert.equal(d.UNIS.ppu.repeat, 'new'); assert.equal(d.UNIS.ku.repeat, 'new');
});
test('التوجيهي: المثال المنشور 87.5', () => {
  const r = c.tawjihi([90, 85, 55, 35], [160, 155, 150, 145]); near(r.average, 87.5); assert.ok(r.complete);
  const p = c.tawjihi([100, 80, 45, 30], [null, null, null, null]); near(c.neededTawjihi(p, 90), 645 / 4);
});
test('حدود التقديرات', () => {
  assert.equal(c.band(d.UNIS.ju.bands, 3.65), 'ممتاز'); assert.equal(c.band(d.UNIS.ju.bands, 3.64), 'جيد جدًا');
  assert.equal(c.band(d.UNIS.yarmouk.bands, 84), 'ممتاز'); assert.equal(c.band(d.DZ_BANDS, 9.99), 'دون معدل النجاح');
  assert.equal(c.ceil(12.001), 12.01); assert.equal(c.ceil(13), 13);
});
