import { BAC, BEM, DZ_BANDS, UNIS, TAWJIHI, ADMIT, ADMIT_PARTS, TERM, ltr } from './data.js';
import { parseMark, round, ceil, band, weighted, neededMark, gpa, neededGpa, tawjihi, neededTawjihi, term } from './calc.js';

const KEY = 'moaddali:';
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(KEY + k)); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(KEY + k, JSON.stringify(v)); } catch { /* التخزين غير متاح */ } },
};
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const fmt = (n, d = 2) => round(n, d).toFixed(d);
const opts = (list, sel) => list.map(([v, t]) => `<option value="${esc(v)}"${String(v) === String(sel) ? ' selected' : ''}>${esc(t)}</option>`).join('');

/** حقل علامة. k = مفتاح القيمة داخل الحالة. */
const mark = (s, k, label, max, extra = '') =>
  `<input id="${k}" data-k="${k}" data-max="${max}" type="text" inputmode="decimal" enterkeyhint="next" autocomplete="off" dir="ltr" placeholder="–" aria-label="${esc(label)} من ${max}" value="${esc(s[k])}" ${extra}>`;
const field = (label, html, cls = '') => `<label class="field ${cls}"><span>${label}</span>${html}</label>`;
// أهداف جاهزة بضغطة واحدة
const chips = (s, list) => `<div class="chips" role="group" aria-label="أهداف جاهزة">${list.map(([v, t]) => `<button type="button" id="t-${String(v).replace('.', '_')}" data-goal="${v}" aria-pressed="${Number(s.target) === v}">${t ? `${t} ` : ''}<b>${v}</b></button>`).join('')}</div>`;
const goals = (bands, max) => bands ? bands.filter(([m]) => m > 0).slice(0, 4).reverse() : max === 100 ? [[80], [85], [90], [95]] : [];
const targetBox = (s, max, label, hint) => `<section class="target"><h2>${label}</h2><p>${hint}</p>${chips(s, goals(max === 20 ? DZ_BANDS.slice(1) : null, max))}
  ${field('المعدل الذي أريده', mark(s, 'target', 'المعدل المستهدف', max))}<output id="need" aria-live="polite"></output></section>`;

const subjectRows = (s, subjects, max) => `<div class="sheet"><div class="row head"><span>المادة</span><span>المعامل</span><span>العلامة من ${max}</span></div>
  ${subjects.map(x => {
    const on = isOn(s, x);
    const name = x.optional
      ? `<label class="check"><input type="checkbox" id="on_${x.id}" data-on="${x.id}"${on ? ' checked' : ''}><span>${x.name}<small>${x.hint}</small></span></label>` : `<span>${x.name}</span>`;
    return `<div class="row${on ? '' : ' off'}">${name}<b>${x.bonus ? '+' : x.weight}</b>${mark(s, 'm_' + x.id, x.name, max, on ? '' : 'disabled')}</div>`;
  }).join('')}</div>`;
const isOn = (s, x) => !x.optional || (s['on_' + x.id] ?? x.on);
const read = (s, k, max) => { const v = parseMark(s[k], max); return Number.isNaN(v) ? null : v; };
const collect = (s, subjects) => weighted(subjects.filter(x => isOn(s, x)).map(x => ({ ...x, mark: read(s, 'm_' + x.id, 20) })));

const idle = { value: '–', title: 'أدخل علاماتك', text: 'تظهر النتيجة هنا مباشرة.' };

function dzResult(s, r, passText) {
  if (r.average == null) return idle;
  if (!r.complete) return { value: fmt(r.average), title: 'معدل مؤقت', text: `محسوب من المواد التي أدخلتها فقط. بقي ${r.missing} من ${r.total} من المعاملات.` };
  const pass = round(r.average) >= 10;
  return { value: fmt(r.average), title: band(DZ_BANDS, r.average), pass, text: `مجموع النقاط ${fmt(r.points + r.bonus)} على ${r.total}. ${pass ? passText : `ينقصك ${fmt(10 - r.average)} للوصول إلى 10.`}` };
}
function dzNeed(s, r, left = 'المواد المتبقية') {
  const t = read(s, 'target', 20);
  if (t == null) return '';
  if (r.average == null) return `أدخل علامة واحدة على الأقل، واترك ${left} فارغة.`;
  if (r.complete) return r.average >= t ? 'معدلك الحالي يحقق هدفك.' : `كل العلامات مُدخلة. ينقصك ${fmt(t - r.average)}. امسح العلامات التي ما زالت أمامك لنحسب المطلوب فيها.`;
  const n = neededMark(r, t);
  if (n <= 0) return 'هدفك مضمون حتى لو حصلت على صفر في الباقي.';
  if (n > 20) return `غير ممكن حسابيًا: تحتاج ${fmt(ceil(n))} من 20 في ${left}.`;
  return `تحتاج <b>${fmt(ceil(n))}</b> من 20 في المتوسط في ${left}.`;
}

const TOOLS = {
  bac: {
    init: () => ({ stream: 'science', target: '10' }),
    form: s => field('الشعبة', `<select id="stream" data-k="stream" data-draw>${opts(Object.entries(BAC).map(([k, v]) => [k, v.name]), s.stream)}</select>`, 'wide')
      + subjectRows(s, BAC[s.stream].subjects, 20)
      + targetBox(s, 20, 'كم أحتاج في المواد المتبقية؟', 'اترك المواد التي لم تمتحن فيها فارغة، واكتب المعدل الذي تريده.'),
    calc: s => { const r = collect(s, BAC[s.stream].subjects); return { ...dzResult(s, r, 'معدل نجاح، مبروك.'), need: dzNeed(s, r) }; },
  },
  bem: {
    init: () => ({ target: '10' }),
    form: s => subjectRows(s, BEM.subjects, 20)
      + `<section class="target"><h2>لم تصل إلى 10 في الشهادة؟</h2><p>يُحتسب المعدل السنوي مع معدل الشهادة للانتقال إلى الأولى ثانوي.</p>
        ${field('المعدل السنوي', mark(s, 'annual', 'المعدل السنوي', 20))}<output id="rescue" aria-live="polite"></output></section>`
      + targetBox(s, 20, 'كم أحتاج في المواد المتبقية؟', 'اترك المواد التي لم تمتحن فيها فارغة، واكتب المعدل الذي تريده.'),
    calc: s => {
      const r = collect(s, BEM.subjects), a = read(s, 'annual', 20);
      const rescue = a == null ? '' : !r.complete ? 'أكمل علامات الشهادة أولًا.'
        : `معدل الانتقال <b>${fmt((r.average + a) / 2)}</b> بالطريقة الأكثر تداولًا: (الشهادة + السنوي) ÷ 2. مصدر آخر يحتسب الشهادة مرتين، فيكون ${fmt((2 * r.average + a) / 3)}. تأكد من مؤسستك.`;
      return { ...dzResult(s, r, 'ناجح في الشهادة، مبروك.'), need: dzNeed(s, r), rescue };
    },
  },
  gpa: {
    init: c => ({ uni: Object.keys(UNIS).find(k => (UNIS[k].country ?? 'jordan') === c), next: '15', rows: [{ h: '3' }, { h: '3' }, { h: '3' }, { h: '3' }, { h: '3' }] }),
    form(s, c, fixed) {
      const u = UNIS[s.uni], list = Object.entries(UNIS).filter(([, v]) => (v.country ?? 'jordan') === c), again = u.repeat && s.rep;
      const grade = (i, k, label) => u.grades
        ? `<select id="${k}${i}" data-row="${i}" data-f="${k}" aria-label="${label}"><option value="">–</option>${opts(u.grades.map(([n, , t]) => [n, ltr(t ?? n)]), s.rows[i][k])}</select>`
        : `<input id="${k}${i}" data-row="${i}" data-f="${k}" data-max="${u.max}" type="text" inputmode="decimal" autocomplete="off" dir="ltr" placeholder="–" aria-label="${label} من ${u.max}" value="${esc(s.rows[i][k])}">`;
      return (fixed ? '' : field(c === 'saudi' ? 'الجامعة أو نظام المعدل' : 'الجامعة', `<select id="uni" data-k="uni" data-draw>${opts(list.map(([k, v]) => [k, v.name]), s.uni)}</select>`, 'wide'))
        + `<div class="pair">${field(`المعدل التراكمي السابق (من ${u.max})`, mark(s, 'prevGpa', 'المعدل التراكمي السابق', u.max))}
          ${field('الساعات المقطوعة سابقًا', mark(s, 'prevHours', 'الساعات السابقة', 300))}</div><p class="note">اتركهما فارغين إن كان هذا فصلك الأول.</p>${u.repeat ? `<label class="check"><input type="checkbox" id="rep" data-k="rep" data-draw${s.rep ? ' checked' : ''}><span>عندي مادة معادة هذا الفصل</span></label>` : ''}
        <div class="sheet"><div class="row course head"><span>المادة</span><span>الساعات</span><span>العلامة</span><span></span></div>
        ${s.rows.map((r, i) => `<div class="row course"><input id="n${i}" data-row="${i}" data-f="n" type="text" autocomplete="off" placeholder="مادة ${i + 1}" aria-label="اسم المادة ${i + 1}" value="${esc(r.n)}">
          <select id="h${i}" data-row="${i}" data-f="h" aria-label="ساعات المادة ${i + 1}">${opts([1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => [n, n]), r.h ?? 3)}</select>
          ${grade(i, 'g', `علامة المادة ${i + 1}`)}<button type="button" class="del" data-del="${i}" aria-label="حذف المادة ${i + 1}">×</button>
          ${again ? `<label class="check again"><input type="checkbox" id="r${i}" data-row="${i}" data-f="r" data-draw${r.r ? ' checked' : ''}><span>مادة معادة</span></label>${r.r ? `<label class="again old">العلامة القديمة ${grade(i, 'o', `العلامة القديمة للمادة ${i + 1}`)}</label>` : ''}` : ''}</div>`).join('')}
        <button type="button" class="add" data-add>+ أضف مادة</button></div>
        <section class="target"><h2>كم أحتاج لأصل إلى هدفي؟</h2><p>يحسب المعدل المطلوب في ساعاتك القادمة، بعد المواد المُدخلة أعلاه.</p>${chips(s, goals(u.bands, u.max))}
        <div class="pair">${field('التراكمي الذي أريده', mark(s, 'target', 'التراكمي المستهدف', u.max))}${field('ساعاتي القادمة', mark(s, 'next', 'الساعات القادمة', 300))}</div><output id="need" aria-live="polite"></output></section>`;
    },
    calc(s) {
      const u = UNIS[s.uni], pts = v => u.grades ? (u.grades.find(([n]) => n === v)?.[1] ?? null) : (x => Number.isNaN(x) ? null : x)(parseMark(v, u.max));
      const pg = read(s, 'prevGpa', u.max), ph = read(s, 'prevHours', 300), prev = pg != null && ph ? { gpa: pg, hours: ph } : null, rep = u.repeat && s.rep;
      const waiting = !prev && (pg != null || ph) ? ' أكمل المعدل السابق وساعاته ليدخلا في الحساب.' : '';
      const rows = s.rows.map(r => ({ grade: pts(r.g), hours: Number(r.h ?? 3), old: rep && r.r ? pts(r.o) : null, again: rep && r.r })).filter(r => r.grade != null);
      const r = gpa(rows, prev, u.repeat === 'best');
      let need = '';
      const t = read(s, 'target', u.max), nh = read(s, 'next', 300);
      if (t != null && nh) {
        if (!r.hours) need = 'أدخل معدلك السابق أو علامات هذا الفصل أولًا.';
        else {
          const n = neededGpa(r, t, nh);
          need = n <= 0 ? 'هدفك مضمون.' : n > u.max ? `غير ممكن خلال ${nh} ساعة: تحتاج ${fmt(ceil(n))} من ${u.max}. جرّب ساعات أكثر أو هدفًا أقرب.` : `تحتاج معدل <b>${fmt(ceil(n))}</b> من ${u.max} في ${nh} ساعة القادمة.`;
        }
      }
      if (r.cumulative == null) return { ...idle, text: waiting.trim() || idle.text, need };
      const missOld = prev && rows.some(x => x.again && x.old == null) ? ' اختر العلامة القديمة للمادة المعادة.' : '';
      return { value: fmt(r.cumulative), title: band(u.bands, r.cumulative) || (prev ? 'المعدل التراكمي' : 'معدل الفصل'),
        text: `${prev ? `التراكمي بعد ${r.hours} ساعة.${r.term != null ? ` هذا الفصل ${fmt(r.term)}.` : ''}` : `معدل الفصل، ${r.hours} ساعة.`}${missOld}${waiting}`, need };
    },
  },
  term: {
    init: () => ({ lvl: 'm4', target: '10' }),
    form(s) {
      const L = TERM[s.lvl], sec = L.stage === 's';
      const cell = (k, x, label, on) => `<label><small>${label}</small>${mark(s, `${k}_${x.id}`, `${label}، ${x.name}`, 20, on ? '' : 'disabled')}</label>`;
      return field('السنة أو الشعبة', `<select id="lvl" data-k="lvl" data-draw>${opts(Object.entries(TERM).map(([k, v]) => [k, v.name]), s.lvl)}</select>`, 'wide')
        + `<p class="note">اترك العلامات التي لم تصلك بعد فارغة.${sec ? ' خانة «تطبيقي» للأعمال التطبيقية أو التعبير الشفهي، اتركها فارغة إن لم تكن للمادة.' : ''}</p><div class="sheet">
        ${L.subjects.map(x => { const on = isOn(s, x), w = `w_${s.lvl}_${x.id}`; return `<div class="sub${on ? '' : ' off'}"><div class="top">${x.optional ? `<label class="check"><input type="checkbox" id="on_${x.id}" data-on="${x.id}"${on ? ' checked' : ''}><span>${x.name}<small>${x.hint}</small></span></label>` : `<strong>${x.name}</strong>`}
          ${on ? `<b data-sub="${x.id}"></b><label class="coef"><small>المعامل</small><input id="${w}" data-k="${w}" data-max="20" type="text" inputmode="decimal" enterkeyhint="next" autocomplete="off" dir="ltr" aria-label="معامل ${x.name}" value="${esc(s[w] ?? x.weight)}"></label>` : ''}</div>
          ${on ? `<div class="marks">${cell('e', x, 'التقويم', on)}${cell('d', x, 'الفرض', on)}${sec && x.tp ? cell('p', x, 'تطبيقي', on) : ''}${cell('x', x, 'الاختبار', on)}</div>` : ''}</div>`; }).join('')}</div>
        <div class="pair">${field('المطالعة (اختياري)', mark(s, 'read', 'المطالعة', 20))}${field('المشاريع (اختياري)', mark(s, 'proj', 'المشاريع', 20))}</div>`
        + targetBox(s, 20, 'كم أحتاج في الاختبارات؟', 'اترك الاختبارات القادمة فارغة، واكتب المعدل الذي تريده.');
    },
    calc(s) {
      const L = TERM[s.lvl], list = L.subjects.filter(x => isOn(s, x)), v = k => read(s, k, 20);
      const r = term(L.stage, list.map(x => ({ nodev: x.nodev, weight: v(`w_${s.lvl}_${x.id}`) ?? x.weight, ev: v('e_' + x.id), dev: v('d_' + x.id), tp: x.tp ? v('p_' + x.id) : null, exam: v('x_' + x.id) })), [v('read'), v('proj')]);
      const subs = Object.fromEntries(list.map((x, i) => [x.id, r.averages[i] == null ? '' : fmt(r.averages[i])])), need = dzNeed(s, r, 'العلامات المتبقية');
      if (r.average == null) return { ...idle, need, subs };
      if (!r.complete) return { value: fmt(r.average), title: 'معدل مؤقت', text: 'محسوب من العلامات التي أدخلتها فقط.', need, subs };
      return { ...dzResult(s, r, ''), title: 'المعدل الفصلي', text: `مجموع النقاط ${fmt(r.points + r.bonus)} على ${round(r.total)}.`, need, subs };
    },
  },
  admit: {
    init: () => ({ adm: 'ksu' }),
    form(s) {
      const a = ADMIT[s.adm], parts = ADMIT_PARTS.map(([id, name], i) => ({ id, name, w: a.w?.[i] })).filter(p => !a.w || p.w);
      return field('الجامعة', `<select id="adm" data-k="adm" data-draw>${opts(Object.entries(ADMIT).map(([k, v]) => [k, v.name]), s.adm)}</select>`, 'wide')
        + `<p class="note">${a.w ? `أوزان القبول المنشورة لعام ${a.year}.` : 'اكتب الأوزان من دليل القبول في جامعتك، ومجموعها 100.'}</p>
        <div class="sheet"><div class="row head"><span>الاختبار</span><span>الوزن %</span><span>درجتك من 100</span></div>
        ${parts.map(p => `<div class="row"><span>${p.name}</span>${a.w ? `<b>${p.w}</b>` : mark(s, 'w_' + p.id, `وزن ${p.name}`, 100)}${mark(s, 'm_' + p.id, p.name, 100)}</div>`).join('')}</div>`
        + targetBox(s, 100, 'كم أحتاج في الاختبار المتبقي؟', 'اترك الاختبار الذي لم تقدمه فارغًا، واكتب النسبة الموزونة التي تريدها.');
    },
    calc(s) {
      const a = ADMIT[s.adm], items = ADMIT_PARTS.map(([id], i) => ({ weight: a.w ? a.w[i] : read(s, 'w_' + id, 100) ?? 0, mark: read(s, 'm_' + id, 100) })).filter(x => x.weight);
      const total = items.reduce((t, x) => t + x.weight, 0), t = read(s, 'target', 100);
      if (round(total) !== 100) return { ...idle, title: 'أكمل الأوزان', text: `مجموع الأوزان الآن ${round(total)}، ويجب أن يكون 100.` };
      const r = weighted(items);
      let need = '';
      if (t != null) {
        if (r.average == null) need = 'أدخل درجة واحدة على الأقل.';
        else if (r.complete) need = r.average >= t ? 'نسبتك تحقق هدفك.' : `ينقصك ${fmt(t - r.average)} عن هدفك.`;
        else { const n = neededMark(r, t); need = n <= 0 ? 'هدفك مضمون.' : n > 100 ? `غير ممكن حسابيًا. أعلى نسبة يمكنك بلوغها ${fmt((r.points + r.missing * 100) / 100)}.` : `تحتاج <b>${fmt(ceil(n))}</b> من 100 ${items.filter(x => x.mark == null).length > 1 ? 'في المتوسط في الاختبارات المتبقية' : 'في الاختبار المتبقي'}.`; }
      }
      if (r.average == null) return { ...idle, need };
      return { value: fmt(r.complete ? r.average : r.points / 100), title: r.complete ? 'النسبة الموزونة' : 'جمعت حتى الآن', text: r.complete ? 'القبول تنافسي، والنسبة وحدها لا تضمنه.' : `بقي ${r.missing}% من الوزن.`, need };
    },
  },
  tawjihi: {
    init: () => ({ fld: 'health', mode: 'marks' }),
    form(s) {
      const f = TAWJIHI.fields[s.fld], line = (k, name, max) => `<div class="row two"><span>${name}</span>${mark(s, k, name, max)}<b>/ ${max}</b></div>`;
      return field('الحقل', `<select id="fld" data-k="fld" data-draw>${opts(Object.entries(TAWJIHI.fields).map(([k, v]) => [k, v.name]), s.fld)}</select>`, 'wide')
        + `<div class="sheet"><div class="row two title"><h2>الحادي عشر، 30%</h2><label class="check"><input type="checkbox" id="mode" data-mode${s.mode === 'total' ? ' checked' : ''}><span>أعرف المجموع فقط</span></label></div>
        ${s.mode === 'total' ? line('total', 'مجموع الحادي عشر', 30) : TAWJIHI.first.map(x => line('a_' + x.id, x.name, x.max)).join('')}</div>
        <div class="sheet"><div class="row two title"><h2>الثاني عشر، 70%</h2></div>${f.subjects.map((n, i) => line('b_' + i, n, TAWJIHI.secondMax)).join('')}</div>`
        + targetBox(s, 100, 'كم أحتاج في الثاني عشر؟', 'أدخل علامات الحادي عشر، واترك مباحث الثاني عشر التي لم تمتحن فيها فارغة.');
    },
    calc(s) {
      const f = TAWJIHI.fields[s.fld], tot = read(s, 'total', 30);
      const first = s.mode === 'total' ? [tot == null ? null : tot * 10] : TAWJIHI.first.map(x => read(s, 'a_' + x.id, x.max));
      const second = f.subjects.map((_, i) => read(s, 'b_' + i, TAWJIHI.secondMax)), r = tawjihi(first, second), t = read(s, 'target', 100);
      let need = '';
      if (t != null) {
        if (!r.firstDone) need = 'أكمل علامات الحادي عشر أولًا.';
        else if (!r.left) need = r.average >= t ? 'معدلك يحقق هدفك.' : `ينقصك ${fmt(t - r.average)} عن هدفك.`;
        else { const n = neededTawjihi(r, t); need = n <= 0 ? 'هدفك مضمون.' : n > 175 ? `غير ممكن حسابيًا. أعلى معدل يمكنك بلوغه ${fmt(r.average + r.leftMax / 10)}.` : `تحتاج <b>${fmt(ceil(n, 1), 1)}</b> من 175 في كل مبحث متبقٍ، أي ${fmt(ceil(n / 1.75, 1), 1)}%.`; }
      }
      if ([...first, ...second].every(x => x == null)) return { ...idle, need };
      return { value: fmt(r.average), title: r.complete ? 'المعدل النهائي' : 'جمعت حتى الآن', text: `الحادي عشر ${fmt(r.first)} من 30، والثاني عشر ${fmt(r.second)} من 70.`, need };
    },
  },
};

/** كم بقي للتقدير التالي */
function nextStep(out, r, { max, bands }) {
  const next = out.querySelector('.next'), none = r.value === '–', v = Number(r.value);
  out.querySelector('.of').textContent = none ? '' : `من ${max}`; next.textContent = '';
  if (none || !bands) return;
  const up = [...bands].reverse().find(([from]) => from > v);
  if (up) next.innerHTML = `بقي <b>${fmt(up[0] - v)}</b> لتصل إلى ${up[1]}`; else next.textContent = 'أنت في أعلى تقدير.';
}
/** صورة النتيجة للمشاركة. تُرسم على الجهاز ولا تُرفع إلى أي خادم. */
async function card(name, r, place, max) {
  const F = '"IBM Plex Sans Arabic",sans-serif';
  try { await Promise.all([700, 500].map(w => document.fonts.load(`${w} 60px ${F}`, name + r.value))); } catch { /* خط بديل */ }
  const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = 1080; c.height = 1350;
  const text = (t, y, size, color, w = 700, wide = 900) => { x.fillStyle = color; let z = size; do { x.font = `${w} ${z}px ${F}`; z -= 4; } while (x.measureText(t).width > wide && z > 24); x.fillText(t, 540, y); };
  x.fillStyle = '#123c32'; x.fillRect(0, 0, 1080, 1350); x.textAlign = 'center'; x.direction = 'rtl';
  text('معدلي', 130, 64, '#fff');
  x.fillStyle = '#fff'; x.beginPath(); x.roundRect(90, 200, 900, 900, 28); x.fill();
  x.fillStyle = '#f3bd4e'; x.beginPath(); x.roundRect(90, 200, 900, 24, [28, 28, 0, 0]); x.fill();
  text(place || name, 350, 58, '#17241f', 700, 780); x.fillStyle = '#d9e2dd'; x.fillRect(150, 410, 780, 3);
  text('معدلي', 520, 44, '#55655e', 500);
  x.direction = 'ltr'; text(r.value, 730, 230, '#0f7a55', 700, 760); x.direction = 'rtl'; text(`من ${max}`, 815, 46, '#55655e', 500);
  x.fillStyle = '#d9e2dd'; x.fillRect(150, 870, 780, 3); text(r.title, 1010, 84, '#17241f', 700, 780);
  text('احسب معدلك أنت أيضًا', 1200, 48, '#fff'); x.direction = 'ltr'; text('mo3adali.com', 1275, 44, '#f3bd4e', 500);
  const blob = await new Promise(ok => c.toBlob(ok, 'image/png')), file = new File([blob], 'mo3adali.png', { type: 'image/png' });
  globalThis.gtag?.('event', 'share_card');
  if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file] }); } catch { /* أُلغيت المشاركة */ } return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}

function mount(root) {
  const id = root.dataset.tool, T = TOOLS[id], land = root.dataset.country, fixed = root.dataset.uni, slot = fixed ? `gpa-u-${fixed}` : id === 'gpa' && land !== 'jordan' ? `gpa-${land}` : id;
  let s = { ...T.init(land), ...(store.get(slot) ?? {}) }, undo = null;
  if (s.uni && !UNIS[s.uni]) s = T.init(land);
  if (fixed) s.uni = fixed;
  if (s.lvl && !TERM[s.lvl]) s = T.init(land);
  if (s.rows?.some(r => r.r)) s.rep ??= true;
  const scale = () => id === 'gpa' ? UNIS[s.uni] : ['bac', 'bem', 'term'].includes(id) ? { max: 20, bands: DZ_BANDS } : { max: 100 };
  const form = root.querySelector('form'), out = root.querySelector('.result');
  const $ = q => root.querySelector(q);
  const draw = () => { const f = form.contains(document.activeElement) ? document.activeElement.id : null; form.innerHTML = T.form(s, land, fixed); update(); if (f) form.querySelector('#' + CSS.escape(f))?.focus(); };
  function update() {
    form.querySelectorAll('[data-max]').forEach(i => { const bad = Number.isNaN(parseMark(i.value, +i.dataset.max)); i.toggleAttribute('data-bad', bad); i.setAttribute('aria-invalid', bad); });
    const r = T.calc(s), bad = form.querySelector('[data-bad]');
    out.querySelector('.score').textContent = r.value;
    out.querySelector('.score').dataset.len = r.value.length;
    nextStep(out, r, scale());
    const now = r.value === '–' || bad ? null : r.title;
    root.querySelector('[data-card]').disabled = !now;
    root.querySelector('[data-verify]').hidden = !now;
    out.querySelector('h2').textContent = bad ? 'راجع العلامة المظللة' : r.title;
    out.querySelector('p').textContent = bad ? `القيمة يجب أن تكون رقمًا بين 0 و${bad.dataset.max}.` : r.text;
    if ($('#need')) $('#need').innerHTML = r.need ?? '';
    if ($('#rescue')) $('#rescue').innerHTML = r.rescue ?? '';
    form.querySelectorAll('[data-sub]').forEach(o => { o.textContent = r.subs?.[o.dataset.sub] ?? ''; });
    store.set(slot, s);
  }
  form.addEventListener('input', () => { globalThis.gtag?.('event', 'use_calculator', { calculator: root.dataset.country + '_' + id }); }, { once: true }); // اسم الحاسبة فقط، دون أي علامة
  form.addEventListener('submit', e => e.preventDefault());
  // Enter ينتقل إلى الحقل التالي، والضغط على علامة يحدّدها لتعديلها مباشرة
  form.addEventListener('keydown', e => {
    if (e.key !== 'Enter' || !e.target.matches('input:not([type=checkbox])')) return;
    e.preventDefault();
    const all = [...form.querySelectorAll('input:not([type=checkbox]):not(:disabled)')], next = all[all.indexOf(e.target) + 1];
    next ? next.focus() : e.target.blur();
  });
  form.addEventListener('focusin', e => { if (e.target.dataset.max) e.target.select(); });
  form.addEventListener('input', e => {
    const d = e.target.dataset, v = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    if (d.k) {
      if (d.k === 'uni' && UNIS[s.uni].name !== UNIS[v].name) { s.rows.forEach(r => { delete r.g; delete r.o; delete r.r; }); if (UNIS[s.uni].max !== UNIS[v].max) { s.prevGpa = ''; s.target = ''; } }
      s[d.k] = v;
    } else if (d.on) { s['on_' + d.on] = v; return draw(); }
    else if (d.row) s.rows[d.row][d.f] = v;
    else if ('mode' in d) { s.mode = v ? 'total' : 'marks'; return draw(); }
    'draw' in d ? draw() : update();
  });
  form.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.goal) { s.target = b.dataset.goal; draw(); }
    if ('add' in b.dataset) { s.rows.push({ h: '3' }); draw(); form.querySelector(`#n${s.rows.length - 1}`).focus(); }
    if (b.dataset.del) { s.rows.splice(+b.dataset.del, 1); if (!s.rows.length) s.rows.push({ h: '3' }); draw(); }
  });
  const clear = root.querySelector('[data-clear]');
  clear.addEventListener('click', () => {
    if (undo) { s = undo; undo = null; clear.textContent = 'مسح العلامات'; }
    else { undo = s; const keep = {}; for (const k in s) if (['stream', 'uni', 'fld', 'mode', 'adm', 'lvl'].includes(k) || /^(w|on)_/.test(k)) keep[k] = s[k]; s = { ...T.init(land), ...keep }; clear.textContent = 'تراجع عن المسح'; }
    draw();
  });
  form.addEventListener('input', () => { if (undo) { undo = null; clear.textContent = 'مسح العلامات'; } });
  root.querySelector('[data-card]').addEventListener('click', () => card(fixed ? 'معدلي' : root.dataset.name, T.calc(s), id === 'gpa' && s.uni && /^(ال)?جامعة (?!أخرى)/.test(UNIS[s.uni].name) ? UNIS[s.uni].name : '', scale().max));
  // سؤال المطابقة: يُسجَّل الجواب المختار فقط، دون أي علامة
  const verify = root.querySelector('[data-verify]');
  verify.addEventListener('click', e => {
    const v = e.target.closest('[data-v]')?.dataset.v, [msg, box] = verify.children;
    if (!v) return;
    if (v === 'no') {
      msg.textContent = 'أين الخطأ برأيك؟';
      box.innerHTML = [['scale', 'سلم العلامات أو التقدير'], ['weights', 'الساعات أو المعاملات'], ['repeat', 'المادة المعادة'], ['other', 'لا أعرف']].map(([k, t]) => `<button type="button" data-v="wrong_${k}">${t}</button>`).join('');
      box.firstElementChild.focus(); return;
    }
    globalThis.gtag?.('event', 'result_' + v, { calculator: root.dataset.page });
    msg.textContent = v === 'ok' ? 'شكرًا. شارك الحاسبة مع زملائك.' : 'شكرًا، سنراجع قواعد هذه الصفحة. اعتمد كشفك الرسمي.'; box.remove();
  });
  const share = root.querySelector('[data-copy]'), phone = !!navigator.share && matchMedia('(pointer: coarse)').matches;
  if (phone) share.textContent = 'مشاركة النتيجة';
  share.addEventListener('click', async () => {
    const r = T.calc(s), url = document.querySelector('link[rel=canonical]')?.href ?? '', text = `${root.dataset.name}: ${r.value} (${r.title})`;
    if (phone) { try { await navigator.share({ text, ...(url && { url }) }); } catch { /* أُلغيت المشاركة */ } return; }
    try { await navigator.clipboard.writeText(`${text}\n${url}`.trim()); share.textContent = 'تم النسخ'; } catch { share.textContent = 'تعذر النسخ'; }
    setTimeout(() => { share.textContent = 'نسخ النتيجة'; }, 1800);
  });
  store.set('country', land); store.set('last', root.dataset.page);
  draw();
}

function home(root) {
  const btns = [...root.querySelectorAll('[data-pick]')], lists = [...root.querySelectorAll('[data-list]')];
  // [الأعلى، معدلي، هدفي، الخطوة]
  const DEMO = { jordan: [4, 2.9, 3.2, .05], algeria: [20, 11, 12, .25], saudi: [5, 3.6, 4, .05], palestine: [100, 72, 78, 1], kuwait: [4, 2.9, 3.2, .05] }, dm = k => root.querySelector('#dm-' + k);
  let demo = DEMO.jordan;
  const play = () => {
    const [max, , , step] = demo, now = +dm('now').value, goal = +dm('goal').value, done = +dm('done').value / 100, d = step === 1 ? 0 : 2, n = (goal - now * done) / (1 - done);
    root.querySelector('#dmo-now').textContent = fmt(now, d); root.querySelector('#dmo-goal').textContent = fmt(goal, d); root.querySelector('#dmo-done').textContent = `${Math.round(done * 100)}%`;
    for (const k of ['now', 'goal', 'done']) { const e = dm(k); e.style.setProperty('--p', `${(e.value - e.min) / (e.max - e.min) * 100}%`); }
    dm('max').textContent = `من ${max}`;
    dm('need').textContent = n > max ? `+${max}` : fmt(Math.max(0, ceil(n, d)), d);
    dm('text').textContent = n > max ? `هدف صعب: يحتاج أكثر من ${max}. قلّل الهدف قليلًا.` : n <= 0 ? 'هدفك مضمون.' : 'في كل ما تبقى لك من مواد.'; root.querySelector('.ans').classList.toggle('far', n > max);
  };
  const setDemo = c => { demo = DEMO[c]; for (const [k, v] of [['now', demo[1]], ['goal', demo[2]]]) { const e = dm(k); e.min = 0; e.max = demo[0]; e.step = demo[3]; e.value = v; } const e = dm('done'); e.min = 5; e.max = 95; e.step = 5; e.value = 60; play(); };
  root.querySelector('[data-demo]').addEventListener('input', play);
  // كشف علامات مصغّر: مواد كل بلد ومقياسه، بأرقام مثال يغيّرها الطالب
  const UNI = { jordan: 'ju', saudi: 'ksa5', palestine: 'ppu', kuwait: 'ku' }, COURSES = ['اللغة الإنجليزية', 'الرياضيات', 'الكيمياء العامة', 'مهارات الحاسوب'];
  const SLIP = { algeria: [['اللغة العربية', 5, 14], ['الرياضيات', 4, 12.5], ['اللغة الفرنسية', 3, 13], ['التاريخ والجغرافيا', 3, 15]], palestine: [85, 74, 78, 90], jordan: ['ب+', 'ب', 'ج+', 'أ'], saudi: ['ب+', 'ب', 'ج+', 'أ'], kuwait: ['B+', 'B', 'C+', 'A'] };
  const slip = root.querySelector('[data-slip]');
  let paper;
  const total = () => {
    let pts = 0, w = 0;
    slip.querySelectorAll('[data-w]').forEach(e => {
      const v = paper.grades ? paper.grades.find(([g]) => g === e.value)?.[1] ?? null : parseMark(e.value, paper.max);
      e.toggleAttribute('data-bad', Number.isNaN(v)); e.setAttribute('aria-invalid', Number.isNaN(v));
      if (v != null && !Number.isNaN(v)) { pts += v * e.dataset.w; w += +e.dataset.w; }
    });
    slip.querySelector('#slip-avg').textContent = w ? fmt(pts / w) : '–';
    slip.querySelector('#slip-band').textContent = w ? band(paper.bands, pts / w) : '';
  };
  const setSlip = c => {
    const dz = c === 'algeria', hours = [3, 3, 3, 2]; paper = dz ? { max: 20, bands: DZ_BANDS } : UNIS[UNI[c]];
    const rows = SLIP[c].map((x, i) => dz ? x : [COURSES[i], hours[i], x]);
    slip.querySelector('.lines').innerHTML = `<div class="line head"><span>المادة</span><span>${dz ? 'المعامل' : 'الساعات'}</span><span>${paper.grades ? 'التقدير' : `من ${paper.max}`}</span></div>` + rows.map(([n, w, v], i) => `<div class="line"><span>${n}</span><b>${w}</b>${paper.grades
      ? `<select id="sl${i}" data-w="${w}" aria-label="تقدير ${n}"><option value="">–</option>${opts(paper.grades.map(([g, , t]) => [g, ltr(t ?? g)]), v)}</select>`
      : `<input id="sl${i}" data-w="${w}" type="text" inputmode="decimal" autocomplete="off" dir="ltr" placeholder="–" aria-label="علامة ${n} من ${paper.max}" value="${v}">`}</div>`).join('');
    slip.querySelector('[data-go]').href = root.querySelector(`[data-list="${c}"] a`).getAttribute('href'); total();
  };
  slip.addEventListener('input', total);
  const pick = c => { setDemo(c); setSlip(c); btns.forEach(b => b.setAttribute('aria-pressed', b.dataset.pick === c)); lists.forEach(l => { l.hidden = l.dataset.list !== c; }); };
  btns.forEach(b => b.addEventListener('click', () => { pick(b.dataset.pick); store.set('country', b.dataset.pick); }));
  let zone = ''; try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch { /* غير متاح */ }
  const saved = store.get('country') ?? { 'Asia/Riyadh': 'saudi', 'Africa/Algiers': 'algeria', 'Asia/Kuwait': 'kuwait', 'Asia/Hebron': 'palestine', 'Asia/Gaza': 'palestine' }[zone];
  pick(btns.some(b => b.dataset.pick === saved) ? saved : 'jordan');
  const last = root.querySelector(`[data-page="${CSS.escape(store.get('last') ?? '')}"]`), resume = root.querySelector('[data-resume]');
  if (last) { resume.hidden = false; resume.href = last.getAttribute('href'); resume.querySelector('b').textContent = `${last.querySelector('strong').textContent}، ${btns.find(b => b.dataset.pick === last.closest('[data-list]').dataset.list).textContent}`; }
}

export function start(scope = document) { scope.querySelectorAll('[data-tool]').forEach(mount); scope.querySelectorAll('[data-home]').forEach(home); }
