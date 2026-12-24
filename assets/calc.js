// دوال حسابية فقط، بلا واجهة، حتى يسهل اختبارها.
const DIGITS = { '٠': 0, '١': 1, '٢': 2, '٣': 3, '٤': 4, '٥': 5, '٦': 6, '٧': 7, '٨': 8, '٩': 9 };

/** يعيد null للفارغ، وNaN لما ليس رقمًا ضمن [0، max]. يقبل الأرقام العربية والفاصلة. */
export function parseMark(raw, max = Infinity) {
  const s = String(raw ?? '').trim().replace(/[٠-٩]/g, d => DIGITS[d]).replace(/[٫,،]/g, '.');
  if (s === '') return null;
  if (!/^\d*\.?\d+$|^\d+\.$/.test(s)) return NaN;
  const n = Number(s);
  return n <= max ? n : NaN;
}

export const round = (n, d = 2) => Math.round((n + 1e-9) * 10 ** d) / 10 ** d;
export const ceil = (n, d = 2) => Math.ceil((n - 1e-9) * 10 ** d) / 10 ** d;
export const band = (bands, v) => bands?.find(([min]) => round(v) >= min)?.[1] ?? '';

/** items: [{weight, mark|null, bonus?}] ؛ المتوسط من 20 مثلًا. */
export function weighted(items) {
  let points = 0, known = 0, total = 0, bonus = 0, filled = 0;
  for (const { weight = 0, mark, bonus: isBonus } of items) {
    if (isBonus) { if (mark != null) bonus += Math.max(0, mark - 10); continue; }
    total += weight;
    if (mark != null) { points += mark * weight; known += weight; filled++; }
  }
  const missing = total - known;
  return { points, bonus, known, total, missing, filled, complete: total > 0 && missing === 0, average: known ? (missing ? points / known : (points + bonus) / total) : null };
}

/** متوسط العلامة المطلوبة في المواد الناقصة لبلوغ الهدف. */
export const neededMark = (r, target) => r.missing ? (target * r.total - r.points - r.bonus) / r.missing : null;

/** المعدل الفصلي في الجزائر. subjects: [{weight, dev, ev, tp, exam, nodev?}] وعلامة null = لم تُدخل بعد.
 *  متوسط: ((الفرض + التقويم) ÷ 2 + الاختبار × 2) ÷ 3
 *  ثانوي: (الفرض + التقويم + الاختبار × 2) ÷ 4، ومع علامة تطبيقية أو شفهية تُضاف إلى المجموع ويُقسم على 5 */
export function term(stage, subjects, extras = []) {
  const K = 60000, items = [], averages = []; // أوزان صحيحة لتجنب أخطاء الكسور
  for (const x of subjects) {
    const skip = x.nodev && x.dev == null, half = stage === 'm' && !skip ? .5 : 1;
    const parts = [[half, x.ev], ...(skip ? [] : [[half, x.dev]]), ...(stage === 's' && x.tp != null ? [[1, x.tp]] : []), [2, x.exam]];
    const sum = parts.reduce((t, [p]) => t + p, 0), own = parts.map(([p, mark]) => ({ weight: Math.round(K * x.weight * p / sum), mark }));
    items.push(...own); averages.push(weighted(own).average);
  }
  const r = weighted(items), bonus = extras.reduce((t, m) => t + (m == null ? 0 : Math.max(0, m - 10)), 0);
  const out = { points: r.points / K, known: r.known / K, total: r.total / K, missing: r.missing / K, bonus, complete: r.complete, averages };
  return { ...out, average: !r.known ? null : r.complete ? (out.points + bonus) / out.total : r.average };
}

/** courses: [{grade, hours, old?}] ؛ old = العلامة القديمة لمادة معادة، فتُستبدل ولا تتكرر ساعاتها.
 *  best = يُحتسب التقدير الأعلى من الاثنين بدل الجديد. */
export function gpa(courses, prev = null, best = false) {
  let pts = 0, hrs = 0, cumPts = prev ? prev.gpa * prev.hours : 0, cumHrs = prev ? prev.hours : 0;
  for (const { grade, hours, old } of courses) {
    pts += grade * hours; hrs += hours;
    cumPts += (best && prev && old != null ? Math.max(grade, old) : grade) * hours;
    if (prev && old != null) cumPts -= old * hours; else cumHrs += hours;
  }
  return { term: hrs ? pts / hrs : null, termHours: hrs, cumulative: cumHrs ? cumPts / cumHrs : null, points: cumPts, hours: cumHrs };
}
export const neededGpa = (r, target, nextHours) => (target * (r.hours + nextHours) - r.points) / nextHours;

/** المعدل من 100 = (مجموع الحادي عشر من 300 + مجموع الثاني عشر من 700) ÷ 10 */
export function tawjihi(first, second, secondMax = 175) {
  const sum = a => a.reduce((t, x) => t + (x ?? 0), 0);
  const left = second.filter(x => x == null).length;
  return { first: sum(first) / 10, second: sum(second) / 10, average: (sum(first) + sum(second)) / 10,
    firstDone: first.every(x => x != null), left, complete: first.every(x => x != null) && !left, leftMax: left * secondMax };
}
/** العلامة المطلوبة (من secondMax) في كل مبحث متبقٍ من الثاني عشر. */
export const neededTawjihi = (r, target) => r.left ? (target * 10 - r.average * 10) / r.left : null;
