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

// من الأعلى إلى الأدنى: [الحد الأدنى، التقدير]
export const DZ_BANDS = [[18, 'ممتاز'], [16, 'جيد جدًا'], [14, 'جيد'], [12, 'قريب من الجيد'], [10, 'مقبول'], [0, 'دون معدل النجاح']];

// اللائحة المنظمة للشؤون الدراسية، الملحق 1 والمادة 28: [الرمز، النسبة، التقدير، من 5، من 4]
export const SA_SCALE = [['أ+', '95–100', 'ممتاز مرتفع', 5, 4], ['أ', '90–أقل من 95', 'ممتاز', 4.75, 3.75], ['ب+', '85–أقل من 90', 'جيد جدًا مرتفع', 4.5, 3.5], ['ب', '80–أقل من 85', 'جيد جدًا', 4, 3], ['ج+', '75–أقل من 80', 'جيد مرتفع', 3.5, 2.5], ['ج', '70–أقل من 75', 'جيد', 3, 2], ['د+', '65–أقل من 70', 'مقبول مرتفع', 2.5, 1.5], ['د', '60–أقل من 65', 'مقبول', 2, 1], ['هـ', 'أقل من 60', 'راسب', 1, 0]];
const LATIN = ['A+', 'A', 'B+', 'B', 'C+', 'C', 'D+', 'D', 'F'];
const SA5 = { max: 5, country: 'saudi', grades: SA_SCALE.map((x, i) => [x[0], x[3], `${x[0]} ${LATIN[i]}`]), bands: [[4.5, 'ممتاز'], [3.75, 'جيد جدًا'], [2.75, 'جيد'], [2, 'مقبول'], [0, 'دون الحد المطلوب']] };
const SA4 = { max: 4, country: 'saudi', grades: SA_SCALE.map((x, i) => [x[0], x[4], `${x[0]} ${LATIN[i]}`]), bands: [[3.5, 'ممتاز'], [2.75, 'جيد جدًا'], [1.75, 'جيد'], [1, 'مقبول'], [0, 'دون الحد المطلوب']] };

export const UNIS = {
  ksa5: { name: 'المعدل من 5 (أغلب الجامعات السعودية)', ...SA5 },
  ksa4: { name: 'المعدل من 4 (الملك فهد للبترول وغيرها)', ...SA4 },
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
