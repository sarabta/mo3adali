import { VERIFIED } from './data.js';
export const COUNTRIES = [['jordan', 'الأردن'], ['algeria', 'الجزائر']];
export const SOON = ['فلسطين', 'السعودية', 'الكويت'];
const li = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
const link = (u, t) => `<a href="${u}" rel="noopener">${t}</a>`;

export const PAGES = [
  { path: 'jordan/gpa', id: 'jordan-gpa', tool: 'gpa', country: 'jordan', name: 'المعدل التراكمي',
    short: 'الجامعة الأردنية، اليرموك، البترا وغيرها',
    h1: 'حساب المعدل التراكمي في الجامعات الأردنية', title: 'حساب المعدل التراكمي للجامعات الأردنية | معدلي',
    desc: 'احسب معدلك الفصلي والتراكمي في الجامعة الأردنية واليرموك والبترا وأي جامعة من 4 أو من 100، واعرف كم تحتاج لتصل إلى هدفك.',
    lead: 'أدخل علاماتك وساعاتك، وشاهد معدلك الفصلي والتراكمي فورًا.',
    about: [
      ['كيف يُحسب المعدل التراكمي؟', `<p>اضرب علامة كل مادة في عدد ساعاتها، اجمع النواتج، ثم اقسم على مجموع الساعات.</p><p>مثال: مادة 3 ساعات بعلامة 4، ومادة 3 ساعات بعلامة 3، المعدل (12 + 9) ÷ 6 = 3.50.</p>`],
      ['المادة المعادة', '<p>في الجامعة الأردنية تُحسب العلامة الجديدة فقط، ولا تتكرر ساعات المادة. اختر «مادة معادة» وأدخل العلامة القديمة. في الجامعات الأخرى راجع دائرة التسجيل.</p>'],
      ['المصادر', li([link('https://registration.ju.edu.jo/Documents/daleel.pdf', 'تعليمات منح درجة البكالوريوس، الجامعة الأردنية') + ' (نسخة محدّثة عام 2015)', link('https://www.uop.edu.jo/Ar/AdmissionsAndRegistration/Pages/GradingAssessmentSystem.aspx', 'نظام العلامات، جامعة البترا') + '، لطلبة 2005/2006 وما بعد', link('https://admreg.yu.edu.jo/index.php/gard', 'نظام العلامات، جامعة اليرموك')])],
    ] },
  { path: 'jordan/tawjihi', id: 'jordan-tawjihi', tool: 'tawjihi', country: 'jordan', name: 'معدل التوجيهي',
    short: 'نظام 30% و70%، جيل 2008 و2009',
    h1: 'حساب معدل التوجيهي في الأردن', title: 'حساب معدل التوجيهي الأردني 2027 جيل 2009 و2008 | معدلي',
    desc: 'احسب معدل التوجيهي الأردني بنظام 30% للحادي عشر و70% للثاني عشر لجيل 2008 و2009، واعرف العلامة المطلوبة في كل مبحث.',
    lead: 'بنظام 30% للحادي عشر و70% للثاني عشر، لجيل 2008 و2009.',
    about: [
      ['كيف يُحسب المعدل؟', '<p>المعدل من 1000 علامة: الحادي عشر 300 والثاني عشر 700. اجمع علاماتك واقسم على 10.</p><p>مثال: 265 في الحادي عشر و610 في الثاني عشر، المعدل 875 ÷ 10 = 87.5.</p>'],
      ['جيل 2010', '<p>دخلت الرياضيات في امتحانات الحادي عشر بدل الإنجليزية، ولم نجد علامتها العظمى منشورة بعد. سنضيف هذا الجيل عند صدورها.</p>'],
      ['المصادر', li(['تعليمات امتحان الثانوية العامة رقم 12 لسنة 2024، المادة 15، كما ينقلها ' + link('https://tawjihiai.com/help/system/how-the-average-is-calculated', 'Tawjihi AI'), link('https://al-ain.com/article/jordan-tawjihi-2008-grade-calculation', 'أوزان المواد لجيل 2008، العين الإخبارية')])],
    ] },
  { path: 'algeria/bac', id: 'algeria-bac', tool: 'bac', country: 'algeria', name: 'معدل البكالوريا',
    short: 'كل الشعب الست بمعاملات 2027',
    h1: 'حساب معدل البكالوريا في الجزائر', title: 'حساب معدل البكالوريا 2027 الجزائر، جميع الشعب | معدلي',
    desc: 'احسب معدل البكالوريا الجزائرية لجميع الشعب بمعاملات دورة 2027، واعرف العلامة التي تحتاجها في المواد المتبقية لتصل إلى 10 أو أكثر.',
    lead: 'اختر شعبتك، أدخل علاماتك، واعرف كم تحتاج في المواد المتبقية.',
    about: [
      ['كيف يُحسب المعدل؟', '<p>اضرب علامة كل مادة في معاملها، اجمع النواتج، ثم اقسم على مجموع المعاملات. النجاح من 10.</p>'],
      ['هل تغيرت معاملات بكالوريا 2027؟', '<p>لا. أُعلنت معاملات جديدة في 28 جويلية 2026، ثم ألغاها القرار رقم 36 المؤرخ في 9 سبتمبر 2026، وبقي العمل بالقرار 186 لسنة 2006.</p>'],
      ['المصادر', li([link('https://eddirasa.com/ministerial-decision-36-regulating-secondary-education/', 'خبر إلغاء تعديل المعاملات، موقع الدراسة'), link('https://eddirasa.com/average-bac-calcul/', 'معاملات الشعب، موقع الدراسة')])],
    ] },
  { path: 'algeria/bem', id: 'algeria-bem', tool: 'bem', country: 'algeria', name: 'معدل شهادة التعليم المتوسط',
    short: 'البيام BEM، مع معدل الانتقال',
    h1: 'حساب معدل شهادة التعليم المتوسط', title: 'حساب معدل شهادة التعليم المتوسط BEM 2027 | معدلي',
    desc: 'احسب معدل البيام BEM بالمعاملات من 25، مع نقاط التربية التشكيلية والموسيقية الإضافية ومعدل الانتقال إلى الأولى ثانوي.',
    lead: 'البيام بالمعاملات، مع النقاط الإضافية ومعدل الانتقال.',
    about: [
      ['كيف يُحسب المعدل؟', '<p>اضرب علامة كل مادة في معاملها، ثم اقسم المجموع على 25. تصبح القسمة على 27 مع الأمازيغية، وتنقص 1 عند الإعفاء من التربية البدنية.</p>'],
      ['التشكيلية والموسيقية', '<p>لا معامل لهما. تُضاف النقاط التي فوق 10 فقط إلى المجموع: علامة 19 تضيف 9 نقاط.</p>'],
      ['المصادر', li([link('https://eddirasa.com/%D9%83%D9%8A%D9%81%D9%8A%D8%A9-%D8%AD%D8%B3%D8%A7%D8%A8-%D9%85%D8%B9%D8%AF%D9%84-%D8%B4%D9%87%D8%A7%D8%AF%D8%A9-%D8%A7%D9%84%D8%AA%D8%B9%D9%84%D9%8A%D9%85-%D8%A7%D9%84%D9%85%D8%AA%D9%88%D8%B3%D8%B7/', 'طريقة الحساب وفق القرار 25 لسنة 2002، موقع الدراسة')])],
    ] },
];

const CIRCLE = '<svg viewBox="0 0 190 150" aria-hidden="true"><path d="M150 26C112 4 48 8 22 48c-24 38 6 82 66 88 58 6 92-26 88-66C173 34 128 12 84 18"/></svg>';
const PAPER = `<svg class="paper" viewBox="0 0 360 330" role="img" aria-label="ورقة امتحان عليها علامة 18.50 بدائرة حمراء"><g transform="rotate(-5 180 165)"><path d="M62 34h252v282H62z" fill="#101a6b" opacity=".45"/><path d="M48 18h252v282H48z" fill="#fff"/><path d="M270 18v282" stroke="#ff9aa8" stroke-width="2"/><path d="M48 132h252M48 160h252M48 188h252M48 216h252M48 244h252M48 272h252" stroke="#c4cefb" stroke-width="2"/><path d="M256 152h-96M256 180h-150M256 208h-120M256 236h-164M256 264h-74" stroke="#2438b8" stroke-width="5" stroke-linecap="round" stroke-dasharray="34 9 52 8 20 10"/><g fill="none" stroke="#d3142f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M196 40C160 26 92 30 72 62c-16 30 20 52 74 52 52 0 84-20 78-46-6-24-52-34-92-28"/><path d="M62 154l8 9 16-20M62 210l8 9 16-20M62 238l8 9 16-20"/></g><text x="148" y="90" text-anchor="middle" direction="ltr" font-family="Alexandria,sans-serif" font-weight="700" font-size="42" fill="#d3142f">18.50</text></g></svg>`;

export const header = (href, crumb) => `<nav class="wrap" aria-label="الرئيسية"><a class="brand" href="${href('')}">معدلي</a>${crumb ? `<a href="${href('')}">تغيير الدولة</a>` : ''}</nav>`;
export const footer = href => `<footer><div class="wrap"><div class="links">${PAGES.map(p => `<a href="${href(p.path)}">${p.name}، ${COUNTRIES.find(c => c[0] === p.country)[1]}</a>`).join('')}</div>
<p>النتائج للاسترشاد فقط، والمعدل الرسمي يصدر عن مؤسستك. موقع مستقل لا يتبع أي وزارة أو جامعة. علاماتك تُحفظ في متصفحك فقط. آخر مراجعة للقواعد: ${VERIFIED}.</p></div></footer>`;

export const home = href => `<header class="band">${header(href)}<div class="wrap cols" data-home><div><h1>احسب معدلك بقواعد بلدك</h1><p class="lead">اختر دولتك، ثم الحاسبة. مجاني وبلا تسجيل.</p>
<div class="pick" role="group" aria-label="اختر دولتك">${COUNTRIES.map(([c, n], i) => `<button type="button" id="pick-${c}" data-pick="${c}" aria-pressed="${!i}">${n}</button>`).join('')}</div>
${COUNTRIES.map(([c, n]) => `<ul class="tools" data-list="${c}" aria-label="حاسبات ${n}">${PAGES.filter(p => p.country === c).map(p => `<li><a href="${href(p.path)}"><span><strong>${p.name}</strong>${p.short}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></a></li>`).join('')}</ul>`).join('')}
<p class="soon">قريبًا: ${SOON.join('، ')}.</p></div>${PAPER}</div></header>
<main class="wrap about"><section><h2>كم أحتاج؟</h2><p>كل حاسبة تخبرك بالعلامة المطلوبة في المواد المتبقية لتصل إلى هدفك.</p></section><section><h2>قواعد كل بلد</h2><p>المعاملات والتقديرات تختلف بين الدول والجامعات، ومصادرها مذكورة أسفل كل حاسبة.</p></section><section><h2>علاماتك لك</h2><p>تُحفظ في متصفحك لتكمل لاحقًا، ولا تُرسل إلى أي جهة.</p></section></main>`;

export const toolPage = (p, href) => `<header class="band">${header(href, true)}<div class="wrap intro"><h1>${p.h1}</h1><p>${p.lead}</p></div></header>
<main><div class="wrap tool" data-tool="${p.tool}" data-country="${p.country}" data-name="${p.name}"><form aria-label="${p.name}"><p>يحتاج هذا الحساب إلى تفعيل JavaScript.</p></form>
<div class="acts"><button type="button" data-copy>نسخ النتيجة</button><button type="button" data-clear>مسح العلامات</button></div>
<aside class="result" aria-label="النتيجة"><div class="mark">${CIRCLE}<span class="score" aria-live="polite">–</span></div><h2>أدخل علاماتك</h2><p></p></aside></div>
<div class="wrap about">${p.about.map(([h, b]) => `<section><h2>${h}</h2>${b}</section>`).join('')}</div></main>`;
