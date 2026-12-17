/* GeoInformatics courses website. Course content is in courses.js; interface text is in T below. */
(function () {
'use strict';
var FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSciJ-aOyNd2Pc048vkPRbBoOZD7C-7aVlBmIGTjf0hWawkqLQ/viewform?usp=header';
var TEL = '+20 103 314 3345', TEL_LINK = 'tel:+201033143345', WHATSAPP = 'https://wa.me/201033143345';
var MAIL = 'hr@geoinformatics-for-information-systems.com', WEB = 'www.geoinformatics-for-information-systems.com';

var T = {
en: {
  site: 'GeoInformatics Training Courses', sub: 'For Information Systems', home: 'Home', courses: 'Courses', paths: 'Career paths', about: 'About', contact: 'Contact', register: 'Register',
  menu: 'Menu', close: 'Close menu', toDark: 'Switch to dark mode', toLight: 'Switch to light mode', otherLang: 'العربية', otherShort: 'ع', skip: 'Skip to content', newTab: 'opens in a new tab',
  heroT: 'Knowledge grounded in practical experience.', heroP: 'Professional training in GIS, remote sensing, web mapping and automation, taught through exercises and case studies from our own geospatial projects.',
  browse: 'Browse all courses', findPath: 'Find your career path',
  tracksT: 'Twelve courses in four tracks', tracksP: 'Each course page covers the overview, entry requirements, learning outcomes and full syllabus.',
  mapT: 'Where each course leads', mapP: 'Follow the line from a starting course to the ones it prepares you for.', mapPm: 'Courses grouped by what prepares you for them.', map1: 'Start here', map2: 'Then take', map3: 'Go further',
  pathsT: 'Find your career path', pathsP: 'Choose the courses that match your career goals in the geospatial field.', pathsLead: 'Explore our role-based learning paths and choose the courses that match your career goals in the geospatial field.', rec: function (n) { return n + ' recommended courses'; },
  aboutT: 'Training built on real project work', aboutP: ['GeoInformatics for Information Systems brings together geography, computer science, and information technology to support spatial data analysis, management, and decision-making.', 'Participants develop workflows, review their outputs, and communicate results in ways that support professional practice.'],
  services: [['Remote sensing', 'Satellite image processing and analysis.'], ['GIS solutions', 'Mapping, spatial analysis, and Web GIS.'], ['Survey technology', 'Field data collection.'], ['Software development', 'Custom systems and digital transformation.'], ['VR & AR', 'Interactive spatial visualization.'], ['Consultancy', 'Engineering, business intelligence, and applied studies.']],
  ctaT: 'Ready to join a course?', ctaP: 'Fill in the registration form to enrol in any of our training courses.', ctaB: 'Register for a course',
  helpT: 'Not sure where to start?', helpP: 'Tell us about your background and the training team will suggest a course.', helpB: 'Contact us',
  coursesT: 'Training courses', coursesP: 'Twelve courses in GIS, remote sensing, web mapping and automation. Most start from GIS Core Techniques.', all: 'All courses', filter: 'Filter by track',
  learn: 'What you will learn', content: 'Course content', project: 'Practical project', audience: 'Who should attend', scope: 'Course scope',
  duration: 'Duration', prereq: 'Prerequisites', tools: 'Tools', regThis: 'Register for this course', whatsapp: 'WhatsApp', waMsg: 'Hello, I would like to ask about this course: ', next: 'What to take next', more: 'More in ',
  days: function (n) { return n + ' days'; }, hours: function (n) { return n + ' hours'; }, thours: function (n) { return n + ' training hours'; }, sep: ', ',
  soon: 'Coming soon', tba: 'To be announced', soonP: 'Contact the training team to hear when dates and the syllabus are published.', noPre: 'No prerequisites', basic: 'Basic GIS knowledge', after: 'After ',
  contactT: 'Contact us', contactP: 'Ask about dates, group training or which course fits you.', phone: 'Phone', email: 'Email', website: 'Website', address: 'Address', regT: 'Register online', regP: 'Registration takes place through our online form. The training team will contact you about dates.', openForm: 'Open registration form',
  addr: 'Dokki, Charles de Gaulle Street, Orman Building, opposite the State Council, Fifth Floor, Apartment\u00a057', explore: 'Explore', company: 'GeoInformatics for Information Systems', missing: 'This page does not exist', missingP: 'The link may be old. All courses are listed on the courses page.'
},
ar: {
  site: 'الدورات التدريبية | جيوإنفورماتكس', sub: 'For Information Systems', home: 'الرئيسية', courses: 'الدورات', paths: 'المسارات الوظيفية', about: 'من نحن', contact: 'تواصل معنا', register: 'سجّل الآن',
  menu: 'القائمة', close: 'إغلاق القائمة', toDark: 'التبديل إلى الوضع الداكن', toLight: 'التبديل إلى الوضع الفاتح', otherLang: 'English', otherShort: 'EN', skip: 'انتقل إلى المحتوى', newTab: 'يفتح في نافذة جديدة',
  heroT: 'معرفة مبنية على خبرة عملية.', heroP: 'تدريب احترافي في نظم المعلومات الجغرافية والاستشعار عن بعد وخرائط الويب والأتمتة، من خلال تمارين عملية ودراسات حالة من مشروعاتنا الجيومكانية.',
  browse: 'تصفّح كل الدورات', findPath: 'اعثر على مسارك الوظيفي',
  tracksT: 'اثنتا عشرة دورة في أربعة مسارات', tracksP: 'تعرض صفحة كل دورة نبذتها ومتطلباتها السابقة ونواتج التعلم والمنهج الكامل.',
  mapT: 'إلى أين تقودك كل دورة', mapP: 'تتبّع الخط من دورة البداية إلى الدورات التي تؤهلك لها.', mapPm: 'الدورات مرتبة حسب ما يؤهلك لها.', map1: 'ابدأ هنا', map2: 'ثم انتقل إلى', map3: 'ثم تعمّق في',
  pathsT: 'اعثر على مسارك الوظيفي', pathsP: 'اختر الدورات التي تناسب أهدافك في المجال الجيومكاني.', pathsLead: 'مسارات تعلم حسب الدور الوظيفي. اختر الدورات التي تناسب أهدافك في المجال الجيومكاني.', rec: function (n) { return n === 2 ? 'دورتان مقترحتان' : n + ' دورات مقترحة'; },
  aboutT: 'تدريب مبني على مشروعات حقيقية', aboutP: ['نجمع بين الجغرافيا وعلوم الحاسب وتكنولوجيا المعلومات لدعم تحليل البيانات المكانية وإدارتها واتخاذ القرار.', 'يطوّر المشاركون سير العمل بأنفسهم، ويراجعون مخرجاتهم، ويعرضون نتائجهم بما يدعم الممارسة المهنية.'],
  services: [['الاستشعار عن بعد', 'معالجة وتحليل صور الأقمار الصناعية.'], ['حلول نظم المعلومات الجغرافية', 'إنتاج الخرائط والتحليل المكاني وWeb GIS.'], ['تقنيات المساحة', 'جمع البيانات الميدانية.'], ['تطوير البرمجيات', 'أنظمة مخصصة وتحول رقمي.'], ['الواقع الافتراضي والمعزز', 'تصور مكاني تفاعلي.'], ['الاستشارات', 'الهندسة وذكاء الأعمال والدراسات التطبيقية.']],
  ctaT: 'هل أنت مستعد لبدء التدريب؟', ctaP: 'املأ نموذج التسجيل للالتحاق بأي من دوراتنا التدريبية.', ctaB: 'سجّل في دورة',
  helpT: 'لا تعرف من أين تبدأ؟', helpP: 'حدّثنا عن خلفيتك وسيقترح عليك فريق التدريب الدورة المناسبة.', helpB: 'تواصل معنا',
  coursesT: 'الدورات التدريبية', coursesP: 'اثنتا عشرة دورة في نظم المعلومات الجغرافية والاستشعار عن بعد وخرائط الويب والأتمتة. يبدأ معظمها من دورة تقنيات GIS الأساسية.', all: 'كل الدورات', filter: 'تصفية حسب المسار',
  learn: 'ماذا ستتعلم', content: 'محتوى الدورة', project: 'المشروع العملي', audience: 'الفئة المستهدفة', scope: 'نطاق الدورة',
  duration: 'المدة', prereq: 'المتطلبات السابقة', tools: 'الأدوات', regThis: 'سجّل في هذه الدورة', whatsapp: 'واتساب', waMsg: 'مرحبًا، أود الاستفسار عن دورة: ', next: 'الخطوة التالية', more: 'دورات أخرى في ',
  days: function (n) { return n + ' أيام'; }, hours: function (n) { return n + ' ساعة'; }, thours: function (n) { return n + ' ساعة تدريبية'; }, sep: '، ',
  soon: 'قريبًا', tba: 'يُعلن لاحقًا', soonP: 'تواصل مع فريق التدريب لمعرفة موعد نشر المواعيد والمنهج.', noPre: 'لا توجد متطلبات سابقة', basic: 'معرفة أساسية بـ GIS', after: 'بعد ',
  contactT: 'تواصل معنا', contactP: 'اسأل عن المواعيد أو التدريب الجماعي أو الدورة المناسبة لك.', phone: 'الهاتف', email: 'البريد الإلكتروني', website: 'الموقع الإلكتروني', address: 'العنوان', regT: 'سجّل عبر الإنترنت', regP: 'يتم التسجيل من خلال نموذج إلكتروني، وسيتواصل معك فريق التدريب بشأن المواعيد.', openForm: 'افتح نموذج التسجيل',
  addr: 'الدقي، شارع شارل ديجول، عمارة أورمان، قبالة مجلس الدولة، الدور الخامس، شقة\u00a057', explore: 'استكشف', company: 'GeoInformatics for Information Systems', missing: 'هذه الصفحة غير موجودة', missingP: 'ربما يكون الرابط قديمًا. تجد كل الدورات في صفحة الدورات.'
}};

var TRACKS = {
  gis: { en: ['GIS', 'Build, check and analyse spatial data in ArcGIS Pro and QGIS.'], ar: ['نظم المعلومات الجغرافية', 'إنشاء البيانات المكانية وفحصها وتحليلها في ArcGIS Pro وQGIS.'] },
  rs: { en: ['Remote Sensing', 'Turn satellite and radar imagery into mapped information.'], ar: ['الاستشعار عن بعد', 'تحويل صور الأقمار الصناعية والرادار إلى معلومات على الخريطة.'] },
  web: { en: ['Web and Automation', 'Publish maps online and automate repeated GIS work.'], ar: ['الويب والأتمتة', 'نشر الخرائط على الإنترنت وأتمتة مهام GIS المتكررة.'] },
  sp: { en: ['Specialist Courses', 'Focused training for specific geospatial applications.'], ar: ['دورات تخصصية', 'تدريب مركّز لتطبيقات جيومكانية محددة.'] }
};
var PATHS = [
  { c: 'gis', list: [1, 2, 8], en: ['GIS Specialist', 'Build core GIS skills to work with spatial data, create maps, manage geodatabases, and support GIS projects across industries.'], ar: ['أخصائي GIS', 'اكتسب مهارات GIS الأساسية للعمل مع البيانات المكانية وإنتاج الخرائط وإدارة قواعد البيانات الجغرافية ودعم مشروعات GIS في مختلف القطاعات.'] },
  { c: 'rs', list: [1, 2, 8, 3, 9, 10], en: ['GIS Analyst', 'Develop advanced GIS analysis and data management skills, automate workflows, and work with multiple platforms to solve real-world spatial problems.'], ar: ['محلل GIS', 'طوّر مهارات متقدمة في التحليل وإدارة البيانات، وأتمت سير العمل، واعمل على منصات متعددة لحل مشكلات مكانية حقيقية.'] },
  { c: 'web', list: [4, 5, 6, 7], en: ['Remote Sensing Analyst', 'Gain specialized skills in remote sensing and satellite image analysis to extract insights, monitor the environment, and solve real-world challenges.'], ar: ['محلل استشعار عن بعد', 'اكتسب مهارات متخصصة في الاستشعار عن بعد وتحليل صور الأقمار الصناعية لاستخلاص المعلومات ومراقبة البيئة وحل التحديات الواقعية.'] },
  { c: 'sp', list: [11, 12], en: ['Specialized Courses', 'Enhance your expertise with targeted, industry-focused courses for specific geospatial applications.'], ar: ['دورات متخصصة', 'عمّق خبرتك بدورات مستهدفة موجهة لقطاعات وتطبيقات جيومكانية محددة.'] }
];
var ICON = {
  1: "M32 34L12 25 32 16 52 25ZM12 33L32 42 52 33M12 41L32 50 52 41M32 28L26 20A7.5 7.5 0 1 1 38 20Z",
  2: "M12 46V36M22 46V26M32 24V13M32 46V42M40 46A10 10 0 1 0 40 26 10 10 0 1 0 40 46M47 43L54 51",
  3: "M32 31L12 22 32 12 52 22ZM12 32L32 42 52 32M12 42L32 52 52 42",
  4: "M27 32L34 23 41 29 34 38ZM9 22L16 13 28 21 21 31ZM15 26L22 17M36 41L43 32 55 41 48 50ZM42 45L49 37M38 26L42 17M42 16.5A1 1 0 1 0 42 14.5 1 1 0 1 0 42 16.5",
  5: "M15 15H49A3 3 0 0 1 52 18V46A3 3 0 0 1 49 49H15A3 3 0 0 1 12 46V18A3 3 0 0 1 15 15ZM13 44L25 30 34 39 41 31 51 44M41 25A3 3 0 1 0 41 19 3 3 0 1 0 41 25",
  6: "M31 51A18 18 0 1 1 43 20M31 42A9 9 0 1 1 37 26M31 34A1.5 1.5 0 1 0 31 31 1.5 1.5 0 1 0 31 34M31 33L50 14M47 27A18 18 0 0 1 31 51M16 53H52",
  7: "M37 28A16 16 0 1 0 43 40M27 24C18 34 18 46 27 55M27 24C36 34 36 46 27 55M11 40H43M33 27H48A6 6 0 0 0 48 15 8 8 0 0 0 33 17 5 5 0 0 0 33 27Z",
  8: "M13 13H51A2 2 0 0 1 53 15V43A2 2 0 0 1 51 45H13A2 2 0 0 1 11 43V15A2 2 0 0 1 13 13ZM32 45V52M23 52H41M32 39A10 10 0 1 0 32 19 10 10 0 1 0 32 39M22 29H42M32 19C27 25 27 33 32 39M32 19C37 25 37 33 32 39",
  9: "M26 11H38V21H26ZM11 42H23V52H11ZM41 42H53V52H41ZM32 21V32M17 42V32H47V42",
  10: "M20 22L10 32 20 42M44 22L54 32 44 42M37 16L27 48",
  11: "M32 11L19 53H45ZM13 26V21H51V26M17 32H47M28 25L38 43M36 25L26 43M23 41L43 53M41 41L21 53",
  12: "M13 13H51A2 2 0 0 1 53 15V43A2 2 0 0 1 51 45H13A2 2 0 0 1 11 43V15A2 2 0 0 1 13 13ZM11 22H53M18 29H30V39H18ZM37 29H46M37 38H46M32 45V52M23 52H41"
};

/* ---------- helpers ---------- */
var C = window.COURSES, html = document.documentElement, $ = function (id) { return document.getElementById(id); };
var lang = html.lang === 'ar' ? 'ar' : 'en', t = T[lang];
function save(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }).replace('(QA/QC)', '<span class="nb">(QA/QC)</span>'); }
function by(id) { return C.filter(function (c) { return c.id === +id; })[0]; }
function inTrack(k) { return C.filter(function (c) { return c.track === k; }); }
function dur(c) { return c.comingSoon ? t.soon : t.days(c.days) + t.sep + t.hours(c.hours); }
function req(c) {
  if (c.comingSoon) return t.tba;
  if (c.after.length) return t.after + by(c.after[c.after.length - 1])[lang].short;
  return c.id === 1 ? t.noPre : t.basic;
}
function icon(c) { return '<span class="ic ic-' + c.track + '" aria-hidden="true"><svg viewBox="0 0 64 64"><path d="' + ICON[c.id] + '"/></svg></span>'; }
function svgI(d) { return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>'; }
function form(label, cls) { return '<a class="btn ' + (cls || '') + '" href="' + FORM + '" target="_blank" rel="noopener">' + label + '<span class="sr"> (' + t.newTab + ')</span></a>'; }
function row(id) { var c = by(id); return '<li><a class="cr" href="#/course/' + c.id + '">' + icon(c) + '<span class="x">' + esc(c[lang].short) + '</span><span class="y">' + dur(c) + '</span></a></li>'; }
function card(c, h) { return '<li><a class="card" href="#/course/' + c.id + '"><span class="ct">' + icon(c) + '<span class="no">' + ('0' + c.id).slice(-2) + '</span></span><' + h + '>' + esc(c[lang].short) + '</' + h + '><span class="cm"><b>' + dur(c) + '</b><span>' + esc(req(c)) + '</span></span></a></li>'; }
function head(a, b) { return '<div class="sh"><h2>' + a + '</h2>' + (b ? '<p>' + b + '</p>' : '') + '</div>'; }
function top(a, b, extra) { return '<section class="ph"><div class="wrap phc"><h1>' + a + '</h1><p class="lead">' + b + '</p>' + (extra || '') + '</div></section>'; }
function cta() { return '<section class="cta"><div class="wrap"><div><h2>' + t.ctaT + '</h2><p>' + t.ctaP + '</p></div>' + form(t.ctaB) + '</div></section>'; }

/* ---------- shell ---------- */
function shell() {
  var dark = html.dataset.theme === 'dark';
  var links = [['courses', t.courses], ['paths', t.paths], ['about', t.about], ['contact', t.contact]].map(function (l) { return '<a href="#/' + l[0] + '" data-nav="' + l[0] + '">' + l[1] + '</a>'; }).join('');
  $('nav').innerHTML = '<div class="wrap"><a class="brand" href="#/" aria-label="GeoInformatics, ' + t.home + '"><span class="lg"><img src="assets/logo.png" width="400" height="386" alt=""></span><span class="bt" dir="ltr"><b>GeoInformatics</b><small>' + t.sub + '</small></span></a>' +
    '<nav class="links" id="links" aria-label="' + t.menu + '">' + links + form(t.register, 'sm') + '</nav>' +
    '<div class="tools"><button class="tb lang" id="lang" type="button" lang="' + (lang === 'en' ? 'ar' : 'en') + '" aria-label="' + t.otherLang + '"><span class="long">' + t.otherLang + '</span><span class="short">' + t.otherShort + '</span></button>' +
    '<button class="tb" id="theme" type="button" aria-label="' + (dark ? t.toLight : t.toDark) + '">' + (dark ? svgI('M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2.5M12 19.5V22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M2 12h2.5M19.5 12H22M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8') : svgI('M20 14.2A8.2 8.2 0 0 1 9.8 4a8.2 8.2 0 1 0 10.2 10.2z')) + '</button>' +
    '<button class="tb burger" id="burger" type="button" aria-controls="links" aria-expanded="false" aria-label="' + t.menu + '">' + svgI('M4 7h16M4 12h16M4 17h16') + '</button></div></div>';
  $('footer').innerHTML = '<div class="wrap"><div class="fr"><div class="fb"><span class="flogo"><img src="assets/logo.png" width="400" height="386" alt="GeoInformatics for Information Systems"></span><p>' + t.addr + '</p></div>' +
    '<div class="fc"><b>' + t.courses + '</b>' + Object.keys(TRACKS).map(function (k) { return '<a href="#/courses/' + k + '">' + TRACKS[k][lang][0] + '</a>'; }).join('') + '</div>' +
    '<div class="fc"><b>' + t.explore + '</b><a href="#/courses">' + t.all + '</a><a href="#/paths">' + t.paths + '</a><a href="' + FORM + '" target="_blank" rel="noopener">' + t.register + '</a></div>' +
    '<div class="fc"><b>' + t.contact + '</b><a href="' + TEL_LINK + '"><bdi dir="ltr">' + TEL + '</bdi></a><a href="mailto:' + MAIL + '"><bdi dir="ltr">' + MAIL + '</bdi></a><a href="https://' + WEB + '"><bdi dir="ltr">' + WEB + '</bdi></a></div></div>' +
    '<p class="fend"><bdi dir="ltr">' + t.company + '</bdi></p></div>';
  $('skip').textContent = t.skip;
  $('lang').onclick = function () { setLang(lang === 'en' ? 'ar' : 'en'); };
  $('theme').onclick = function () { html.dataset.theme = html.dataset.theme === 'dark' ? 'light' : 'dark'; save('theme', html.dataset.theme); shell(); mark(); $('theme').focus(); };
  $('burger').onclick = function () { menu(!$('nav').classList.contains('open')); };
}
function menu(open) { $('nav').classList.toggle('open', open); var b = $('burger'); b.setAttribute('aria-expanded', open); b.setAttribute('aria-label', open ? t.close : t.menu); b.innerHTML = svgI(open ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'); }
function setLang(l) { lang = l; t = T[l]; html.lang = l; html.dir = l === 'ar' ? 'rtl' : 'ltr'; save('lang', l); var y = scrollY; shell(); render(true); scrollTo(0, y); $('lang').focus({ preventScroll: true }); }
function mark() { var p = route()[0] || 'home'; if (p === 'course') p = 'courses'; document.querySelectorAll('[data-nav]').forEach(function (a) { if (a.dataset.nav === p) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }); }

/* ---------- pages ---------- */
function home() {
  var tr = function (k) { var x = TRACKS[k]; return '<section class="tr t-' + k + '"><div class="th"><h3>' + x[lang][0] + '</h3><p>' + x[lang][1] + '</p></div><ul>' + inTrack(k).map(function (c) { return row(c.id); }).join('') + '</ul></section>'; };
  return '<section class="hero"><div class="wrap"><div class="htx"><h1>' + t.heroT + '</h1><p class="lead">' + t.heroP + '</p><div class="acts"><a class="btn" href="#/courses">' + t.browse + '</a><a class="btn o" href="#/paths">' + t.findPath + '</a></div></div>' +
    '<div class="art" aria-hidden="true"><span class="city"></span><svg class="orbit" viewBox="0 0 963 962"><path pathLength="1" class="up" d="M425 345C446 326 510 266 552 231C594 196 643 160 680 134C717 109 749 91 776 79C803 67 824 62 840 61C856 60 865 65 871 72C878 79 878 99 879 104"/>' +
    '<path pathLength="1" class="lo long" d="M530 578C517 590 479 626 453 649C427 672 401 694 375 715C349 736 333 753 297 774C261 795 203 829 160 842C117 855 83 854 40 853C-3 852 -47 846 -100 838C-153 830 -217 812 -280 802C-343 792 -407 780 -480 778C-553 776 -640 783 -720 792C-860 808 -1000 850 -1200 846C-1500 840 -1700 780 -2000 800"/>' +
    '<path pathLength="1" class="lo loop" d="M530 578C511 595 453 650 414 683C375 715 336 747 297 774C258 801 205 831 179 845C153 859 153 856 140 860C127 863 112 868 101 864C90 860 77 846 73 835C69 824 75 809 79 796C82 783 88 770 94 757C100 744 110 727 114 721"/></svg><img class="sat" src="assets/satellite.png" alt="" width="504" height="432"></div></div></section>' +
    '<section class="sec"><div class="wrap">' + head(t.tracksT, t.tracksP) + '<div class="tg"><div>' + tr('gis') + tr('web') + '</div><div>' + tr('rs') + tr('sp') + '</div></div></div></section>' +
    '<section class="sec navy"><div class="wrap"><div class="sh"><h2>' + t.mapT + '</h2><p class="wide">' + t.mapP + '</p><p class="narrow">' + t.mapPm + '</p></div>' + routeMap() + '</div></section>' +
    '<section class="sec mist"><div class="wrap">' + head(t.pathsT, t.pathsP) + '<ul class="pg">' + PATHS.map(function (p, i) { return '<li><a class="pc t-' + p.c + '" href="#/paths/' + (i + 1) + '"><h3>' + p[lang][0] + '</h3><span class="pd">' + p[lang][1] + '</span><b>' + t.rec(p.list.length) + '</b></a></li>'; }).join('') + '</ul></div></section>' +
    '<section class="sec" id="about"><div class="wrap ab"><div class="ap"><h2>' + t.aboutT + '</h2>' + t.aboutP.map(function (p) { return '<p>' + p + '</p>'; }).join('') + '</div><dl class="sl">' + t.services.map(function (s) { return '<div><dt>' + esc(s[0]) + '</dt><dd>' + s[1] + '</dd></div>'; }).join('') + '</dl></div></section>' + cta();
}
function routeMap() {
  /* column, top: the positions of the stops on the 1280 x 610 map. Lines come from each course's "after" list. */
  var pos = { 1: [0, 206], 2: [1, 158], 3: [1, 256], 8: [1, 60], 9: [2, 60], 10: [2, 158], 11: [2, 256], 4: [0, 484], 5: [1, 484], 6: [2, 436], 7: [2, 534] }, d = '';
  var node = function (id) { var c = by(id); return '<a class="nd" href="#/course/' + id + '"' + (pos[id] ? ' style="--c:' + pos[id][0] + ';--y:' + pos[id][1] + 'px"' : '') + '>' + icon(c) + '<span>' + esc(c[lang].short) + '</span></a>'; };
  Object.keys(pos).forEach(function (id) { var a = by(id).after; if (!a.length) return; var p = pos[a[a.length - 1]], q = pos[id], x1 = p[0] * 468 + 344, y1 = p[1] + 38, x2 = q[0] * 468, y2 = q[1] + 38, m = (x1 + x2) / 2; d += 'M' + x1 + ' ' + y1 + 'C' + m + ' ' + y1 + ' ' + m + ' ' + y2 + ' ' + x2 + ' ' + y2; });
  var big = '<div class="map"><svg viewBox="0 0 1280 610" preserveAspectRatio="none" aria-hidden="true"><path d="' + d + '"/></svg>' + [t.map1, t.map2, t.map3].map(function (x, i) { return '<span class="cl" style="--c:' + i + '">' + x + '</span>'; }).join('') + [1, 8, 2, 3, 9, 10, 11, 4, 5, 6, 7].map(node).join('') + '</div>';
  var small = '<div class="maps">' + [1, 2, 4, 5].map(function (p) { var kids = C.filter(function (c) { return c.after[c.after.length - 1] === p; }); return '<div><h3>' + t.after + esc(by(p)[lang].short) + '</h3>' + kids.map(function (c) { return node(c.id).replace(/ style="[^"]*"/, ''); }).join('') + '</div>'; }).join('') + '</div>';
  return big + small;
}
function courses(f) {
  if (!TRACKS[f]) f = '';
  var chips = '<div class="chips" role="group" aria-label="' + t.filter + '">' + [''].concat(Object.keys(TRACKS)).map(function (k) { return '<a class="chip" href="#/courses' + (k ? '/' + k : '') + '"' + (k === f ? ' aria-current="true"' : '') + '>' + (k ? TRACKS[k][lang][0] : t.all) + '</a>'; }).join('') + '</div>';
  return top(t.coursesT, t.coursesP, chips) + '<section class="sec cat"><div class="wrap">' + Object.keys(TRACKS).filter(function (k) { return !f || k === f; }).map(function (k) { var l = inTrack(k); return '<section class="gs t-' + k + '"><h2>' + TRACKS[k][lang][0] + '</h2><p>' + TRACKS[k][lang][1] + '</p><ul class="grid' + (l.length % 2 ? '' : ' two') + '">' + l.map(function (c) { return card(c, 'h3'); }).join('') + '</ul></section>'; }).join('') + '</div></section>' +
    '<section class="cta"><div class="wrap"><div><h2>' + t.helpT + '</h2><p>' + t.helpP + '</p></div><a class="btn" href="#/contact">' + t.helpB + '</a></div></section>';
}
function course(id) {
  var c = by(id); if (!c) return missing();
  var x = c[lang], k = TRACKS[c.track][lang][0], nx, title = t.next;
  nx = C.filter(function (o) { return o.after.indexOf(c.id) > -1; }).sort(function (a, b) { return a.after.length - b.after.length; }).slice(0, 3);
  if (!nx.length) { nx = inTrack(c.track).filter(function (o) { return o !== c; }).slice(0, 3); title = t.more + k; }
  var rel = '<section class="sec mist rel"><div class="wrap"><h2>' + title + '</h2><ul class="grid">' + nx.map(function (o) { return card(o, 'h3'); }).join('') + '</ul></div></section>';
  var hd = '<section class="ph"><div class="wrap dh"><div class="phc"><p class="crumb"><a href="#/courses">' + t.courses + '</a> / <a href="#/courses/' + c.track + '">' + k + '</a></p><h1>' + esc(x.title) + '</h1><p class="lead">' + esc(x.about) + '</p></div><div class="tile">' + icon(c) + '</div></div></section>';
  if (c.comingSoon) return hd + '<section class="sec"><div class="wrap">' + head(t.soon, t.soonP) + '<a class="btn" href="#/contact">' + t.contact + '</a></div></section>' + rel;
  var box = function (a, b) { return b ? '<section class="pj"><h2>' + a + '</h2><p>' + esc(b) + '</p></section>' : ''; };
  var main = (x.outcomes ? '<section><h2>' + t.learn + '</h2><ul class="og">' + x.outcomes.map(function (o) { return '<li>' + svgI('M4 12.5l5.2 5.2L20 7') + '<span>' + esc(o) + '</span></li>'; }).join('') + '</ul></section>' : '') +
    '<section><h2>' + t.content + '</h2><ol class="mods">' + c.modules.map(function (m, i) { return '<li><span class="mn">' + (i + 1) + '</span><div><h3>' + esc(m[lang]) + '</h3>' + (m.topics ? '<p dir="ltr" lang="en">' + esc(m.topics) + '</p>' : '') + '</div></li>'; }).join('') + '</ol></section>' + box(t.audience, x.audience) + box(t.scope, x.scope) + box(t.project, x.project);
  var side = '<aside class="side"><dl><div><dt>' + t.duration + '</dt><dd class="big">' + t.days(c.days) + '</dd><dd>' + t.thours(c.hours) + '</dd></div><div><dt>' + t.prereq + '</dt>' + c.after.map(function (a) { return '<dd><a href="#/course/' + a + '">' + esc(by(a)[lang].title) + '</a></dd>'; }).join('') + (x.needs ? '<dd>' + esc(x.needs) + '</dd>' : '') + '</div>' + (c.tools ? '<div><dt>' + t.tools + '</dt><dd dir="ltr">' + esc(c.tools) + '</dd></div>' : '') + '</dl>' + form(t.regThis) + '<a class="btn o" href="' + WHATSAPP + '?text=' + encodeURIComponent(t.waMsg + x.title) + '" target="_blank" rel="noopener">' + t.whatsapp + ' <bdi dir="ltr">' + TEL + '</bdi><span class="sr"> (' + t.newTab + ')</span></a></aside>';
  return hd + '<div class="wrap body t-' + c.track + '"><div class="main">' + main + '</div>' + side + '</div>' + rel;
}
function paths() { return top(t.pathsT, t.pathsLead) + '<div class="wrap pl">' + PATHS.map(function (p, i) { return '<section class="cp t-' + p.c + '" id="path-' + (i + 1) + '"><div><h2>' + p[lang][0] + '</h2><p>' + p[lang][1] + '</p></div><ul>' + p.list.map(row).join('') + '</ul></section>'; }).join('') + '</div>' + cta(); }
function contact() {
  var f = function (a, b) { return '<div><dt>' + a + '</dt><dd>' + b + '</dd></div>'; };
  return top(t.contactT, t.contactP) + '<div class="wrap body"><div class="main"><section class="pj"><h2>' + t.regT + '</h2><p>' + t.regP + '</p>' + form(t.openForm, 'w') + '</section></div><aside class="side"><dl>' + f(t.phone, '<a class="big" href="' + TEL_LINK + '"><bdi dir="ltr">' + TEL + '</bdi></a>') + f(t.email, '<a href="mailto:' + MAIL + '"><bdi dir="ltr">' + MAIL + '</bdi></a>') + f(t.website, '<a href="https://' + WEB + '"><bdi dir="ltr">' + WEB + '</bdi></a>') + f(t.address, t.addr) + '</dl></aside></div>';
}
function missing() { return top(t.missing, t.missingP, '<div class="acts"><a class="btn" href="#/courses">' + t.browse + '</a></div>'); }

/* ---------- router ---------- */
var OLD = { '#courses': '#/courses', '#paths': '#/paths', '#about': '#/about', '#contact': '#/contact' }; /* links from the previous version of the site */
function route() { return (location.hash.replace(/^#\/?/, '') || '').split('/'); }
var last = null;
function render(keep) {
  if (location.hash === '#main') return;
  if (OLD[location.hash]) { location.replace(OLD[location.hash]); return; }
  var r = route(), p = r[0], m = $('main'), out, name = '';
  if (p === '' || p === 'about') out = home(); else if (p === 'courses') { out = courses(r[1]); name = t.coursesT; } else if (p === 'course') { out = course(r[1]); var c = by(r[1]); name = c ? c[lang].short : ''; } else if (p === 'paths') { out = paths(); name = t.pathsT; } else if (p === 'contact') { out = contact(); name = t.contactT; } else out = missing();
  m.innerHTML = out; document.title = (name ? name + ' | ' : '') + t.site; menu(false); mark();
  if (keep === true) return;
  var target = p === 'about' ? $('about') : p === 'paths' && r[1] ? $('path-' + r[1]) : null;
  if (target) target.scrollIntoView(); else if (!(p === 'courses' && last === 'courses')) scrollTo(0, 0);
  if (last !== null) { if (p === 'courses' && last === 'courses') { var a = m.querySelector('.chip[aria-current]'); if (a) a.focus({ preventScroll: true }); } else m.focus({ preventScroll: true }); }
  last = p;
}
addEventListener('hashchange', render);
addEventListener('keydown', function (e) { if (e.key === 'Escape' && $('nav').classList.contains('open')) { menu(false); $('burger').focus(); } });
$('skip').onclick = function (e) { e.preventDefault(); $('main').focus(); };
shell(); render();
})();
