// كل قواعد الدول هنا. لتعديل معامل أو إضافة دولة: عدّل هذا الملف فقط.
export const VERIFIED = 'كانون الأول / ديسمبر 2026';

const common = (over = {}) => ({ islamic: 2, history: 2, philo: 2, french: 2, english: 2, ...over });
const NAMES = {
  science: 'علوم الطبيعة والحياة', math: 'الرياضيات', physics: 'العلوم الفيزيائية', arabic: 'اللغة العربية',
  islamic: 'العلوم الإسلامية', history: 'التاريخ والجغرافيا', philo: 'الفلسفة', french: 'اللغة الفرنسية',
  english: 'اللغة الإنجليزية', tech: 'التكنولوجيا', accounting: 'التسيير المحاسبي والمالي',
  economy: 'الاقتصاد والمناجمنت', law: 'القانون', third: 'اللغة الأجنبية الثالثة',
};
const stream = (name, w) => ({
  name,
  subjects: [
    ...Object.entries(w).map(([id, weight]) => ({ id, name: NAMES[id], weight })),
    { id: 'sport', name: 'التربية البدنية', weight: 1, optional: true, on: true, hint: 'ألغِ الاختيار إن كنت معفى' },
    { id: 'amazigh', name: 'اللغة الأمازيغية', weight: 2, optional: true, on: false, hint: 'لمن يمتحن فيها فقط' },
  ],
});

export const BAC = {
  science: stream('علوم تجريبية', { science: 6, math: 5, physics: 5, arabic: 3, ...common() }),
  math: stream('رياضيات', { math: 7, physics: 6, arabic: 3, science: 2, ...common() }),
  tech: stream('تقني رياضي', { tech: 7, math: 6, physics: 6, arabic: 3, ...common() }),
  gestion: stream('تسيير واقتصاد', { accounting: 6, math: 5, economy: 5, arabic: 3, law: 2, ...common({ history: 4 }) }),
  letters: stream('آداب وفلسفة', { arabic: 6, philo: 6, history: 4, french: 3, english: 3, islamic: 2, math: 2 }),
  languages: stream('لغات أجنبية', { arabic: 5, french: 5, english: 5, third: 4, islamic: 2, history: 2, philo: 2, math: 2 }),
};

export const BEM = {
  subjects: [
    { id: 'arabic', name: 'اللغة العربية', weight: 5 }, { id: 'math', name: 'الرياضيات', weight: 4 },
    { id: 'french', name: 'اللغة الفرنسية', weight: 3 }, { id: 'history', name: 'التاريخ والجغرافيا', weight: 3 },
    { id: 'science', name: 'علوم الطبيعة والحياة', weight: 2 }, { id: 'physics', name: 'العلوم الفيزيائية والتكنولوجيا', weight: 2 },
    { id: 'islamic', name: 'التربية الإسلامية', weight: 2 }, { id: 'english', name: 'اللغة الإنجليزية', weight: 2 },
    { id: 'civic', name: 'التربية المدنية', weight: 1 },
    { id: 'sport', name: 'التربية البدنية', weight: 1, optional: true, on: true, hint: 'ألغِ الاختيار إن كنت معفى' },
    { id: 'amazigh', name: 'اللغة الأمازيغية', weight: 2, optional: true, on: false, hint: 'لمن يمتحن فيها فقط' },
    { id: 'art', name: 'التربية التشكيلية أو الموسيقية', bonus: true, optional: true, on: false, hint: 'يُحتسب ما فوق 10 فقط' },
  ],
};

// المعدل الفصلي. المعاملات قابلة للتعديل من الواجهة لأنها قد تختلف بين المؤسسات.
// tp: للمادة أعمال تطبيقية أو تعبير شفهي. nodev: قد لا يكون لها فرض.
const TP = new Set(['science', 'physics', 'arabic', 'french', 'english', 'third', 'tech', 'info', 'amazigh']);
const TERM_NAMES = { ...NAMES, civic: 'التربية المدنية', info: 'الإعلام الآلي' };
const sheet = (stage, name, w, extra = []) => ({ stage, name, subjects: [
  ...Object.entries(w).map(([id, weight]) => ({ id, name: stage === 'm' && id === 'islamic' ? 'التربية الإسلامية' : TERM_NAMES[id], weight, tp: stage === 's' && TP.has(id) })),
  ...extra,
  { id: 'sport', name: 'التربية البدنية', weight: 1, nodev: true, optional: true, on: true, hint: 'ألغِ الاختيار إن كنت معفى' },
  { id: 'art', name: stage === 'm' ? 'التربية التشكيلية أو الموسيقية' : 'التربية الفنية', weight: 1, nodev: true, optional: true, on: false, hint: 'إن كنت تدرسها' },
  { id: 'amazigh', name: 'اللغة الأمازيغية', weight: 2, tp: stage === 's', optional: true, on: false, hint: 'إن كنت تدرسها' },
] });
const INFO = [{ id: 'info', name: 'المعلوماتية', weight: 1, nodev: true, optional: true, on: false, hint: 'إن كنت تدرسها' }];
const mid = (y, ar, ma, fr, en, hi, sc, ph, is) => sheet('m', `${y} متوسط`, { arabic: ar, math: ma, french: fr, english: en, history: hi, science: sc, physics: ph, islamic: is, civic: 1 }, INFO);
const base = { arabic: 2, islamic: 2, history: 2, french: 2, english: 2 };
export const TERM = {
  m1: mid(1, 2, 2, 1, 1, 2, 1, 1, 1), m2: mid(2, 3, 3, 2, 2, 2, 2, 2, 1), m3: mid(3, 3, 3, 2, 2, 2, 2, 2, 1), m4: mid(4, 5, 4, 3, 2, 3, 2, 2, 2),
  s1st: sheet('s', '1 ثانوي، علوم وتكنولوجيا', { math: 5, physics: 4, science: 4, ...base, arabic: 3, tech: 2, info: 2 }),
  s1l: sheet('s', '1 ثانوي، آداب', { arabic: 5, french: 3, english: 3, history: 3, islamic: 2, math: 2, physics: 2, science: 2, info: 2 }),
  s2science: sheet('s', '2 ثانوي، علوم تجريبية', { science: 6, math: 5, physics: 5, ...base }),
  s2math: sheet('s', '2 ثانوي، رياضيات', { math: 7, physics: 6, science: 2, ...base }),
  s2tech: sheet('s', '2 ثانوي، تقني رياضي', { math: 6, tech: 6, physics: 5, ...base }),
  s2gestion: sheet('s', '2 ثانوي، تسيير واقتصاد', { accounting: 5, economy: 4, math: 3, law: 2, ...base, history: 3 }),
  s2letters: sheet('s', '2 ثانوي، آداب وفلسفة', { arabic: 5, philo: 5, history: 4, french: 3, english: 3, islamic: 2, math: 2, science: 2, physics: 2 }),
  s2languages: sheet('s', '2 ثانوي، لغات أجنبية', { arabic: 4, third: 4, french: 4, english: 4, history: 4, islamic: 2, math: 2 }),
  ...Object.fromEntries(Object.entries(BAC).map(([k, b]) => ['s3' + k, sheet('s', `3 ثانوي، ${b.name}`, Object.fromEntries(b.subjects.filter(x => !x.optional).map(x => [x.id, x.weight])))])),
};

// من الأعلى إلى الأدنى: [الحد الأدنى، التقدير]
export const DZ_BANDS = [[18, 'ممتاز'], [16, 'جيد جدًا'], [14, 'جيد'], [12, 'قريب من الجيد'], [10, 'مقبول'], [0, 'دون معدل النجاح']];

// اللائحة المنظمة للشؤون الدراسية، الملحق 1 والمادة 28: [الرمز، النسبة، التقدير، من 5، من 4]
export const SA_SCALE = [['أ+', '95–100', 'ممتاز مرتفع', 5, 4], ['أ', '90–أقل من 95', 'ممتاز', 4.75, 3.75], ['ب+', '85–أقل من 90', 'جيد جدًا مرتفع', 4.5, 3.5], ['ب', '80–أقل من 85', 'جيد جدًا', 4, 3], ['ج+', '75–أقل من 80', 'جيد مرتفع', 3.5, 2.5], ['ج', '70–أقل من 75', 'جيد', 3, 2], ['د+', '65–أقل من 70', 'مقبول مرتفع', 2.5, 1.5], ['د', '60–أقل من 65', 'مقبول', 2, 1], ['هـ', 'أقل من 60', 'راسب', 1, 0]];
/** يُبقي B+ و A- بالترتيب الصحيح داخل النص العربي */
export const ltr = t => String(t).replace(/[A-F][+-]/g, '\u200E$&\u200E');
const LATIN = ['A+', 'A', 'B+', 'B', 'C+', 'C', 'D+', 'D', 'F'];
const SA5 = { max: 5, country: 'saudi', grades: SA_SCALE.map((x, i) => [x[0], x[3], `${x[0]} ${LATIN[i]}`]), bands: [[4.5, 'ممتاز'], [3.75, 'جيد جدًا'], [2.75, 'جيد'], [2, 'مقبول'], [0, 'دون الحد المطلوب']] };
const SA4 = { max: 4, country: 'saudi', grades: SA_SCALE.map((x, i) => [x[0], x[4], `${x[0]} ${LATIN[i]}`]), bands: [[3.5, 'ممتاز'], [2.75, 'جيد جدًا'], [1.75, 'جيد'], [1, 'مقبول'], [0, 'دون الحد المطلوب']] };

export const UNIS = {
  ksa5: { name: 'المعدل من 5 (أغلب الجامعات السعودية)', ...SA5 },
  ksa4: { name: 'المعدل من 4 (الملك فهد للبترول وغيرها)', ...SA4 },
  ksu: { name: 'جامعة الملك سعود', ...SA5 },
  kfupm: { name: 'جامعة الملك فهد للبترول والمعادن', ...SA4 },
  najah: {
    name: 'جامعة النجاح الوطنية', max: 4, country: 'palestine', repeat: 'best',
    grades: [['A', 4], ['A-', 3.75], ['B+', 3.5], ['B', 3], ['B-', 2.75], ['C+', 2.5], ['C', 2], ['C-', 1.75], ['D+', 1.5], ['D', 1], ['D-', 0.75], ['E', 0]],
    bands: [[3.65, 'ممتاز'], [3, 'جيد جدًا'], [2.35, 'جيد'], [1.7, 'مقبول'], [0, 'ضعيف']],
  },
  ppu: { name: 'جامعة بوليتكنك فلسطين', max: 100, country: 'palestine', repeat: 'new', bands: [[90, 'امتياز عالٍ'], [85, 'ممتاز'], [78, 'جيد جدًا'], [71, 'جيد'], [68, 'متوسط'], [65, 'مقبول'], [0, 'دون الحد المطلوب']] },
  ps100: { name: 'جامعة أخرى – العلامات من 100', max: 100, country: 'palestine' },
  ps4: { name: 'جامعة أخرى – النقاط من 4', max: 4, country: 'palestine' },
  ku: {
    name: 'جامعة الكويت', max: 4, country: 'kuwait', repeat: 'new',
    grades: [['A', 4], ['A-', 3.67], ['B+', 3.33], ['B', 3], ['B-', 2.67], ['C+', 2.33], ['C', 2], ['C-', 1.67], ['D+', 1.33], ['D', 1], ['F', 0]],
    bands: [[3.67, 'امتياز'], [3, 'جيد جدًا'], [2.33, 'جيد'], [2, 'مقبول'], [0, 'دون الحد المطلوب']],
  },
  kw4: { name: 'جامعة أخرى – النقاط من 4', max: 4, country: 'kuwait' },
  jouf: { name: 'جامعة الجوف (من 5)', ...SA5, repeat: 'best' },
  ju: {
    name: 'الجامعة الأردنية', max: 4, repeat: 'new',
    grades: [['أ', 4], ['أ-', 3.75], ['ب+', 3.5], ['ب', 3], ['ب-', 2.75], ['ج+', 2.5], ['ج', 2], ['ج-', 1.75], ['د+', 1.5], ['د', 1], ['د-', 0.75], ['هـ', 0]],
    bands: [[3.65, 'ممتاز'], [3, 'جيد جدًا'], [2.5, 'جيد'], [2, 'مقبول'], [0, 'ضعيف']],
  },
  petra: {
    name: 'جامعة البترا', max: 4,
    grades: [['A', 4], ['A-', 3.67], ['B+', 3.33], ['B', 3], ['B-', 2.67], ['C+', 2.33], ['C', 2], ['C-', 1.67], ['D+', 1.33], ['D', 1], ['D-', 0.67], ['F', 0]],
    bands: [[3.89, 'ممتاز مع مرتبة الشرف'], [3.67, 'ممتاز'], [3, 'جيد جدًا'], [2.33, 'جيد'], [2, 'مقبول'], [0, 'ضعيف']],
  },
  yarmouk: { name: 'جامعة اليرموك', max: 100, bands: [[84, 'ممتاز'], [76, 'جيد جدًا'], [68, 'جيد'], [60, 'مقبول'], [0, 'دون الحد المطلوب']] },
  other100: { name: 'جامعة أخرى – العلامات من 100', max: 100 },
  other4: { name: 'جامعة أخرى – النقاط من 4', max: 4 },
};

// النسبة الموزونة للقبول: أوزان [الثانوية، القدرات، التحصيلي، STEP] ومجموعها 100
export const ADMIT = {
  ksu: { name: 'جامعة الملك سعود', year: '1448هـ', w: [30, 30, 40, 0] },
  kau: { name: 'جامعة الملك عبدالعزيز (مع STEP)', year: '1448هـ', w: [30, 30, 30, 10] },
  tabuk: { name: 'جامعة تبوك', year: '1448هـ', w: [30, 30, 40, 0] },
  iau: { name: 'جامعة الإمام عبدالرحمن بن فيصل', year: '1447هـ', w: [30, 30, 40, 0] },
  kfupm: { name: 'الملك فهد للبترول (المقاعد الشاغرة)', year: '1448هـ', w: [10, 50, 40, 0] },
  other: { name: 'جامعة أخرى، أُدخل الأوزان بنفسي', w: null },
};
export const ADMIT_PARTS = [['hs', 'نسبة الثانوية'], ['qudrat', 'القدرات العامة'], ['tahsili', 'التحصيلي'], ['step', 'STEP']];

const TJ_FIRST = [
  { id: 'arabic', name: 'اللغة العربية', max: 100 }, { id: 'english', name: 'اللغة الإنجليزية', max: 100 },
  { id: 'islamic', name: 'التربية الإسلامية', max: 60 }, { id: 'history', name: 'تاريخ الأردن', max: 40 },
];
export const TAWJIHI = {
  first: TJ_FIRST, secondMax: 175,
  fields: {
    health: { name: 'الحقل الصحي', subjects: ['العلوم الحياتية', 'الكيمياء', 'الإنجليزية المتقدم', 'المبحث الاختياري'] },
    stem: { name: 'العلوم والتكنولوجيا والهندسة', subjects: ['الرياضيات', 'الفيزياء', 'الإنجليزية المتقدم', 'المبحث الاختياري'] },
    human: { name: 'اللغات والعلوم الإنسانية والاجتماعية', subjects: ['التربية الإسلامية / تخصص', 'اللغة العربية / تخصص', 'الإنجليزية المتقدم', 'المبحث الاختياري'] },
    business: { name: 'حقل الأعمال', subjects: ['الإنجليزية المتقدم', 'رياضيات الأعمال', 'الثقافة المالية', 'المبحث الاختياري'] },
    old: { name: 'جيل 2008 (أي حقل)', subjects: ['المبحث الأول', 'المبحث الثاني', 'المبحث الثالث', 'المبحث الرابع'] },
  },
};
