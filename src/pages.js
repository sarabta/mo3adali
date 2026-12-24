import { VERIFIED, BAC, BEM, UNIS, SA_SCALE, TAWJIHI } from './data.js';
export const COUNTRIES = [['jordan', 'الأردن'], ['algeria', 'الجزائر'], ['saudi', 'السعودية']];
export const SOON = ['فلسطين', 'الكويت'];
const li = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
const link = (u, t) => `<a href="${u}" rel="noopener">${t}</a>`;

const table = (head, rows) => `<div class="scroll" tabindex="0" role="region" aria-label="جدول"><table><thead><tr>${head.map(x => `<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((x, i) => i ? `<td>${x}</td>` : `<th scope="row">${x}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
// جداول تُبنى من data.js نفسه، فلا تختلف عن الحاسبة
const bacIds = [...new Map(Object.values(BAC).flatMap(s => s.subjects.map(x => [x.id, x.name])))].sort((a, b) => ['sport', 'amazigh'].indexOf(a[0]) - ['sport', 'amazigh'].indexOf(b[0]));
const bacTable = table(['المادة', ...Object.values(BAC).map(s => s.name)], bacIds.map(([id, name]) => [name, ...Object.values(BAC).map(s => s.subjects.find(x => x.id === id)?.weight ?? '–')]));
const bemTable = table(['المادة', 'المعامل'], BEM.subjects.map(x => [x.name, x.bonus ? 'ما فوق 10' : x.weight + (x.id === 'amazigh' ? ' (اختياري)' : '')]));
const saTable = table(['الرمز', 'الدرجة', 'التقدير', 'من&nbsp;5', 'من&nbsp;4'], SA_SCALE.map(r => [r[0], r[1], r[2], r[3].toFixed(2), r[4].toFixed(2)]));
const joTable = table(['الجامعة الأردنية', 'النقاط', 'جامعة البترا', 'النقاط'], UNIS.ju.grades.map((g, i) => [g[0], g[1].toFixed(2), UNIS.petra.grades[i][0], UNIS.petra.grades[i][1].toFixed(2)]));
const tjTable = table(['مبحث الحادي عشر', 'العلامة العظمى'], [...TAWJIHI.first.map(x => [x.name, x.max]), ['كل مبحث من مباحث الثاني عشر الأربعة', TAWJIHI.secondMax]]);

export const PAGES = [
  { path: 'jordan/gpa', id: 'jordan-gpa', tool: 'gpa', country: 'jordan', name: 'المعدل التراكمي',
    short: 'الجامعة الأردنية، اليرموك، البترا وغيرها',
    h1: 'حساب المعدل التراكمي في الجامعات الأردنية', title: 'حساب المعدل التراكمي للجامعات الأردنية | معدلي',
    desc: 'احسب معدلك الفصلي والتراكمي في الجامعة الأردنية واليرموك والبترا وأي جامعة من 4 أو من 100، واعرف كم تحتاج لتصل إلى هدفك.',
    lead: 'أدخل علاماتك وساعاتك، وشاهد معدلك الفصلي والتراكمي فورًا.',
    about: [
      ['كيف يُحسب المعدل التراكمي؟', `<p>اضرب علامة كل مادة في عدد ساعاتها، اجمع النواتج، ثم اقسم على مجموع الساعات.</p><p>مثال: مادة 3 ساعات بعلامة 4، ومادة 3 ساعات بعلامة 3، المعدل (12 + 9) ÷ 6 = 3.50.</p>`],
      ['نقاط العلامات', joTable],
      ['المادة المعادة', '<p>في الجامعة الأردنية تُحسب العلامة الجديدة فقط، ولا تتكرر ساعات المادة. اختر «عندي مادة معادة» وأدخل العلامة القديمة. في الجامعات الأخرى راجع دائرة التسجيل.</p>'],
      ['المصادر', li([link('https://registration.ju.edu.jo/Documents/daleel.pdf', 'تعليمات منح درجة البكالوريوس، الجامعة الأردنية') + ' (نسخة محدّثة عام 2015)', link('https://www.uop.edu.jo/Ar/AdmissionsAndRegistration/Pages/GradingAssessmentSystem.aspx', 'نظام العلامات، جامعة البترا') + '، لطلبة 2005/2006 وما بعد', link('https://admreg.yu.edu.jo/index.php/gard', 'نظام العلامات، جامعة اليرموك')])],
    ] },
  { path: 'jordan/tawjihi', id: 'jordan-tawjihi', tool: 'tawjihi', country: 'jordan', name: 'معدل التوجيهي',
    short: 'نظام 30% و70%، جيل 2008 و2009',
    h1: 'حساب معدل التوجيهي في الأردن', title: 'حساب معدل التوجيهي الأردني 2027 جيل 2009 و2008 | معدلي',
    desc: 'احسب معدل التوجيهي الأردني بنظام 30% للحادي عشر و70% للثاني عشر لجيل 2008 و2009، واعرف العلامة المطلوبة في كل مبحث.',
    lead: 'بنظام 30% للحادي عشر و70% للثاني عشر، لجيل 2008 و2009.',
    about: [
      ['كيف يُحسب المعدل؟', '<p>المعدل من 1000 علامة: الحادي عشر 300 والثاني عشر 700. اجمع علاماتك واقسم على 10.</p><p>مثال: 265 في الحادي عشر و610 في الثاني عشر، المعدل 875 ÷ 10 = 87.5.</p>'],
      ['توزيع العلامات', tjTable],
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
      ['معاملات البكالوريا لكل الشعب', bacTable, 'wide'],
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
      ['معاملات شهادة التعليم المتوسط', bemTable],
      ['التشكيلية والموسيقية', '<p>لا معامل لهما. تُضاف النقاط التي فوق 10 فقط إلى المجموع: علامة 19 تضيف 9 نقاط.</p>'],
      ['المصادر', li([link('https://eddirasa.com/%D9%83%D9%8A%D9%81%D9%8A%D8%A9-%D8%AD%D8%B3%D8%A7%D8%A8-%D9%85%D8%B9%D8%AF%D9%84-%D8%B4%D9%87%D8%A7%D8%AF%D8%A9-%D8%A7%D9%84%D8%AA%D8%B9%D9%84%D9%8A%D9%85-%D8%A7%D9%84%D9%85%D8%AA%D9%88%D8%B3%D8%B7/', 'طريقة الحساب وفق القرار 25 لسنة 2002، موقع الدراسة')])],
    ] },
  { path: 'saudi/gpa', id: 'saudi-gpa', tool: 'gpa', country: 'saudi', name: 'المعدل التراكمي',
    short: 'الجامعات السعودية، من 5 أو من 4',
    h1: 'حساب المعدل التراكمي في الجامعات السعودية', title: 'حساب المعدل التراكمي من 5 ومن 4 للجامعات السعودية | معدلي',
    desc: 'احسب معدلك الفصلي والتراكمي من 5 أو من 4 حسب سلم التقديرات في الجامعات السعودية، واعرف المعدل المطلوب في ساعاتك القادمة لرفع معدلك.',
    lead: 'أدخل تقديراتك وساعاتك، وشاهد معدلك الفصلي والتراكمي فورًا.',
    about: [
      ['كيف يُحسب المعدل التراكمي؟', '<p>اضرب وزن تقدير كل مقرر في عدد ساعاته، اجمع النقاط، ثم اقسم على مجموع الساعات.</p><p>مثال من لائحة جامعة الملك سعود: 48.25 نقطة في 12 ساعة تعطي معدل 4.02 من 5.</p>'],
      ['من 5 أم من 4؟', '<p>اختر النظام الظاهر في سجلك الأكاديمي. جامعة الملك فهد للبترول والمعادن تستخدم المعدل من 4.</p><p>انتبه: الرسوب يساوي نقطة واحدة في نظام 5، وصفرًا في نظام 4.</p>'],
      ['سلم التقديرات والنقاط', saTable, 'wide'],
      ['التقدير العام', '<p>من 5: ممتاز من 4.50، جيد جدًا من 3.75، جيد من 2.75، مقبول من 2.00.</p><p>من 4: ممتاز من 3.50، جيد جدًا من 2.75، جيد من 1.75، مقبول من 1.00.</p>'],
      ['المقرر المعاد', '<p>تختلف القاعدة بين الجامعات. في جامعة الملك سعود وجامعة الملك فهد يدخل التقديران في المعدل، فأدخل المقرر كأي مقرر جديد. في جامعة الجوف يُحتسب الأعلى فقط، فاخترها من القائمة.</p>'],
      ['المصادر', li([link('https://dar.ksu.edu.sa/sites/dar.ksu.edu.sa/files/2024-09/regulation446.pdf', 'لائحة جامعة الملك سعود'), link('https://bulletin.kfupm.edu.sa/academic-regulations/undergraduate-regulations/', 'لائحة جامعة الملك فهد للبترول والمعادن'), link('https://www.qu.edu.sa/wp-content/uploads/2025/10/Academic-System-and-Exams-Bylaws-Arabic-2.pdf', 'لائحة جامعة القصيم'), link('https://ju.edu.sa/ar/study-and-examinations-regulations-undergraduate', 'لائحة جامعة الجوف')])],
    ] },
];

/** صفحات الدول: روابط داخلية وصفحة هبوط لكل بلد */
export const HUBS = [
  { path: 'jordan', country: 'jordan', name: 'حاسبات الأردن', h1: 'حساب المعدل في الأردن', title: 'حساب المعدل في الأردن: التراكمي والتوجيهي | معدلي',
    desc: 'حاسبات المعدل للطلبة في الأردن: المعدل التراكمي للجامعات الأردنية ومعدل التوجيهي بنظام 30% و70%، مع العلامة المطلوبة لهدفك.',
    lead: 'للجامعة أو للتوجيهي، اختر الحاسبة وابدأ.',
    about: [
      ['في الجامعة', '<p>تستخدم الجامعة الأردنية وجامعة البترا نظام 4 نقاط، وتستخدم جامعة اليرموك نظام المئة. لذلك تختلف طريقة إدخال العلامات من جامعة إلى أخرى.</p>'],
      ['في التوجيهي', '<p>لجيل 2008 و2009 يتوزع المعدل على سنتين: 30% للحادي عشر و70% للثاني عشر.</p>'],
    ] },
  { path: 'algeria', country: 'algeria', name: 'حاسبات الجزائر', h1: 'حساب المعدل في الجزائر', title: 'حساب المعدل في الجزائر: البكالوريا والبيام 2027 | معدلي',
    desc: 'حاسبات المعدل للتلاميذ في الجزائر: معدل البكالوريا لجميع الشعب ومعدل شهادة التعليم المتوسط BEM بالمعاملات، مع العلامة المطلوبة لهدفك.',
    lead: 'للبكالوريا أو البيام، اختر الحاسبة وابدأ.',
    about: [
      ['البكالوريا', '<p>لكل شعبة معاملاتها، والنجاح من 10 على 20. معاملات دورة 2027 لم تتغير بعد إلغاء التعديل في 9 سبتمبر 2026.</p>'],
      ['شهادة التعليم المتوسط', '<p>يُقسم المجموع على 25، وتضيف التربية التشكيلية أو الموسيقية النقاط التي فوق 10 فقط.</p>'],
    ] },
  { path: 'saudi', country: 'saudi', name: 'حاسبات السعودية', h1: 'حساب المعدل في السعودية', title: 'حساب المعدل في السعودية: التراكمي من 5 ومن 4 | معدلي',
    desc: 'حاسبة المعدل التراكمي والفصلي لطلبة الجامعات السعودية بنظام 5 ونظام 4، مع المعدل المطلوب لهدفك.',
    lead: 'لطلبة الجامعات، بنظام 5 أو نظام 4.',
    about: [
      ['نظام 5 ونظام 4', '<p>سلم التقديرات واحد من أ+ إلى هـ، ويختلف وزن كل تقدير: أ+ تساوي 5 في الأول و4 في الثاني.</p>'],
      ['الثانوية العامة', '<p>نعمل على حاسبة للثانوية والنسبة الموزونة بعد التأكد من أوزان كل جامعة.</p>'],
    ] },
];
export const privacy = ga => ({ path: 'privacy', name: 'الخصوصية', h1: 'الخصوصية', title: 'الخصوصية | معدلي',
  desc: 'علاماتك تبقى في متصفحك ولا تُرسل إلينا. تعرّف على البيانات التي يستخدمها موقع معدلي.', lead: 'علاماتك تبقى على جهازك.',
  about: [
    ['علاماتك', '<p>تُحفظ العلامات والمواد في متصفحك فقط لتكمل لاحقًا. لا نستلمها ولا نراها. لحذفها اضغط «مسح العلامات» أو امسح بيانات الموقع من المتصفح.</p>'],
    ...(ga ? [['إحصاءات الزيارات', `<p>نستخدم Google Analytics لمعرفة عدد الزيارات والصفحات والحاسبات المستخدمة. تضع الخدمة ملفات تعريف ارتباط، وتستلم معلومات مثل نوع الجهاز والبلد. لا نرسل إليها علاماتك ولا أسماء موادك، وأوقفنا الإعلانات المخصصة. يمكنك إيقافها ${link('https://tools.google.com/dlpage/gaoptout', 'بإضافة المتصفح من Google')}.</p>`]] : []),
    ['خدمات أخرى', '<p>يعمل الموقع على GitHub Pages، ويحمّل الخطوط من Google Fonts. تستلم الخدمتان عنوان IP كأي موقع تزوره.</p>'],
  ] });

const CIRCLE = '<svg viewBox="0 0 190 150" aria-hidden="true"><path d="M150 26C112 4 48 8 22 48c-24 38 6 82 66 88 58 6 92-26 88-66C173 34 128 12 84 18"/></svg>';
const PAPER = `<svg class="paper" viewBox="0 0 360 330" role="img" aria-label="ورقة امتحان عليها علامة 18.50 بدائرة حمراء"><g transform="rotate(-5 180 165)"><path d="M62 34h252v282H62z" fill="#101a6b" opacity=".45"/><path d="M48 18h252v282H48z" fill="#fff"/><path d="M270 18v282" stroke="#ff9aa8" stroke-width="2"/><path d="M48 132h252M48 160h252M48 188h252M48 216h252M48 244h252M48 272h252" stroke="#c4cefb" stroke-width="2"/><path d="M256 152h-96M256 180h-150M256 208h-120M256 236h-164M256 264h-74" stroke="#2438b8" stroke-width="5" stroke-linecap="round" stroke-dasharray="34 9 52 8 20 10"/><g fill="none" stroke="#d3142f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M196 40C160 26 92 30 72 62c-16 30 20 52 74 52 52 0 84-20 78-46-6-24-52-34-92-28"/><path d="M62 154l8 9 16-20M62 210l8 9 16-20M62 238l8 9 16-20"/></g><text x="148" y="90" text-anchor="middle" direction="ltr" font-family="Alexandria,sans-serif" font-weight="700" font-size="42" fill="#d3142f">18.50</text></g></svg>`;

export const header = (href, crumb) => `<nav class="wrap" aria-label="الرئيسية"><a class="brand" href="${href('')}">معدلي</a>${crumb ? `<a href="${href('')}">تغيير الدولة</a>` : ''}</nav>`;
export const footer = href => `<footer><div class="wrap"><div class="links">${PAGES.map(p => `<a href="${href(p.path)}">${p.name}، ${COUNTRIES.find(c => c[0] === p.country)[1]}</a>`).join('')}${HUBS.map(x => href(x.path).startsWith('#') ? '' : `<a href="${href(x.path)}">${x.name}</a>`).join('')}${href('privacy').startsWith('#') ? '' : `<a href="${href('privacy')}">الخصوصية</a>`}</div>
<p>النتائج للاسترشاد فقط، والمعدل الرسمي يصدر عن مؤسستك. موقع مستقل لا يتبع أي وزارة أو جامعة. علاماتك تُحفظ في متصفحك فقط. آخر مراجعة للقواعد: ${VERIFIED}.</p></div></footer>`;

const cards = (list, href, attrs = '') => `<ul class="tools"${attrs}>${list.map(p => `<li><a href="${href(p.path)}" data-page="${p.id}"><span><strong>${p.name}</strong>${p.short}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></a></li>`).join('')}</ul>`;
const sections = p => `<div class="wrap about">${p.about.map(([h, b, c]) => `<section${c ? ` class="${c}"` : ''}><h2>${h}</h2>${b}</section>`).join('')}</div>`;
export const textPage = (p, href) => `<header class="band">${header(href, true)}<div class="wrap intro hub"><h1>${p.h1}</h1><p>${p.lead}</p>${p.country ? cards(PAGES.filter(x => x.country === p.country), href) : ''}</div></header>
<main>${sections(p)}</main>`;

export const home = href => `<header class="band">${header(href)}<div class="wrap cols" data-home><div><h1>احسب معدلك بقواعد بلدك</h1><p class="lead">اختر دولتك، ثم الحاسبة. مجاني وبلا تسجيل.</p>
<div class="pick" role="group" aria-label="اختر دولتك">${COUNTRIES.map(([c, n], i) => `<button type="button" id="pick-${c}" data-pick="${c}" aria-pressed="${!i}">${n}</button>`).join('')}</div>
${COUNTRIES.map(([c, n]) => cards(PAGES.filter(p => p.country === c), href, ` data-list="${c}" aria-label="حاسبات ${n}"`)).join('')}
<a class="resume" data-resume hidden href="#">أكمل من حيث توقفت: <b></b></a>
<p class="soon">قريبًا: ${SOON.join('، ')}.</p></div>${PAPER}</div></header>
<main class="wrap about"><section><h2>كم أحتاج؟</h2><p>كل حاسبة تخبرك بالعلامة المطلوبة في المواد المتبقية لتصل إلى هدفك.</p></section><section><h2>قواعد كل بلد</h2><p>المعاملات والتقديرات تختلف بين الدول والجامعات، ومصادرها مذكورة أسفل كل حاسبة.</p></section><section><h2>علاماتك لك</h2><p>تُحفظ في متصفحك لتكمل لاحقًا، ولا تُرسل إلى أي جهة.</p></section></main>`;

export const toolPage = (p, href) => `<header class="band">${header(href, true)}<div class="wrap intro"><h1>${p.h1}</h1><p>${p.lead}</p></div></header>
<main><div class="wrap tool" data-tool="${p.tool}" data-country="${p.country}" data-page="${p.id}" data-name="${p.name}"><form aria-label="${p.name}"><p>يحتاج هذا الحساب إلى تفعيل JavaScript.</p></form>
<div class="acts"><button type="button" data-copy>نسخ النتيجة</button><button type="button" data-clear>مسح العلامات</button></div>
<aside class="result" aria-label="النتيجة"><div class="mark">${CIRCLE}<span class="score" aria-live="polite">–</span></div><h2>أدخل علاماتك</h2><p></p></aside></div>
<div class="wrap about">${p.about.map(([h, b, c]) => `<section${c ? ` class="${c}"` : ''}><h2>${h}</h2>${b}</section>`).join('')}<section><h2>حاسبات أخرى</h2><ul>${PAGES.filter(x => x !== p).sort((x, y) => (y.country === p.country) - (x.country === p.country)).map(x => `<li><a href="${href(x.path)}">${x.h1}</a></li>`).join('')}</ul></section></div></main>`;
