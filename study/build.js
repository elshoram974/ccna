// Generates the study pages in this folder. Edit the content here, then run: node study/build.js
const fs = require('fs'), path = require('path');
const out = f => path.join(__dirname, f);

const t = s => s.replace(/`(.+?)`/g, '<bdi><code>$1</code></bdi>').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const P = s => `<p>${t(s)}</p>`;
const TIP = s => `<p class="tip">${t(s)}</p>`;
const L = a => `<ul>${a.map(x => `<li>${t(x)}</li>`).join('')}</ul>`;
const OL = a => `<ol>${a.map(x => `<li>${t(x)}</li>`).join('')}</ol>`;
const T = (rows) => `<table><tr>${rows[0].map(c => `<th>${t(c)}</th>`).join('')}</tr>${rows.slice(1).map(r => `<tr>${r.map(c => `<td>${t(c)}</td>`).join('')}</tr>`).join('')}</table>`;
const FIG = (inner, cap) => `<figure>${inner}<figcaption>${cap}</figcaption></figure>`;

// boxes drawn as SVG; every label is one short line
const box = (x, y, w, h, fill, label) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}"/><text x="${x + w / 2}" y="${y + h / 2 + 5}" text-anchor="middle" direction="ltr">${label}</text>`;
const svg = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" role="img">${body}</svg>`;
const flow = steps => svg(360, steps.length * 62 - 18, steps.map((s, i) => box(30, i * 62, 300, 44, '#dbe6ff', s) + (i < steps.length - 1 ? `<path d="M180 ${i * 62 + 46}v12m-5-5 5 6 5-6" stroke="#2954d8" stroke-width="2" fill="none"/>` : '')).join(''));
const stack = svg(360, 7 * 46, [['7 Application', '#ffd6a5'], ['6 Presentation', '#ffd6a5'], ['5 Session', '#ffd6a5'], ['4 Transport', '#a8ecc0'], ['3 Network', '#bfe3ff'], ['2 Data Link', '#d9ccff'], ['1 Physical', '#ffc9c4']]
  .map(([l, c], i) => box(30, i * 46, 300, 40, c, l)).join(''));
const C = { data: '#ffd6a5', l4: '#a8ecc0', l3: '#bfe3ff', l2: '#d9ccff' };
const wrap = svg(360, 250, [
  ['Data', [[250, 100, C.data, 'Data']]],
  ['Segment', [[180, 70, C.l4, 'TCP'], [250, 100, C.data, 'Data']]],
  ['Packet', [[110, 70, C.l3, 'IP'], [180, 70, C.l4, 'TCP'], [250, 100, C.data, 'Data']]],
  ['Frame', [[40, 70, C.l2, 'MAC'], [110, 70, C.l3, 'IP'], [180, 70, C.l4, 'TCP'], [250, 60, C.data, 'Data'], [310, 40, C.l2, 'FCS']]],
].map(([name, parts], row) => parts.map(([x, w, c, l]) => box(x, row * 50, w - 2, 38, c, l)).join('') + `<text x="4" y="${row * 50 + 24}" direction="ltr" style="fill:#2954d8;font-weight:700;font-size:11px">${name}</text>`).join('') +
  box(40, 205, 310, 38, '#ffc9c4', 'Bits: 010110100101...'));

const CODE = s => `<pre dir="ltr">${s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</pre>`;
const IMG = (f, cap) => FIG(`<img src="../images/web/${f}" alt="${cap}" loading="lazy">`, cap);
const helpers = { P, TIP, L, OL, T, FIG, flow, IMG, CODE };
const pages = [
  {
    id: '01-1', title: 'الدرس 1 — حصة 1: يعني إيه شبكة وليه محتاجين نموذج', secs: [
      ['net', 'الشبكة', P('**الشبكة** (`Network`) جهازين أو أكتر متوصلين ببعض عشان يبعتوا لبعض بيانات. موبايلك على واي فاي البيت جزء من شبكة.') +
        FIG(flow(['your phone', 'Wi-Fi router', 'Internet', 'web server']), 'رحلة طلبك لما تفتح موقع') +
        L(['**Host**: أي جهاز بيبعت أو يستقبل (موبايل، لابتوب، سيرفر).', '**Server**: جهاز بيقدم خدمة، زي موقع.', '**Client**: اللي بيطلب الخدمة، زي المتصفح.'])],
      ['proto', 'البروتوكول', P('**البروتوكول** (`Protocol`) قواعد متفق عليها للكلام. زي ما المكالمة بتبدأ بـ «ألو»، والتاني يرد، وبعدين الكلام.') +
        P('من غير قواعد واحدة، جهاز بيبعت بطريقة والتاني مستني طريقة تانية، فمحدش يفهم حد.') +
        T([['بروتوكول', 'شغلته'], ['`HTTP`', 'طلب صفحات الويب'], ['`TCP`', 'توصيل مضمون'], ['`IP`', 'عنوان كل جهاز وتوصيل بين الشبكات'], ['`Ethernet`', 'التوصيل داخل الشبكة المحلية بالكابل']]) +
        TIP('مش مطلوب تحفظهم دلوقتي. هيتكرروا معاك.')],
      ['osi', 'المشكلة وحلها: OSI', P('زمان كل شركة (`Vendor`، زي Cisco أو IBM) كانت بتعمل شبكتها بطريقتها. جهاز شركة ما يشتغلش مع جهاز شركة تانية.') +
        P('الحل: تقسيم شغل الشبكة لـ **7 طبقات**، وكل طبقة ليها وظيفة واحدة. منظمة `ISO` طلّعت النموذج ده سنة 1984 واسمه **OSI Model**.') +
        P('**مثال الجواب:** إنت بتكتب الرسالة، وحد يحطها في ظرف، وحد يكتب العنوان، وحد يشيلها. كل واحد شغلته واحدة، ولو غيرنا العربية اللي بتشيل الظرف، الرسالة نفسها ما تتغيرش.') +
        L(['**فايدته 1:** أجهزة من شركات مختلفة تشتغل مع بعض.', '**فايدته 2:** لو في عطل، تدور طبقة طبقة. الكابل؟ العنوان؟ البرنامج؟']) +
        TIP('OSI **نموذج للفهم**. اللي شغال فعلًا على الإنترنت اسمه `TCP/IP`، وهتشوف الفرق في الحصة 2.')],
    ],
    cards: [['يعني إيه Protocol؟', 'قواعد متفق عليها عشان الأجهزة تتكلم'], ['يعني إيه Vendor؟', 'الشركة المصنّعة'], ['مين طلّع OSI وإمتى؟', 'ISO سنة 1984'], ['فرق Client و Server؟', 'Client بيطلب، Server بيقدّم'], ['ليه طبقات؟', 'عشان التوافق وسهولة حل الأعطال']],
    quiz: [['الجهاز اللي بيقدم الخدمة اسمه؟', ['Server', 'Client', 'Protocol'], 'السيرفر بيرد على طلبات الـ Clients.'], ['كان إيه سبب ظهور OSI؟', ['أجهزة الشركات ما كانتش بتشتغل مع بعض', 'الإنترنت كان غالي', 'الكابلات كانت قصيرة'], 'كل شركة كانت بطريقتها.']],
  },
  {
    id: '01-2', title: 'الدرس 1 — حصة 2: الطبقات السبعة', secs: [
      ['seven', 'شكلها', P('رقم 1 تحت (السلك والإشارة)، ورقم 7 فوق (البرنامج اللي قدامك).') + FIG(stack, 'الطبقات من فوق لتحت')],
      ['low', 'الأربع اللي تحت: توصيل البيانات', T([['الطبقة', 'سؤالها', 'أمثلة'], ['1 `Physical`', 'الإشارة هتمشي إزاي؟', 'كابل، ضوء، موجة واي فاي، `Hub`'], ['2 `Data Link`', 'مين الجهاز اللي جنبي؟', '`MAC address`، `Ethernet`، `Switch`'], ['3 `Network`', 'الجهاز فين في العالم؟ أنهي طريق؟', '`IP address`، `Router`'], ['4 `Transport`', 'أنهي برنامج؟ ومضمون ولا سريع؟', '`TCP`، `UDP`، `Port`']]) +
        L(['**MAC address**: رقم كارت الشبكة. بيُستخدم داخل الشبكة المحلية بس.', '**IP address**: عنوان الجهاز على الشبكة، زي `192.168.1.10`. بيوصّلك لشبكة تانية.', '**Port**: رقم يحدد البرنامج على الجهاز. الويب `80`، والويب المشفر `443`.', '**TCP**: يتأكد إن كله وصل. **UDP**: يبعت بسرعة من غير تأكيد.']) +
        TIP('تشبيه: `IP` عنوان العمارة، و `Port` رقم الشقة.')],
      ['up', 'التلاتة اللي فوق: البرامج', T([['الطبقة', 'شغلتها', 'مثال'], ['5 `Session`', 'تفتح المحادثة وتقفلها وتفصل كل واحدة عن التانية', 'فاتح موقعين، ردود كل واحد ما تتلخبطش'], ['6 `Presentation`', 'شكل البيانات: ترميز، ضغط، تشفير', 'صورة `JPEG`، ترميز حروف `ASCII` أو `EBCDIC`'], ['7 `Application`', 'الخدمة اللي البرنامج بيطلبها من الشبكة', '`HTTP`، إيميل، `FTP`']]) +
        TIP('`Application` مش معناها Chrome نفسه. معناها البروتوكول اللي Chrome بيستخدمه، زي `HTTP`.')],
      ['memo', 'طريقة الحفظ', P('من فوق لتحت (7 إلى 1):') + P('<bdi><b>All People Seem To Need Data Processing</b></bdi>') + P('من تحت لفوق (1 إلى 7):') + P('<bdi><b>Please Do Not Throw Sausage Pizza Away</b></bdi>')],
      ['tcpip', 'المقارنة بـ TCP/IP', T([['OSI', 'TCP/IP'], ['7 و 6 و 5', '`Application`'], ['4 Transport', '`Transport`'], ['3 Network', '`Internet`'], ['2 و 1', '`Network Access`']]) + P('`TCP/IP` أربع طبقات بس، وده اللي الأجهزة شغالة بيه. وفي الشغل الناس بتتكلم بأرقام OSI: «مشكلة Layer 1» يعني كابل أو إشارة.')],
    ],
    cards: [['الطبقة 1؟', 'Physical: الإشارة والكابل'], ['الطبقة 2؟', 'Data Link: MAC و Switch'], ['الطبقة 3؟', 'Network: IP و Router'], ['الطبقة 4؟', 'Transport: TCP و UDP و Ports'], ['الطبقة 5؟', 'Session: فتح وقفل المحادثة'], ['الطبقة 6؟', 'Presentation: ترميز وضغط وتشفير'], ['الطبقة 7؟', 'Application: HTTP وأخواتها'], ['Port الويب العادي والمشفر؟', '80 و 443'], ['طبقات TCP/IP؟', 'Application, Transport, Internet, Network Access']],
    quiz: [['الـ Router بيشتغل أساسًا في طبقة؟', ['Network', 'Data Link', 'Physical'], 'بيقرا عنوان IP.'], ['الـ Switch بيقرا؟', ['MAC address', 'IP address', 'Port'], 'طبقة 2.'], ['الكابل مقطوع، دي مشكلة في؟', ['Layer 1', 'Layer 3', 'Layer 7'], 'Physical.'], ['مين بيتأكد إن البيانات وصلت كلها؟', ['TCP', 'UDP', 'IP'], 'TCP بيعيد اللي ضاع.']],
  },
  {
    id: '01-3', title: 'الدرس 1 — حصة 3: رحلة البيانات و Wireshark', secs: [
      ['enc', 'التغليف (Encapsulation)', P('وأنت بتبعت، البيانات بتنزل من 7 لـ 1، وكل طبقة **بتغلّفها** بمعلومات بتاعتها اسمها `Header`. زي ظرف جوه ظرف.') +
        FIG(wrap, 'كل صف بيزود غلاف على اللي فوقه') +
        T([['الاسم (PDU)', 'الطبقة', 'اتزود عليه'], ['`Data`', '7 و 6 و 5', 'الطلب نفسه'], ['`Segment` (ومع UDP اسمه `Datagram`)', '4', 'Ports'], ['`Packet`', '3', 'عناوين IP'], ['`Frame`', '2', 'عناوين MAC، وفي الآخر `FCS` لكشف الأخطاء'], ['`Bits`', '1', 'أصفار وآحاد على السلك']]) +
        P('`PDU` = اسم الوحدة في كل طبقة. عند المستقبل العكس: من 1 لـ 7، وكل طبقة تشيل غلافها. اسمه **De-encapsulation**.')],
      ['web', 'مثال: بتفتح موقع', OL(['المتصفح يعمل طلب `HTTP` (طبقة 7).', '`TCP` يحط Port المصدر (رقم عشوائي) و Port الوجهة `80`.', '`IP` يحط عنوانك وعنوان السيرفر.', '`Ethernet` يحط MAC بتاعك و MAC **الراوتر** (مش السيرفر).', 'يتحول لإشارة ويمشي.', 'الراوتر يشيل الـ Frame، يقرا الـ IP، ويعمل Frame جديد للخطوة اللي بعدها.']) +
        TIP('أهم نقطة: **عناوين IP بتفضل طول الرحلة** (من غير NAT)، و**عناوين MAC بتتغير في كل خطوة**.')],
      ['shark', 'شوفها بعينك في Wireshark', FIG('<img src="../images/lesson01/img_6.jpg" alt="Wireshark HTTP capture">', 'كل سطر في النص التحتاني طبقة') +
        T([['السطر في الصورة', 'الطبقة', 'اللي تقراه'], ['`Frame 39684`', '1', '908 بايت'], ['`Ethernet II`', '2', 'MAC المصدر والوجهة'], ['`Internet Protocol`', '3', 'من `10.56.100.1` لـ `72.163.4.161`'], ['`Transmission Control Protocol`', '4', 'من Port `60522` لـ `80`'], ['`Hypertext Transfer Protocol`', '7', '`GET /` يعني هات الصفحة الرئيسية']])],
      ['lab', 'تمرين: اعملها بنفسك', OL(['نزّل Wireshark من `wireshark.org` على اللابتوب.', 'افتحه واضغط ضغطتين على `Wi-Fi`.', 'في المتصفح اكتب `http://neverssl.com` (موقع من غير تشفير).', 'في خانة الفلتر فوق اكتب `http` واضغط Enter.', 'اضغط على سطر `GET`.', 'افتح السهم جنب كل سطر تحت، واكتب في الملاحظة: MAC المصدر، IP الوجهة، Port الوجهة.', 'اضغط المربع الأحمر عشان توقف.']) +
        P('**تتأكد إنك صح:** Port الوجهة `80`، و MAC الوجهة هو الراوتر بتاعك.') +
        TIP('اعمل capture على شبكتك إنت بس.')],
    ],
    cards: [['اسم الـ PDU في طبقة 4؟', 'Segment'], ['في طبقة 3؟', 'Packet'], ['في طبقة 2؟', 'Frame'], ['في طبقة 1؟', 'Bits'], ['يعني إيه Encapsulation؟', 'كل طبقة تضيف Header وإنت نازل'], ['إيه اللي بيتغير في كل خطوة؟', 'عناوين MAC'], ['إيه في آخر الـ Frame؟', 'FCS لكشف الأخطاء']],
    quiz: [['الترتيب الصح وإنت بتبعت؟', ['Data ثم Segment ثم Packet ثم Frame ثم Bits', 'Bits ثم Frame ثم Packet', 'Data ثم Packet ثم Segment'], 'من 7 لـ 1.'], ['MAC الوجهة وإنت بتفتح موقع برا شبكتك؟', ['MAC الراوتر', 'MAC السيرفر', 'MAC بتاعك'], 'MAC محلي، والراوتر أول خطوة.'], ['عناوين IP بتتحط في طبقة؟', ['3', '2', '4'], 'Network.']],
  },
];

if (fs.existsSync(out('content-0.js'))) pages.unshift(...require('./content-0.js')(helpers)); // Introduction comes first
for (const x of 'abcdefghijklmnopqrstuvwxyz') if (fs.existsSync(out('content-' + x + '.js'))) pages.push(...require('./content-' + x + '.js')(helpers));
// first page of each chapter (PDF folder): 'unit: chapter'. Chapter names match course.json.
const units = { '00-1': 'الوحدة 1: Introduction', '01-1': 'الوحدة 2: Network Fundamentals', 'u3-01': 'الوحدة 3: LAN', 'v-01': 'الوحدة 3: VLANs and Trunks', 's-01a': 'الوحدة 3: Spanning-Tree', 'w-01a': 'الوحدة 3: Wireless', 'g-01': 'الوحدة 4: Introduction', 'g-05': 'الوحدة 4: IPv4 Subnetting', 'h-01': 'الوحدة 4: Routing', 'i-01': 'الوحدة 4: OSPF', 'j-01': 'الوحدة 4: Gateway Redundancy', 'j-02': 'الوحدة 5: DHCP', 'j-06': 'الوحدة 5: SNMP', 'k-01': 'الوحدة 5: NAT', 'k-06': 'الوحدة 5: Quality of Service (QoS)', 'l-01': 'الوحدة 6: IPv6', 'm-01': 'الوحدة 7: Access Lists', 'm-06': 'الوحدة 7: AAA, Layer 2 security and VPN', 'n-01': 'الوحدة 8: Network Management', 'o-01': 'الوحدة 9: Network Design', 'o-03': 'الوحدة 10: Automation and Programmability', 'o-10': 'الوحدة 11: Cloud Computing' };
const exams = [...require('./content-exams.js'), ...require('./content-exams-2.js')];

const shell = (page, title, body, extra = '') => `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>${title}</title>
<link rel="stylesheet" href="study.css">
</head>
<body data-page="${page}">
<header><div class="row" id="tools"><a href="index.html">📚 CCNA</a></div><div id="progress"></div></header>
<main>
${body}
</main>
${extra}<script src="terms.js"></script>
<script src="study.js"></script>
</body>
</html>
`;

// English text, keyed by page or exam id; pages without it stay Arabic only
const en = Object.assign({}, ...'0abcdefghijklmnopqrstuvwxyz'.split('').filter(x => fs.existsSync(out('en-' + x + '.js'))).map(x => require('./en-' + x + '.js')({ ...helpers, stack, wrap })));
// the 'in simple words' box goes first in every lesson that has one
const simple = Object.assign({}, require('./simple-old.js'), fs.existsSync(out('simple.js')) ? require('./simple.js') : {});
for (const p of pages) if (simple[p.id]) { p.secs.unshift(['simple', '🧸 بالبسيط', P(simple[p.id][0])]); if (en[p.id]) en[p.id].secs.simple = ['🧸 In simple words', P(simple[p.id][1])]; }
for (const p of pages) if (en[p.id]) for (const [id] of p.secs) if (!en[p.id].secs[id]) throw new Error('no English for ' + p.id + '#' + id);
const two = (tag, a, b) => b ? `<${tag} class="ar">${a}</${tag}><${tag} class="en" dir="ltr">${b}</${tag}>` : a;
const quizHtml = list => list.map(([q, o, why]) => `<div class="quiz"><p><b>${q}</b></p>${o.map(x => `<button type="button">${x}</button>`).join('')}<p class="why" hidden>✅ ${why}</p></div>`).join('');

// one linear reading order: each exam sits right after its last lesson, so prev/next crosses units
const course = require('./course.json');
const unitNames = {};
for (const u of course) unitNames[u.n] = u.name;
const seq = [];
let unit, topic;
for (const p of pages) {
  if (units[p.id]) { const [u, t] = units[p.id].split(': '); unit = +u.replace(/\D/g, ''); topic = t; }
  seq.push({ id: p.id, title: p.title, unit, topic, page: p });
  for (const e of exams.filter(e => e.after === p.id)) seq.push({ id: e.id, title: e.title, unit, topic, exam: e });
}
if (seq.filter(s => s.exam).length !== exams.length) throw new Error('an exam points to a missing page');
const short = s => (s.exam ? '📝 ' : '') + s.title;
const nav = i => {
  const a = seq[i - 1], n = seq[i + 1];
  return `<nav class="pages">${a ? `<a class="prev" href="${a.id}.html"><small>→ السابق</small><span>${short(a)}</span></a>` : '<span></span>'}${n ? `<a class="next" href="${n.id}.html"><small>التالي ←</small><span>${short(n)}</span></a>` : '<a class="next" href="index.html"><small>خلصت المتاح</small><span>الفهرس</span></a>'}</nav>`;
};
const crumb = s => `<p class="crumb nohl"><a href="index.html#u${s.unit}">📚 الفهرس</a> ‹ الوحدة ${s.unit}: <bdi>${unitNames[s.unit]}</bdi>${s.topic === unitNames[s.unit] ? '' : ` ‹ <bdi>${s.topic}</bdi>`}</p>`;

seq.forEach((s, i) => {
  if (s.page) {
    const p = s.page, e = en[p.id];
    const body = `${crumb(s)}<h1>${two('span', p.title, e && e.title)}</h1>
<p class="hint nohl">ظلّل أي جملة بإنك تحددها وتختار لون. تحت كل جزء مكان لملاحظتك.</p>
${p.secs.map(([id, h, html]) => `<section data-sec="${id}" id="${id}"><h2>${two('span', h, e && e.secs[id][0])}</h2>${two('div', html, e && e.secs[id][1])}</section>`).join('\n')}
<div class="box"><h2>🃏 كروت المراجعة</h2><div id="cards"></div></div>
<div class="box nohl"><h2>🧠 اختبر نفسك</h2>${two('div', quizHtml(p.quiz), e && quizHtml(e.quiz))}</div>
${nav(i)}`;
    fs.writeFileSync(out(p.id + '.html'), shell(p.id, p.title, body, `<script>window.CARDS=${JSON.stringify(p.cards)}${e ? ';window.CARDS_EN=' + JSON.stringify(e.cards) : ''}</script>\n`));
  } else {
    const e = s.exam, t = en[e.id];
    const eq = t && t.q.trim().split('\n').map(l => { const [q, ...o] = l.split('|').map(x => x.trim()); return [q, o]; });
    fs.writeFileSync(out(e.id + '.html'), shell(e.id, e.title, `${crumb(s)}<h1>${two('span', e.title, t && t.title)}</h1>
<div class="box nohl"><p id="best"></p><div id="exam"></div></div>
<div class="box nohl"><h2>💻 سؤال عملي</h2>${two('div', `<p>${e.task}</p><details><summary>اعرض الحل بعد ما تحاول</summary><p>${e.answer.replace(/>/g, '&gt;')}</p></details>`, t && `<p>${t.task}</p><details><summary>Show the answer after you try</summary><p>${t.answer.replace(/>/g, '&gt;')}</p></details>`)}</div>
${nav(i)}`, `<script>window.EXAM=${JSON.stringify(e.q)}${eq ? ';window.EXAM_EN=' + JSON.stringify(eq) : ''}</script>\n`));
  }
});

// index: every unit of the course in order. Unit > chapter (a PDF folder, expandable) > lesson > our parts.
// The PDF lessons of a chapter are in teaching order, so the n-th lesson we wrote is the n-th PDF.
const esc = x => x.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const row = s => s.exam
  ? `<a class="row exam" href="${s.id}.html"><i></i><span>📝 ${s.title}</span><small data-best="${s.id}"></small></a>`
  : `<a class="row" href="${s.id}.html" data-count="${s.id}" data-total="${s.page.secs.length}"><i></i><span>${s.title}</span><small></small></a>`;
const lessonNo = s => { const m = s.page && s.page.title.match(/^الدرس (\d+)/); return m ? +m[1] : null; };
const partRow = s => row({ ...s, title: s.title.replace(/^الدرس \d+ — /, '') });
const chapterBox = (u, ch) => {
  const mine = seq.filter(s => s.unit === u.n && s.topic === ch.name);
  // group the pages by lesson number; exams stay where they are
  const parts = [];
  for (const s of mine) {
    const no = lessonNo(s), last = parts[parts.length - 1];
    if (no !== null && last && last.no === no) last.items.push(s); else parts.push({ no, items: [s], exam: !!s.exam });
  }
  const lessons = parts.filter(p => !p.exam);
  let html = '', k = 0;
  for (const p of parts) {
    if (p.exam) { html += row(p.items[0]); continue; }
    k++;
    html += p.items.length > 1 ? `<div class="lesson"><h4>الدرس ${p.no}</h4>${p.items.map(partRow).join('')}</div>` : row(p.items[0]);
  }
  const rest = ch.pdfs.slice(k);
  html += rest.map(x => `<p class="row soon"><i></i><span><bdi>${esc(x)}</bdi></span><small>قريباً</small></p>`).join('');
  const ready = mine.filter(s => s.page).length;
  return { html, ready, total: ready + rest.length, lessons: lessons.length, pdfs: ch.pdfs.length };
};
const unitBox = n => {
  const u = course.find(x => x.n === n);
  const single = u.chapters.length === 1;
  let html = '', ready = 0, total = 0;
  for (const ch of u.chapters) {
    const c = chapterBox(u, ch);
    ready += c.ready; total += c.pdfs;
    if (single) html += c.html;
    else html += `<details class="chapter${c.ready ? '' : ' empty'}"><summary><span><bdi>${esc(ch.name)}</bdi></span><small${c.ready ? ' data-unit' : ''}>${c.ready ? '' : c.pdfs + ' دروس: قريباً'}</small></summary>${c.html}</details>`;
  }
  const lessonsDone = u.chapters.reduce((a, ch) => a + chapterBox(u, ch).lessons, 0);
  return `<details class="unit${ready ? '' : ' empty'}" id="u${n}"><summary><b>${n}</b><span><bdi>${unitNames[n]}</bdi><small${ready ? ' data-unit' : ''}>${ready ? '' : 'قريباً'}</small></span></summary><p class="lcount nohl">${lessonsDone} من ${total} درس جاهز</p>${html}</details>`;
};
const numbers = course.map(u => u.n);
fs.writeFileSync(out('index.html'), shell('index', 'مذاكرة CCNA', `<h1>مذاكرة CCNA</h1>
<div class="box nohl" id="start"><p id="overall"></p><div class="meter"><div></div></div><a id="resume" class="go" href="${seq[0].id}.html">▶ ابدأ من أول درس</a></div>
<input id="search" type="search" placeholder="🔍 دوّر على درس... مثلًا VLAN أو subnet" aria-label="بحث في الدروس">
<p id="nothing" hidden>مفيش درس بالاسم ده.</p>
<div class="nohl">
${numbers.map(unitBox).join('\n')}
</div>
<details class="box nohl" id="notebook"><summary>📒 مذكرتي: التظليل والملاحظات</summary></details>
<p class="nohl"><a href="../old/index.html">النسخة القديمة من دروس الوحدة 2</a></p>`));
console.log('built', pages.length, 'pages', exams.length, 'exams');
