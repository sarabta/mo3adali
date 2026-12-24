import { VERIFIED, BAC, BEM, UNIS, SA_SCALE, TAWJIHI, ADMIT, TERM, ltr } from './data.js';
export const COUNTRIES = [['jordan', 'الأردن'], ['algeria', 'الجزائر'], ['saudi', 'السعودية'], ['palestine', 'فلسطين'], ['kuwait', 'الكويت']];
const li = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
const link = (u, t) => `<a href="${u}" rel="noopener">${t}</a>`;

const table = (head, rows) => `<div class="scroll" tabindex="0" role="region" aria-label="جدول"><table><thead><tr>${head.map(x => `<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((x, i) => i ? `<td>${ltr(x)}</td>` : `<th scope="row">${ltr(x)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
// جداول تُبنى من data.js نفسه، فلا تختلف عن الحاسبة
const bacIds = [...new Map(Object.values(BAC).flatMap(s => s.subjects.map(x => [x.id, x.name])))].sort((a, b) => ['sport', 'amazigh'].indexOf(a[0]) - ['sport', 'amazigh'].indexOf(b[0]));
const bacTable = table(['المادة', ...Object.values(BAC).map(s => s.name)], bacIds.map(([id, name]) => [name, ...Object.values(BAC).map(s => s.subjects.find(x => x.id === id)?.weight ?? '–')]));
const bemTable = table(['المادة', 'المعامل'], BEM.subjects.map(x => [x.name, x.bonus ? 'ما فوق 10' : x.weight + (x.id === 'amazigh' ? ' (اختياري)' : '')]));
const saTable = table(['الرمز', 'الدرجة', 'التقدير', 'من&nbsp;5', 'من&nbsp;4'], SA_SCALE.map(r => [r[0], r[1], r[2], r[3].toFixed(2), r[4].toFixed(2)]));
const joTable = table(['الجامعة الأردنية', 'النقاط', 'جامعة البترا', 'النقاط'], UNIS.ju.grades.map((g, i) => [g[0], g[1].toFixed(2), UNIS.petra.grades[i][0], UNIS.petra.grades[i][1].toFixed(2)]));
const tjTable = table(['مبحث الحادي عشر', 'العلامة العظمى'], [...TAWJIHI.first.map(x => [x.name, x.max]), ['كل مبحث من مباحث الثاني عشر الأربعة', TAWJIHI.secondMax]]);
const letters = u => table(['الرمز', 'النقاط'], UNIS[u].grades.map(g => [g[0], g[1].toFixed(2)]));
const admitTable = table(['الجامعة', 'الثانوية', 'القدرات', 'التحصيلي', 'STEP', 'العام'], Object.values(ADMIT).filter(a => a.w).map(a => [a.name, ...a.w.map(x => x ? x + '%' : '–'), a.year]));
const midTable = (l => table(['المادة', ...l.map(k => TERM[k].name)], TERM.m1.subjects.map((x, i) => [x.name, ...l.map(k => TERM[k].subjects[i].weight)])))(['m1', 'm2', 'm3', 'm4']);
const secIds = ks => [...new Map(ks.flatMap(k => TERM[k].subjects.map(x => [x.id, x.name])))];
const secTable = ks => table(['المادة', ...ks.map(k => TERM[k].name.replace(/^\d ثانوي، /, ''))], secIds(ks).map(([id, n]) => [n, ...ks.map(k => TERM[k].subjects.find(x => x.id === id)?.weight ?? '–')]));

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
      ['جيل 2010', '<p>دخلت الرياضيات في امتحانات الحادي عشر بدل الإنجليزية، وبقي توزيع 30% و70%. لكن علامة الرياضيات العظمى غير منشورة حتى كانون الأول 2026، لذلك لا نحسب معدل هذا الجيل بعد.</p>'],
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
      ['هل تغيرت معاملات بكالوريا 2027؟', '<p>لا. أُعلنت معاملات جديدة في 28 جويلية 2026، ثم ألغاها القرار رقم 36 المؤرخ في 9 سبتمبر 2026، وبقي العمل بالقرار 186 لسنة 2006.</p><p>انتبه: ما زالت بعض المواقع تعرض المعاملات الملغاة، مثل الفيزياء 4 والإنجليزية 3 في العلوم التجريبية.</p>'],
      ['لماذا يختلف مجموع المعاملات؟', '<p>المجموع في العلوم التجريبية 30. يصبح 32 لمن يمتحن في الأمازيغية، و29 للمعفى من التربية البدنية.</p>'],
      ['المصادر', li([link('https://www.bac-story.com/bac-2027-curriculum-changes', 'نص القرار 36 ومعاملات القرار 186 لكل شعبة، BAC STORY'), link('https://eddirasa.com/ministerial-decision-36-regulating-secondary-education/', 'خبر إلغاء تعديل المعاملات، موقع الدراسة'), link('https://eddirasa.com/average-bac-calcul/', 'معاملات الشعب، موقع الدراسة')])],
    ] },
  { path: 'algeria/term', id: 'algeria-term', tool: 'term', country: 'algeria', name: 'المعدل الفصلي',
    short: 'المتوسط والثانوي، كل السنوات والشعب',
    h1: 'حساب المعدل الفصلي في الجزائر', title: 'حساب المعدل الفصلي للمتوسط والثانوي 2027 الجزائر | معدلي',
    desc: 'احسب معدل الفصل من 1 متوسط إلى 3 ثانوي بالتقويم والفرض والاختبار والمعاملات، واعرف كم تحتاج في الاختبارات القادمة.',
    lead: 'اختر سنتك، أدخل علاماتك، واعرف كم تحتاج في الاختبارات.',
    about: [
      ['معدل المادة في المتوسط', '<p>((التقويم + الفرض) ÷ 2 + الاختبار × 2) ÷ 3</p><p>مثال: تقويم 14 وفرض 12 واختبار 10: (13 + 20) ÷ 3 = 11.</p>'],
      ['معدل المادة في الثانوي', '<p>(التقويم + الفرض + الاختبار × 2) ÷ 4</p><p>إذا كانت للمادة علامة أعمال تطبيقية أو تعبير شفهي، أضفها واقسم على 5.</p><p>تنشر بعض المواقع قسمة على 3 أو على 6 في الثانوي. إن اختلف كشفك عن نتيجتنا، فاعتمد كشفك.</p>'],
      ['المعدل الفصلي والسنوي', '<p>اضرب معدل كل مادة في معاملها، اجمع النواتج، ثم اقسم على مجموع المعاملات. المعدل السنوي هو مجموع الفصول الثلاثة ÷ 3.</p>'],
      ['المطالعة والمشاريع', '<p>لا معامل لهما. تُضاف النقاط التي فوق 10 فقط إلى المجموع. إذا كانت لديك علامتا فرض، أدخل متوسطهما.</p>'],
      ['معاملات المتوسط', midTable, 'wide'],
      ['معاملات السنة الأولى ثانوي', secTable(['s1st', 's1l'])],
      ['معاملات السنة الثانية ثانوي', secTable(['s2science', 's2math', 's2tech', 's2gestion', 's2letters', 's2languages']), 'wide'],
      ['معاملات السنة الثالثة ثانوي', '<p>هي معاملات البكالوريا نفسها، وتجدها في صفحة معدل البكالوريا.</p>'],
      ['المعامل عندي مختلف', '<p>عدّله في خانة «المعامل» بجانب المادة. تختلف المواقع في معامل الإنجليزية للمتوسط، فراجع كشفك.</p>'],
      ['المصادر', li([link('https://eddirasa.com/average/', 'صيغ المعدل والمعاملات لكل سنة، موقع الدراسة'), link('https://raji3dz.com/4am/calcul-moyenne/', 'صيغة المتوسط، راجع ديزاد')]) + '<p>مصادر غير رسمية. لم نتمكن من قراءة نص المنشور الوزاري رقم 522 لسنة 2026.</p>'],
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
  { path: 'saudi/weighted', id: 'saudi-weighted', tool: 'admit', country: 'saudi', name: 'النسبة الموزونة',
    short: 'الثانوية والقدرات والتحصيلي',
    h1: 'حساب النسبة الموزونة للقبول الجامعي', title: 'حساب النسبة الموزونة 1448: القدرات والتحصيلي والثانوية | معدلي',
    desc: 'احسب نسبتك الموزونة من الثانوية والقدرات والتحصيلي حسب أوزان جامعتك، واعرف الدرجة التي تحتاجها في الاختبار المتبقي.',
    lead: 'اختر جامعتك، أدخل درجاتك، واعرف كم تحتاج في التحصيلي.',
    about: [
      ['كيف تُحسب النسبة الموزونة؟', '<p>اضرب كل درجة في وزنها ثم اجمع النواتج.</p><p>مثال: ثانوية 95 وقدرات 85 وتحصيلي 80 بأوزان 30 و30 و40 تعطي 28.5 + 25.5 + 32 = 86.</p>'],
      ['جامعتي ليست في القائمة', '<p>اختر «جامعة أخرى» واكتب الأوزان من دليل القبول. قد تختلف الأوزان بين الكليات والمسارات في الجامعة نفسها.</p>'],
      ['أوزان الجامعات', admitTable, 'wide'],
      ['جامعة الملك عبدالعزيز', '<p>الأوزان هنا لمن لديه درجة STEP. لم يوضح دليل 1448 الأوزان لمن لا يملكها، فاسأل الجامعة.</p>'],
      ['جامعة الملك فهد', '<p>الأوزان هنا لمسار المقاعد الشاغرة فقط. المسار الأساسي يعتمد اختبارًا خاصًا بالجامعة.</p>'],
      ['المصادر', li([link('https://www.cosqool.com/tools/saudi-admission-calculator/', 'أوزان أدلة القبول الرسمية كما راجعها كوسكول في 23 سبتمبر 2026'), link('https://nsadmit.ksu.edu.sa/Dalil', 'بوابة القبول، جامعة الملك سعود')])],
    ] },
  { path: 'palestine/gpa', id: 'palestine-gpa', tool: 'gpa', country: 'palestine', name: 'المعدل التراكمي',
    short: 'النجاح وبوليتكنك فلسطين وأي جامعة',
    h1: 'حساب المعدل التراكمي في الجامعات الفلسطينية', title: 'حساب المعدل التراكمي للجامعات الفلسطينية: النجاح والبوليتكنك | معدلي',
    desc: 'احسب معدلك الفصلي والتراكمي في جامعة النجاح وبوليتكنك فلسطين وأي جامعة فلسطينية من 4 أو من 100، واعرف كم تحتاج لرفع معدلك.',
    lead: 'اختر جامعتك، أدخل علاماتك وساعاتك، وشاهد معدلك فورًا.',
    about: [
      ['كيف يُحسب المعدل التراكمي؟', '<p>اضرب علامة كل مساق في ساعاته، اجمع النواتج، ثم اقسم على مجموع الساعات.</p>'],
      ['المساق المعاد', '<p>في جامعة النجاح تُحتسب العلامة الأعلى. في بوليتكنك فلسطين تُحتسب العلامة الثانية حتى لو كانت أقل. اختر «عندي مادة معادة» وأدخل العلامة القديمة.</p>'],
      ['نقاط العلامات في جامعة النجاح', letters('najah')],
      ['تقديرات جامعة النجاح', '<p>ممتاز من 3.65، جيد جدًا من 3.00، جيد من 2.35، مقبول من 1.70. لكلية الطب حدود مختلفة: جيد من 2.50 ومقبول من 2.00.</p>'],
      ['جامعتي ليست في القائمة', '<p>اختر «جامعة أخرى» من 100 أو من 4. المعدل صحيح، لكن التقدير لا يظهر لأن حدوده تختلف بين الجامعات.</p>'],
      ['المصادر', li([link('https://www.najah.edu/ar/academic/admissions/marks/', 'تدريج العلامات، جامعة النجاح'), link('https://www.najah.edu/ar/faq/undergraduate/', 'إعادة المساقات، جامعة النجاح'), link('https://dar.ppu.edu/ar/university-laws/583', 'تعليمات البكالوريوس، بوليتكنك فلسطين')])],
    ] },
  { path: 'kuwait/gpa', id: 'kuwait-gpa', tool: 'gpa', country: 'kuwait', name: 'المعدل التراكمي',
    short: 'جامعة الكويت وأي جامعة من 4',
    h1: 'حساب المعدل التراكمي في جامعة الكويت', title: 'حساب معدل جامعة الكويت: المعدل التراكمي من 4 | معدلي',
    desc: 'احسب معدلك الفصلي والتراكمي في جامعة الكويت من 4 نقاط، مع المقررات المعادة، واعرف المعدل المطلوب لرفع معدلك.',
    lead: 'أدخل تقديراتك ووحداتك، وشاهد معدلك فورًا.',
    about: [
      ['كيف يُحسب المعدل؟', '<p>اضرب نقاط كل مقرر في عدد وحداته، اجمع النواتج، ثم اقسم على مجموع الوحدات.</p><p>مثال: A في 3 وحدات وB في 3 وحدات: (12 + 9) ÷ 6 = 3.50.</p>'],
      ['نقاط التقديرات', letters('ku')],
      ['التقدير العام', '<p>امتياز من 3.67، جيد جدًا من 3.00، جيد من 2.33، مقبول من 2.00.</p>'],
      ['المقرر المعاد', '<p>نحتسب التقدير الجديد كما في دليل كلية الطب. تختلف القاعدة في بعض الكليات والأقسام، فتأكد من كليتك.</p>'],
      ['المصادر', li([link('https://www.hsc.edu.kw/fom/resources/Undergraduate%20Handbook%202023-2024_FINAL.pdf', 'دليل طلبة كلية الطب 2023/2024، جامعة الكويت'), link('https://kuwaitscoop.com/%D8%B3%D9%84%D9%85-%D8%AF%D8%B1%D8%AC%D8%A7%D8%AA-%D8%AC%D8%A7%D9%85%D8%B9%D8%A9-%D8%A7%D9%84%D9%83%D9%88%D9%8A%D8%AA/', 'حدود التقدير العام، كويت سكوب')])],
    ] },
];

// صفحة لكل جامعة تأكدنا من قواعدها
const uni = (country, slug, key, name, max, short, extra) => ({ path: `${country}/${slug}`, id: `uni-${key}`, tool: 'gpa', uni: key, country, name, short,
  h1: `حساب معدل ${name}`, title: `حساب معدل ${name}: التراكمي والفصلي من ${max} | معدلي`,
  desc: `احسب معدلك التراكمي والفصلي في ${name} من ${max}، واعرف تقديرك والمعدل الذي تحتاجه في ساعاتك القادمة.`,
  lead: 'أدخل علاماتك وساعاتك، وشاهد معدلك وتقديرك فورًا.', about: extra });
const bandTable = u => { const b = UNIS[u].bands, max = UNIS[u].max, f = x => max === 100 ? String(x) : x.toFixed(2); return table(['التقدير', 'المعدل'], b.filter(x => x[0]).map(([m, n], i) => [n, i ? `${f(m)} إلى أقل من ${f(b[i - 1][0])}` : `${f(m)} فأكثر`])); };
const sa = i => table(['الدرجة', 'الرمز', 'النقاط'], SA_SCALE.map(r => [r[1], r[0], r[i].toFixed(2)]));
const how = (a, b, hrs) => `<p>اضرب نقاط كل مادة في ساعاتها، اجمع النواتج، ثم اقسم على مجموع الساعات.</p><p>مثال: مادتان من 3 ساعات بعلامتي ${a} و${b}، المعدل (${a * 3} + ${b * 3}) ÷ 6 = ${hrs}.</p>`;
PAGES.push(
  uni('jordan', 'university-of-jordan', 'ju', 'الجامعة الأردنية', 4, 'من 4، مع المادة المعادة', [
    ['كيف يُحسب المعدل؟', how(4, 3, '3.50')], ['نقاط العلامات', letters('ju')], ['التقدير حسب المعدل', bandTable('ju')],
    ['المادة المعادة', '<p>تحل العلامة الجديدة محل القديمة، ولا تتكرر ساعات المادة. اختر «عندي مادة معادة» وأدخل العلامتين.</p>'],
    ['المصادر', li([link('https://registration.ju.edu.jo/Documents/daleel.pdf', 'تعليمات منح درجة البكالوريوس، الجامعة الأردنية') + ' (نسخة محدّثة عام 2015، ولم نجد أحدث منها)'])]]),
  uni('jordan', 'yarmouk', 'yarmouk', 'جامعة اليرموك', 100, 'بنظام المئة', [
    ['كيف يُحسب المعدل؟', how(80, 70, '75')], ['التقدير حسب المعدل', bandTable('yarmouk')],
    ['معدل أقل من 60', '<p>يوضع الطالب تحت المراقبة إذا نقص معدله التراكمي عن 60 في نهاية أي فصل، باستثناء فصله الأول والفصل الصيفي.</p>'],
    ['المساق المعاد', '<p>تختلف القاعدة حسب سنة القبول: في بعض الحالات تُحسب العلامة الأعلى، وفي غيرها الأخيرة. اسأل دائرة القبول والتسجيل عن دفعتك.</p>'],
    ['المصادر', li([link('https://admreg.yu.edu.jo/index.php/gard', 'نظام العلامات، جامعة اليرموك'), link('https://www.yu.edu.jo/studentguide/53/', 'دليل الطالب، جامعة اليرموك')])]]),
  uni('jordan', 'petra', 'petra', 'جامعة البترا', 4, 'من 4', [
    ['كيف يُحسب المعدل؟', how(4, 3, '3.50')], ['نقاط العلامات', letters('petra')], ['التقدير حسب المعدل', bandTable('petra')],
    ['المصادر', li([link('https://www.uop.edu.jo/Ar/AdmissionsAndRegistration/Pages/GradingAssessmentSystem.aspx', 'نظام العلامات، جامعة البترا') + '، لطلبة 2005/2006 وما بعد'])]]),
  uni('saudi', 'ksu', 'ksu', 'جامعة الملك سعود', 5, 'من 5', [
    ['كيف يُحسب المعدل؟', '<p>اضرب وزن كل تقدير في ساعات المقرر، اجمع النقاط، ثم اقسم على مجموع الساعات.</p><p>مثال اللائحة: 48.25 نقطة في 12 ساعة تعطي 4.02 من 5.</p>'], ['سلم التقديرات', sa(3)], ['التقدير حسب المعدل', bandTable('ksu')],
    ['مرتبة الشرف', '<p>الأولى من 4.75 إلى 5.00، والثانية من 4.25 إلى أقل من 4.75 عند التخرج، مع شروط أخرى في اللائحة.</p>'],
    ['إعادة المقرر', '<p>يمكن إعادة مقرر تقديره أقل من ج خلال فصلين دراسيين، وبحد أقصى 3 مقررات. يدخل التقديران في المعدل، فأدخل المقرر المعاد كأي مقرر جديد.</p>'],
    ['المصادر', li([link('https://dar.ksu.edu.sa/sites/dar.ksu.edu.sa/files/2024-09/regulation446.pdf', 'لائحة الشؤون الدراسية، جامعة الملك سعود')])]]),
  uni('saudi', 'kfupm', 'kfupm', 'جامعة الملك فهد للبترول والمعادن', 4, 'من 4', [
    ['كيف يُحسب المعدل؟', how(4, 3, '3.50')], ['سلم التقديرات', sa(4)], ['التقدير حسب المعدل', bandTable('kfupm')],
    ['مرتبة الشرف', '<p>الأولى لمن يتخرج بمعدل من 3.75 إلى 4.00.</p>'],
    ['إعادة المقرر', '<p>تجب إعادة المقرر الإلزامي عند الرسوب، ويمكن إعادة مقرر تقديره D أو D+. تدخل كل التقديرات في المعدل، فأدخل المقرر المعاد كأي مقرر جديد.</p>'],
    ['المصادر', li([link('https://bulletin.kfupm.edu.sa/academic-regulations/undergraduate-regulations/', 'لائحة البكالوريوس، جامعة الملك فهد')])]]),
  uni('saudi', 'jouf', 'jouf', 'جامعة الجوف', 5, 'من 5، والأعلى في المقرر المعاد', [
    ['كيف يُحسب المعدل؟', how(5, 4, '4.50')], ['سلم التقديرات', sa(3)], ['التقدير حسب المعدل', bandTable('jouf')],
    ['كم ساعة يمكنني تسجيلها؟', '<p>بمعدل أقل من 2: حتى 14 وحدة. من 2 إلى أقل من 3.75: حتى 17. من 3.75: حتى 20.</p>'],
    ['المقرر المعاد', '<p>يدخل التقدير الأعلى فقط في المعدل. اختر «عندي مادة معادة» وأدخل التقديرين.</p>'],
    ['مرتبة الشرف', '<p>الأولى من 4.75، والثانية من 4.25 إلى أقل من 4.75، مع شروط أخرى في اللائحة.</p>'],
    ['المصادر', li([link('https://ju.edu.sa/ar/study-and-examinations-regulations-undergraduate', 'لائحة الدراسة والاختبارات، جامعة الجوف')])]]),
  uni('palestine', 'najah', 'najah', 'جامعة النجاح الوطنية', 4, 'من 4، والأعلى في المساق المعاد', [
    ['كيف يُحسب المعدل؟', how(4, 3, '3.50')],
    ['نقاط العلامات', table(['العلامة المئوية', 'الرمز', 'النقاط'], UNIS.najah.grades.map((g, i) => [['90–100', '88–89.99', '85–87.99', '80–84.99', '76–79.99', '72–75.99', '70–71.99', '65–69.99', '63–64.99', '60–62.99', '45–59.99', '0–44.99'][i], g[0], g[1].toFixed(2)]))],
    ['التقدير حسب المعدل', bandTable('najah') + '<p>لكلية الطب حدود مختلفة: جيد من 2.50 ومقبول من 2.00.</p>'],
    ['المساق المعاد', '<p>يمكن إعادة مساق رسبت فيه أو حصلت فيه على C، وتُحتسب العلامة الأعلى. اختر «عندي مادة معادة» وأدخل العلامتين.</p>'],
    ['المصادر', li([link('https://www.najah.edu/ar/academic/admissions/marks/', 'تدريج العلامات، جامعة النجاح'), link('https://www.najah.edu/ar/faq/undergraduate/', 'إعادة المساقات، جامعة النجاح')])]]),
  uni('palestine', 'ppu', 'ppu', 'جامعة بوليتكنك فلسطين', 100, 'من 100، مع المساق المعاد', [
    ['كيف يُحسب المعدل؟', how(85, 75, '80')], ['التقدير حسب المعدل', bandTable('ppu') + '<p>يشترط «امتياز عالٍ» معدل 90 فأكثر في التخصص أيضًا.</p>'],
    ['المساق المعاد', '<p>تدخل العلامة الثانية في المعدل وتُحذف الأولى، حتى لو كانت الثانية أقل. تظهر العلامتان في الكشف.</p>'],
    ['التقريب', '<p>تقرّب الجامعة المعدل إلى منزلة عشرية واحدة: 79.46 تظهر 79.5.</p>'],
    ['المصادر', li([link('https://dar.ppu.edu/ar/university-laws/583', 'تعليمات الدراسة لدرجة البكالوريوس، بوليتكنك فلسطين')])]]),
);
const HUB_UNIS = c => PAGES.filter(p => p.uni && p.country === c);
for (const c of ['jordan', 'saudi', 'palestine']) { const p = PAGES.find(x => x.path === c + '/gpa'); p.unis = HUB_UNIS(c); }

/** صفحات الدول: روابط داخلية وصفحة هبوط لكل بلد */
export const HUBS = [
  { path: 'jordan', country: 'jordan', name: 'حاسبات الأردن', h1: 'حساب المعدل في الأردن', title: 'حساب المعدل في الأردن: التراكمي والتوجيهي | معدلي',
    desc: 'حاسبات المعدل للطلبة في الأردن: المعدل التراكمي للجامعات الأردنية ومعدل التوجيهي بنظام 30% و70%، مع العلامة المطلوبة لهدفك.',
    lead: 'للجامعة أو للتوجيهي، اختر الحاسبة وابدأ.',
    about: [
      ['في الجامعة', '<p>تستخدم الجامعة الأردنية وجامعة البترا نظام 4 نقاط، وتستخدم جامعة اليرموك نظام المئة. لذلك تختلف طريقة إدخال العلامات من جامعة إلى أخرى.</p>'],
      ['في التوجيهي', '<p>لجيل 2008 و2009 يتوزع المعدل على سنتين: 30% للحادي عشر و70% للثاني عشر.</p>'],
    ] },
  { path: 'algeria', country: 'algeria', name: 'حاسبات الجزائر', h1: 'حساب المعدل في الجزائر', title: 'حساب المعدل في الجزائر: الفصلي والبكالوريا والبيام 2027 | معدلي',
    desc: 'حاسبات المعدل للتلاميذ في الجزائر: المعدل الفصلي للمتوسط والثانوي، ومعدل البكالوريا لجميع الشعب ومعدل شهادة التعليم المتوسط BEM بالمعاملات، مع العلامة المطلوبة لهدفك.',
    lead: 'للفصل أو البكالوريا أو البيام، اختر الحاسبة وابدأ.',
    about: [
      ['المعدل الفصلي', '<p>لكل سنوات المتوسط والثانوي، من التقويم والفرض والاختبار.</p>'],
      ['البكالوريا', '<p>لكل شعبة معاملاتها، والنجاح من 10 على 20. معاملات دورة 2027 لم تتغير بعد إلغاء التعديل في 9 سبتمبر 2026.</p>'],
      ['شهادة التعليم المتوسط', '<p>يُقسم المجموع على 25، وتضيف التربية التشكيلية أو الموسيقية النقاط التي فوق 10 فقط.</p>'],
    ] },
  { path: 'saudi', country: 'saudi', name: 'حاسبات السعودية', h1: 'حساب المعدل في السعودية', title: 'حساب المعدل في السعودية: التراكمي والنسبة الموزونة | معدلي',
    desc: 'المعدل التراكمي للجامعات السعودية بنظام 5 ونظام 4، والنسبة الموزونة للقبول من الثانوية والقدرات والتحصيلي.',
    lead: 'للجامعة أو للقبول، اختر الحاسبة وابدأ.',
    about: [
      ['نظام 5 ونظام 4', '<p>سلم التقديرات واحد من أ+ إلى هـ، ويختلف وزن كل تقدير: أ+ تساوي 5 في الأول و4 في الثاني.</p>'],
      ['النسبة الموزونة', '<p>تجمع الثانوية والقدرات والتحصيلي بأوزان تحددها كل جامعة. الأكثر شيوعًا بين الجامعات التي راجعناها 30% و30% و40%.</p>'],
    ] },
  { path: 'palestine', country: 'palestine', name: 'حاسبات فلسطين', h1: 'حساب المعدل في فلسطين', title: 'حساب المعدل في فلسطين: المعدل التراكمي للجامعات | معدلي',
    desc: 'حاسبة المعدل التراكمي للجامعات الفلسطينية من 4 ومن 100، مع المساق المعاد والمعدل المطلوب لهدفك.',
    lead: 'لطلبة الجامعات، من 4 أو من 100.',
    about: [
      ['في الجامعة', '<p>تستخدم جامعة النجاح نظام 4 نقاط، وتحسب بوليتكنك فلسطين المعدل من 100.</p>'],
      ['التوجيهي', '<p>لم نجد نصًا رسميًا منشورًا لطريقة حساب معدل التوجيهي الفلسطيني، لذلك لا نقدم حاسبة له الآن. اسأل مدرستك أو مديرية التربية.</p>'],
    ] },
  { path: 'kuwait', country: 'kuwait', name: 'حاسبات الكويت', h1: 'حساب المعدل في الكويت', title: 'حساب المعدل في الكويت: جامعة الكويت من 4 | معدلي',
    desc: 'حاسبة المعدل التراكمي والفصلي لطلبة جامعة الكويت والجامعات بنظام 4 نقاط، مع المعدل المطلوب لهدفك.',
    lead: 'لطلبة الجامعات بنظام 4 نقاط.',
    about: [
      ['جامعة الكويت', '<p>تتدرج النقاط من 4.00 لتقدير A إلى صفر لتقدير F. تقدير D يساوي نقطة واحدة.</p>'],
      ['جامعات أخرى', '<p>اختر «جامعة أخرى» وأدخل نقاط كل مقرر من 4 كما تظهر في كشفك.</p>'],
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
// مكتب طالب: مسطرة وآلة حاسبة وممحاة خلف الورقة، وقلم أمامها. الضوء من أعلى اليسار.
const DESK = `<svg class="things" viewBox="0 0 560 560" aria-hidden="true"><g transform="rotate(14 470 150)"><path d="M452 22h92v300h-92z" fill="#17258a"/><path d="M440 10h92v300h-92z" fill="#ffd84a"/><path d="M440 10h14v300h-14z" fill="#ffe88a"/><path d="M532 30h-34M532 50h-20M532 70h-20M532 90h-34M532 110h-20M532 130h-20M532 150h-34M532 170h-20M532 190h-20M532 210h-34M532 230h-20M532 250h-20M532 270h-34M532 290h-20" stroke="#8a6a00" stroke-width="4"/></g><g transform="rotate(-10 90 430)"><rect x="6" y="306" width="180" height="246" rx="22" fill="#17258a"/><rect x="-6" y="294" width="180" height="246" rx="22" fill="#111a5c"/><rect x="-6" y="294" width="180" height="234" rx="22" fill="#28338f"/><rect x="12" y="314" width="144" height="52" rx="8" fill="#bfe8d6"/><path d="M12 322a8 8 0 0 1 8-8h70l-40 52H20a8 8 0 0 1-8-8z" fill="#d9f5ea"/><g fill="#eef1ff"><rect x="12" y="382" width="30" height="26" rx="7"/><rect x="50" y="382" width="30" height="26" rx="7"/><rect x="88" y="382" width="30" height="26" rx="7"/><rect x="12" y="416" width="30" height="26" rx="7"/><rect x="50" y="416" width="30" height="26" rx="7"/><rect x="88" y="416" width="30" height="26" rx="7"/><rect x="12" y="450" width="30" height="26" rx="7"/><rect x="50" y="450" width="30" height="26" rx="7"/><rect x="88" y="450" width="30" height="26" rx="7"/><rect x="12" y="484" width="68" height="26" rx="7"/><rect x="88" y="484" width="30" height="26" rx="7"/></g><g fill="#ff6b5e"><rect x="126" y="382" width="30" height="26" rx="7"/><rect x="126" y="416" width="30" height="26" rx="7"/></g><rect x="126" y="450" width="30" height="60" rx="7" fill="#ffd84a"/></g></svg>`;
const PENCIL = `<svg class="pencil" viewBox="0 0 300 70" aria-hidden="true"><path d="M20 48h226l44-12-44 30H20z" fill="#101a6b" opacity=".35"/><path d="M34 10h196v14H34z" fill="#ff8f7a"/><path d="M34 24h196v14H34z" fill="#e8321f"/><path d="M34 38h196v12H34z" fill="#b01d10"/><path d="M230 10l54 20-54 20z" fill="#ffe0b0"/><path d="M230 38l22 4-22 8z" fill="#eec07f"/><path d="M266 23.500l18 6.500-18 6.500z" fill="#d3142f"/><path d="M18 10h16v40H18z" fill="#c9d0ef"/><path d="M18 24h16v6H18z" fill="#98a2d4"/><path d="M6 10h12v40H6a5 5 0 0 1-5-5V15a5 5 0 0 1 5-5z" fill="#ffb3c0"/></svg>`;
// معلم لكل بلد، يُستخدم في اختيار الدولة وفي صفحتها. الضوء من اليسار والظل على اليمين.
const PLACE = {
  // الخزنة في البتراء
  jordan: '<path d="M0 200V60L24 22l30 14L78 6l40 12 34-10 26 34 22 20v138z" fill="#c4573c"/><path d="M118 18l34-10 26 34 22 20v138h-50z" fill="#9c3f2b"/><path d="M46 200v-84h108v84z" fill="#f2a07f"/><path d="M40 108h120v10H40z" fill="#ffc3a4"/><path d="M46 108l20-22h22v22zM154 108l-20-22h-22v22z" fill="#f2a07f"/><path d="M86 108V70h28v38z" fill="#ffc3a4"/><path d="M82 70a18 18 0 0 1 36 0z" fill="#ffd9c4"/><path d="M96 52h8v-10h-8z" fill="#ffd9c4"/><g fill="#ffd9c4"><path d="M52 118h9v82h-9zM72 118h9v82h-9zM119 118h9v82h-9zM139 118h9v82h-9z"/></g><path d="M88 200v-62h24v62z" fill="#5c2015"/><path d="M61 118h4v82h-4zM81 118h4v82h-4zM128 118h4v82h-4zM148 118h4v82h-4z" fill="#c4573c"/>',
  // مقام الشهيد في الجزائر
  algeria: '<path d="M10 200c30-22 150-22 180 0z" fill="#22a06b"/><path d="M100 8c-6 50-20 120-62 182h22c30-44 42-96 46-140z" fill="#fff"/><path d="M100 8c6 50 20 120 62 182h-22c-30-44-42-96-46-140z" fill="#c9d3f7"/><path d="M100 8c-8 60-10 120-8 184h16c2-64 0-124-8-184z" fill="#e8edff"/><path d="M100 8c8 60 10 120 8 184h-8z" fill="#aab7ea"/><path d="M76 88h48l5 16H71z" fill="#ffd84a"/><path d="M104 88h20l5 16h-25z" fill="#d9ac00"/>',
  // برج المملكة في الرياض
  saudi: '<path d="M0 200v-50h26v-22h26v72zM148 200v-84h22v26h30v58z" fill="#7f90ea"/><path d="M62 200V64c0-30 12-50 20-60 0 34 4 56 18 56z" fill="#e8f1ff"/><path d="M138 200V64c0-30-12-50-20-60 0 34-4 56-18 56v140z" fill="#a9bdf5"/><path d="M62 200V96h38v104z" fill="#e8f1ff"/><path d="M80 10h40v8H80z" fill="#ffd84a"/><path d="M68 110h26M68 126h26M68 142h26M68 158h26M68 174h26" stroke="#a9bdf5" stroke-width="4"/><path d="M106 110h26M106 126h26M106 142h26M106 158h26M106 174h26" stroke="#7f90ea" stroke-width="4"/>',
  // قبة الصخرة في القدس
  palestine: '<path d="M6 200v-18h188v18z" fill="#f3e6c4"/><path d="M20 182v-50h160v50z" fill="#2f8fc4"/><path d="M134 182v-50h46v50z" fill="#1f6c9b"/><path d="M20 124h160v10H20z" fill="#fff"/><path d="M60 124v-24h80v24z" fill="#4fb0de"/><path d="M112 124v-24h28v24z" fill="#1f6c9b"/><path d="M54 100c-6-44 24-60 46-72 22 12 52 28 46 72z" fill="#ffc928"/><path d="M100 28c22 12 52 28 46 72h-30c8-30 0-56-16-72z" fill="#d99a00"/><path d="M66 90c0-26 12-38 24-46" fill="none" stroke="#fff0b0" stroke-width="6" stroke-linecap="round"/><path d="M98 28V10h4v18z" fill="#d99a00"/><g fill="#fff"><path d="M30 182v-24a9 9 0 0 1 18 0v24zM58 182v-24a9 9 0 0 1 18 0v24z"/></g><path d="M88 182v-28a12 12 0 0 1 24 0v28z" fill="#7a3b14"/><g fill="#bcd9ea"><path d="M124 182v-24a9 9 0 0 1 18 0v24zM152 182v-24a9 9 0 0 1 18 0v24z"/></g>',
  // أبراج الكويت
  kuwait: '<path d="M0 200c40-14 160-14 200 0z" fill="#7f90ea"/><path d="M70 6l12 190H58z" fill="#fff"/><path d="M70 6l12 190H70z" fill="#c2cdf5"/><path d="M134 44l10 152h-20z" fill="#fff"/><path d="M134 44l10 152h-10z" fill="#c2cdf5"/><path d="M180 90l5 106h-10z" fill="#e8edff"/><circle cx="70" cy="112" r="32" fill="#1fa7a0"/><path d="M70 80a32 32 0 0 1 0 64c14-18 14-46 0-64z" fill="#137873"/><circle cx="70" cy="62" r="17" fill="#3cc9c0"/><path d="M70 45a17 17 0 0 1 0 34c8-10 8-24 0-34z" fill="#137873"/><circle cx="134" cy="124" r="25" fill="#1fa7a0"/><path d="M134 99a25 25 0 0 1 0 50c11-14 11-36 0-50z" fill="#137873"/><path d="M44 104c4-8 10-12 18-13M116 118c3-6 7-9 12-10" stroke="#c8f5f1" stroke-width="5" stroke-linecap="round" fill="none"/>' };
const place = c => `<svg class="place" viewBox="0 0 200 200" aria-hidden="true">${PLACE[c]}</svg>`;
const PLANE = '<svg class="plane" viewBox="0 0 240 110" aria-hidden="true"><path d="M236 98c-40 14-84-4-76-34 6-22 34-14 26 6-10 24-60 20-92-14" fill="none" stroke="#aab6ff" stroke-width="3" stroke-dasharray="7 9" stroke-linecap="round"/><path d="M4 26L92 4 58 74z" fill="#fff"/><path d="M4 26L92 4 40 46z" fill="#dfe5fe"/><path d="M40 46L92 4 46 66z" fill="#8f9ff0"/></svg>';
const cap = (x, y, r, k) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})"><g class="toss"><path d="M-46 0L0-22 46 0 0 22z" fill="#14193d"/><path d="M-46 0L0-22 14-15-32 7z" fill="#2d377a"/><path d="M-26 11v18c14 12 38 12 52 0V11L0 22z" fill="#2438b8"/><path d="M0 22l26-11v18C19 35 10 38 0 38z" fill="#1b2c9c"/><path d="M0 0l36 8v22" fill="none" stroke="#d3142f" stroke-width="4"/><path d="M31 28h10l3 16H28z" fill="#d3142f"/></g></g>`;
// تخرّج: قبعات فوق الجامعة
const CAMPUS = `<svg class="campus" viewBox="0 0 520 250" aria-hidden="true"><path d="M0 250c80-46 180-46 260-34s180-24 260 4v30z" fill="#e8b800"/><path d="M130 232V136h260v96z" fill="#fff"/><path d="M320 232V136h70v96z" fill="#dfe5fe"/><path d="M116 136L260 74l144 62z" fill="#2438b8"/><path d="M260 74l144 62H300z" fill="#1b2c9c"/><circle cx="260" cy="114" r="13" fill="#ffd84a"/><path d="M116 136h288v10H116z" fill="#aab6ff"/><g fill="#cdd5fb"><path d="M150 146h20v86h-20zM196 146h20v86h-20zM304 146h20v86h-20zM350 146h20v86h-20z"/></g><path d="M236 232v-50a24 24 0 0 1 48 0v50z" fill="#d3142f"/><path d="M260 158a24 24 0 0 1 24 24v50h-24z" fill="#a80f24"/><path d="M106 232h308v12H106z" fill="#eef1ff"/><g><path d="M52 236v-46h10v46z" fill="#7a3b14"/><circle cx="57" cy="172" r="32" fill="#22a06b"/><path d="M57 140a32 32 0 0 1 0 64c18-18 18-46 0-64z" fill="#147a4e"/><path d="M462 240v-40h10v40z" fill="#7a3b14"/><circle cx="467" cy="182" r="27" fill="#22a06b"/><path d="M467 155a27 27 0 0 1 0 54c15-15 15-39 0-54z" fill="#147a4e"/></g>${cap(92, 70, -16, .8)}${cap(262, 34, 8, .72)}${cap(430, 78, 20, .86)}</svg>`;
const G = { gpa: '<path d="M4 18L24 9l20 9-20 9z" fill="currentColor"/><path d="M12 24v9c6 5 18 5 24 0v-9l-12 5z" fill="currentColor" opacity=".55"/><path d="M42 20v11" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
  tawjihi: '<path d="M24 13c-5-4-12-4-18-2v26c6-2 13-2 18 2z" fill="currentColor"/><path d="M24 13c5-4 12-4 18-2v26c-6-2-13-2-18 2z" fill="currentColor" opacity=".55"/>',
  bac: '<path d="M10 6h20l8 8v28H10z" fill="currentColor" opacity=".55"/><path d="M17 27l6 6 11-14" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
  bem: '<path d="M14 4h8l4 14h-6zM34 4h-8l-4 14h6z" fill="currentColor" opacity=".55"/><circle cx="24" cy="30" r="13" fill="currentColor"/>',
  term: '<rect x="6" y="10" width="36" height="32" rx="5" fill="currentColor" opacity=".55"/><path d="M6 15a5 5 0 0 1 5-5h26a5 5 0 0 1 5 5v5H6zM14 5h4v8h-4zM30 5h4v8h-4zM13 26h6v6h-6zM23 26h6v6h-6z" fill="currentColor"/>',
  admit: '<path d="M22 8h4v30h8v4H14v-4h8z" fill="currentColor"/><path d="M8 13h32v3H8zM3 28l7-12 7 12a7 5 0 0 1-14 0zM31 28l7-12 7 12a7 5 0 0 1-14 0z" fill="currentColor" opacity=".6"/>',
  uni: '<path d="M4 18L24 6l20 12v3H4z" fill="currentColor"/><path d="M8 24h6v13H8zM21 24h6v13h-6zM34 24h6v13h-6zM5 39h38v4H5z" fill="currentColor" opacity=".6"/>' };
const glyph = p => `<svg class="glyph g-${p.uni ? 'uni' : p.tool}" viewBox="0 0 48 48" aria-hidden="true">${G[p.uni ? 'uni' : p.tool]}</svg>`;
const land = c => COUNTRIES.find(x => x[0] === c)[1];
const LOGO = '<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#ffd84a"/><path d="M52 22C42 10 18 10 12 28c-5 16 8 26 22 25 15-1 24-14 19-27" fill="none" stroke="#d3142f" stroke-width="5" stroke-linecap="round"/><path d="M22 33l8 8 14-17" fill="none" stroke="#2438b8" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>';

export const header = (href, crumb) => `<nav class="wrap" aria-label="الرئيسية"><a class="brand" href="${href('')}">${LOGO}معدلي</a>${crumb ? `<a class="pill" href="${href('')}">كل الحاسبات</a>` : ''}</nav>`;
export const footer = href => { const real = x => !href(x).startsWith('#'); return `<footer><div class="wrap"><div class="links">${COUNTRIES.map(([c, n]) => `<section><h2>${real(c) ? `<a href="${href(c)}">${n}</a>` : n}</h2>${PAGES.filter(p => p.country === c && !p.uni).map(p => `<a href="${href(p.path)}">${p.name}</a>`).join('')}</section>`).join('')}</div>
<p>النتائج للاسترشاد فقط، والمعدل الرسمي يصدر عن مؤسستك. موقع مستقل لا يتبع أي وزارة أو جامعة. آخر مراجعة للقواعد: ${VERIFIED}. ${real('privacy') ? `<a href="${href('privacy')}">الخصوصية</a>` : ''}</p></div></footer>`; };

const cards = (list, href, attrs = '') => `<ul class="tools"${attrs}>${list.map(p => `<li${attrs && p.uni ? ' hidden' : ''}><a href="${href(p.path)}" data-page="${p.id}">${glyph(p)}<span><strong>${p.name}</strong>${p.short}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></a></li>`).join('')}</ul>`;
const sections = p => `<div class="wrap about">${p.about.map(([h, b, c]) => `<section${c ? ` class="${c}"` : ''}><h2>${h}</h2>${b}</section>`).join('')}</div>`;
export const textPage = (p, href) => `<header class="band">${header(href, true)}<div class="wrap intro hub"><div class="top2"><div><h1>${p.h1}</h1><p>${p.lead}</p></div>${p.country ? place(p.country) : ''}</div>${p.country ? cards(PAGES.filter(x => x.country === p.country), href) : ''}</div></header>
<main>${sections(p)}</main>`;

const slide = (k, label) => `<label for="dm-${k}"><span>${label}</span><output id="dmo-${k}" for="dm-${k}"></output><input type="range" id="dm-${k}" data-dm="${k}"></label>`;
export const home = href => `<div data-home><header class="band hero">${header(href)}${PLANE}<div class="wrap cols"><div><h1>كم تحتاج لترفع معدلك؟</h1><p class="lead">احسبه بقواعد بلدك وجامعتك. مجاني وبلا تسجيل.</p>
<div class="pick" role="group" aria-label="اختر دولتك">${COUNTRIES.map(([c, n], i) => `<button type="button" id="pick-${c}" data-pick="${c}" aria-pressed="${!i}">${place(c)}<span>${n}</span></button>`).join('')}</div>
${COUNTRIES.map(([c, n]) => cards(PAGES.filter(p => p.country === c), href, ` data-list="${c}" aria-label="حاسبات ${n}"`)).join('')}
<a class="resume" data-resume hidden href="#">أكمل من حيث توقفت: <b></b></a></div>
<div class="desk">${DESK}<section class="sheetpaper" aria-label="جرّب: كم أحتاج؟" data-demo><h2>جرّب الآن</h2><div class="mark">${CIRCLE}<span class="score" id="dm-need" aria-live="polite">3.65</span></div><p id="dm-text">حرّك المؤشرات لترى ما تحتاجه.</p>
${slide('now', 'معدلي الآن')}${slide('goal', 'أريد الوصول إلى')}${slide('done', 'أنهيت من دراستي')}</section>${PENCIL}</div></div></header>
<main><section class="unis"><div class="wrap"><div class="top2"><div><h2>جامعتك هنا؟</h2><p>صفحة لكل جامعة، بسلم تقديراتها وقاعدة المادة المعادة.</p></div>${CAMPUS}</div><ul>${PAGES.filter(p => p.uni).map(p => `<li><a href="${href(p.path)}">${glyph(p)}<span><strong>${p.name}</strong>${land(p.country)}</span></a></li>`).join('')}</ul></div></section>
<div class="wrap perks"><section class="p1"><div class="ladder" aria-hidden="true"><i class="full"></i><i class="full"></i><i class="full"></i><i style="--f:70%"></i><i></i></div><h2>اعرف كم بقي للتقدير التالي</h2><p>ترى تقديرك الآن، وما يفصلك عن التقدير الأعلى.</p></section>
<section class="p2"><div class="mini" aria-hidden="true"><b>18.50</b></div><h2>شارك نتيجتك كصورة</h2><p>صورة جاهزة لواتساب وإنستغرام، بضغطة واحدة.</p></section>
<section class="p3"><svg viewBox="0 0 90 90" aria-hidden="true"><path d="M27 42V28a18 18 0 0 1 36 0v14" fill="none" stroke="currentColor" stroke-width="8"/><rect x="15" y="40" width="60" height="44" rx="10" fill="currentColor"/><path d="M33 61l8 8 15-17" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg><h2>علاماتك تبقى في جهازك</h2><p>تُحفظ في متصفحك لتكمل لاحقًا، ولا تُرسل إلى أي جهة.</p></section></div></main></div>`;

export const toolPage = (p, href) => `<header class="band">${header(href, true)}<div class="wrap intro"><div><h1>${p.h1}</h1><p>${p.lead}</p></div>${glyph(p)}</div></header>
<main><div class="wrap tool" data-tool="${p.tool}" data-country="${p.country}"${p.uni ? ` data-uni="${p.uni}"` : ''} data-page="${p.id}" data-name="${p.name}"><form aria-label="${p.name}"><p>يحتاج هذا الحساب إلى تفعيل JavaScript.</p></form>
<div class="acts"><button type="button" class="main" data-card>صورة النتيجة</button><button type="button" data-copy>نسخ النتيجة</button><button type="button" data-clear>مسح العلامات</button></div>
<aside class="result" aria-label="النتيجة"><div class="mark">${CIRCLE}<span class="score" aria-live="polite">–</span></div><h2>أدخل علاماتك</h2><p></p><div class="ladder" hidden></div><p class="next"></p></aside></div>
<div class="wrap about">${p.about.map(([h, b, c]) => `<section${c ? ` class="${c}"` : ''}><h2>${h}</h2>${b}</section>`).join('')}${p.unis ? `<section><h2>صفحات الجامعات</h2><ul>${p.unis.map(x => `<li><a href="${href(x.path)}">${x.name}</a></li>`).join('')}</ul></section>` : ''}<section><h2>حاسبات أخرى</h2><ul>${PAGES.filter(x => x !== p && (!x.uni || (p.uni && x.country === p.country))).sort((x, y) => (y.country === p.country) - (x.country === p.country)).map(x => `<li><a href="${href(x.path)}">${x.h1}</a></li>`).join('')}</ul></section></div></main>`;
