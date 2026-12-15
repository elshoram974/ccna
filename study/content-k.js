// Unit 5: IP Services, NAT and QoS. Thirteen lessons.
module.exports = ({ P, TIP, L, OL, T, FIG, flow, CODE }) => {
  const DRILL = (question, answer) => P(`✏️ **جرّب:** ${question}`) + `<details><summary>الحل</summary>${P(answer)}</details>`;

  return [
    {
      id: 'k-01', title: 'الدرس 82: مقدمة في NAT و PAT', secs: [
        ['why', 'ليه NAT', P('عناوين `IPv4` ناقصة، فالشبكات الداخلية بتستخدم عناوين **خاصة** (`10.x` و `172.16-31.x` و `192.168.x`) ما تتوجّهش في الإنترنت. الـ `NAT` بيترجم العنوان الخاص لعنوان **عام** وقت الخروج.') +
          FIG(flow(['PC 192.168.1.10', 'Router (NAT)', 'الإنترنت: 203.0.113.5']), 'العنوان بيتبدّل عند الراوتر')],
        ['terms', 'المصطلحات الأربعة', T([['المصطلح', 'معناه'], ['`Inside local`', 'عنوان الجهاز الداخلي الحقيقي (192.168.1.10)'], ['`Inside global`', 'عنوانه كما يظهر للإنترنت (203.0.113.5)'], ['`Outside local`', 'عنوان الهدف كما يظهر جوّا شبكتك'], ['`Outside global`', 'عنوان الهدف الحقيقي']]) +
          TIP('في أغلب الحالات الـ outside local = الـ outside global.')],
        ['types', 'ثلاث أنواع', T([['النوع', 'الفكرة'], ['`Static NAT`', 'عنوان داخلي ↔ عنوان عام ثابت، واحد لواحد'], ['`Dynamic NAT`', 'من pool عناوين عامة، واحد لواحد، أول واحد ياخد'], ['`PAT` (`overload`)', 'عنوان عام واحد لكل الشبكة، بالـ port numbers']]) +
          P('الـ `PAT` هو اللي في كل راوتر بيت.')],
        ['pat', 'PAT بيتفرّق إزاي', P('كذا جهاز بيخرجوا بنفس العنوان العام، فالراوتر بيفرّقهم بـ **رقم الـ port**:') +
          T([['داخلي', 'بعد الترجمة'], ['`192.168.1.10:5000`', '`203.0.113.5:5000`'], ['`192.168.1.11:5000`', '`203.0.113.5:5001`']])],
      ],
      cards: [['NAT بيعمل؟', 'يترجم خاص لعام'], ['PAT؟', 'عنوان عام واحد + ports'], ['Inside local؟', 'العنوان الداخلي الحقيقي'], ['Inside global؟', 'عنوانه عند الإنترنت']],
      quiz: [['PAT بيميّز الأجهزة بـ؟', ['رقم الـ port', 'الـ MAC', 'الـ TTL'], 'نفس IP عام وports مختلفة.'], ['192.168.1.10 هو؟', ['inside local', 'inside global', 'outside global'], 'عنوان الجهاز جوّا.'], ['النوع الأشهر في البيوت؟', ['PAT', 'Static', 'Dynamic'], 'IP عام واحد للكل.']],
    },
    {
      id: 'k-02', title: 'الدرس 83: Static NAT', secs: [
        ['when', 'امتى', P('لما سيرفر داخلي (web مثلًا) لازم **الإنترنت يوصله** على عنوان عام ثابت.')],
        ['cfg', 'الإعداد', CODE('R1(config)# ip nat inside source static 192.168.1.10 203.0.113.10\nR1(config)# interface g0/0\nR1(config-if)# ip nat inside\nR1(config)# interface g0/1\nR1(config-if)# ip nat outside') +
          OL(['اكتب الترجمة: `ip nat inside source static <داخلي> <عام>`.', 'علّم interface الداخل `ip nat inside`.', 'علّم interface الخارج `ip nat outside`.']) +
          TIP('لو نسيت `inside` أو `outside` على الـ interfaces، مفيش ترجمة.')],
        ['verify', 'التأكد', CODE('R1# show ip nat translations\nPro Inside global     Inside local\n--- 203.0.113.10    192.168.1.10\n\nR1# show ip nat statistics') +
          DRILL('عايز السيرفر `10.0.0.5` يظهر كـ `198.51.100.5`. اكتب الأمر.', '`ip nat inside source static 10.0.0.5 198.51.100.5`')],
      ],
      cards: [['أمر static NAT؟', 'ip nat inside source static'], ['علّم الـ interfaces بـ؟', 'ip nat inside / outside'], ['عرض الترجمات؟', 'show ip nat translations']],
      quiz: [['Static NAT بيربط؟', ['واحد لواحد', 'كل لواحد', 'port لـ port'], 'ثابت.'], ['من غير ip nat inside؟', ['مفيش ترجمة', 'بيشتغل', 'ترجمة جزئية'], 'لازم تعلّم الاتنين.'], ['أمر العرض؟', ['show ip nat translations', 'show nat', 'show ip nat route'], 'بيوري الجدول.']],
    },
    {
      id: 'k-03', title: 'الدرس 84: Dynamic NAT', secs: [
        ['idea', 'الفكرة', P('بدل ما تكتب ترجمة لكل جهاز، بتحط **pool** عناوين عامة، والراوتر يدّي كل جهاز داخلي واحد منها لما يطلب.') +
          P('لكن لسه **واحد لواحد**: لو الـ pool خلص، الجهاز اللي بعد كده مش هيخرج.')],
        ['cfg', 'الإعداد', CODE('R1(config)# access-list 1 permit 192.168.1.0 0.0.0.255\nR1(config)# ip nat pool PUB 203.0.113.10 203.0.113.20 netmask 255.255.255.0\nR1(config)# ip nat inside source list 1 pool PUB\nR1(config)# interface g0/0\nR1(config-if)# ip nat inside\nR1(config)# interface g0/1\nR1(config-if)# ip nat outside') +
          T([['الخطوة', 'الأمر'], ['مين يترجم', '`access-list 1 permit ...`'], ['العناوين العامة', '`ip nat pool`'], ['الربط', '`ip nat inside source list 1 pool PUB`']])],
        ['limit', 'الحدود', TIP('الـ pool من 10 عناوين يخدم 10 جهاز بس في نفس الوقت. بعد كده الجهاز رقم 11 يتجاهل. عشان كده PAT أشهر.') +
          DRILL('pool فيه 5 عناوين و 8 أجهزة بتطلب الإنترنت. إيه اللي يحصل؟', '5 أجهزة تترجم، والـ3 الباقيين مش هيخرجوا لحد ما ترجع ترجمة تخلص.')],
      ],
      cards: [['Dynamic NAT بيستخدم؟', 'pool + ACL'], ['أمر الـ pool؟', 'ip nat pool'], ['العيب؟', 'الـ pool بيخلص']],
      quiz: [['الـ ACL في NAT بيحدد؟', ['مين يترجم', 'الـ gateway', 'الـ pool'], 'الأجهزة المسموح لها.'], ['الـ pool خلص؟', ['الجهاز الجديد ما يخرجش', 'يشتغل عادي', 'PAT يشتغل'], 'واحد لواحد.'], ['عشان نستخدم IP واحد للكل؟', ['PAT', 'Static', 'Dynamic'], 'overload.']],
    },
    {
      id: 'k-04', title: 'الدرس 85: PAT على الراوتر', secs: [
        ['cfg', 'الإعداد: IP الـ interface نفسه', CODE('R1(config)# access-list 1 permit 192.168.1.0 0.0.0.255\nR1(config)# ip nat inside source list 1 interface g0/1 overload\nR1(config)# interface g0/0\nR1(config-if)# ip nat inside\nR1(config)# interface g0/1\nR1(config-if)# ip nat outside') +
          P('الكلمة المهمة `overload`: هي اللي بتخلي كل الأجهزة تشارك عنوان واحد.')],
        ['pool', 'إعداد PAT بـ pool صغير', CODE('R1(config)# ip nat pool PUB 203.0.113.10 203.0.113.10 netmask 255.255.255.0\nR1(config)# ip nat inside source list 1 pool PUB overload')],
        ['verify', 'التأكد', CODE('R1# show ip nat translations\nPro Inside global      Inside local\ntcp 203.0.113.5:1024  192.168.1.10:1024\ntcp 203.0.113.5:1025  192.168.1.11:1024') +
          DRILL('إيه الفرق في الأمر بين Dynamic NAT و PAT؟', 'PAT فيه كلمة `overload` في آخر الأمر.')],
      ],
      cards: [['الكلمة اللي تعمل PAT؟', 'overload'], ['PAT بيستخدم؟', 'IP واحد + ports'], ['أمر العرض؟', 'show ip nat translations']],
      quiz: [['PAT = Dynamic NAT +؟', ['overload', 'static', 'helper'], 'كلمة آخر الأمر.'], ['PAT على IP الـ interface؟', ['interface g0/1 overload', 'pool overload', 'static'], 'بيستخدم عنوانه الحالي.'], ['الجدول بيظهر؟', ['IP+port', 'IP بس', 'MAC'], 'الـ port هو الفرق.']],
    },
    {
      id: 'k-05', title: 'الدرس 86: حل مشاكل NAT و PAT', secs: [
        ['check', 'القائمة', T([['افحص', 'السبب الشائع'], ['`inside` / `outside`', 'اتنسى أو اتعكس'], ['الـ ACL', 'مش ماسك شبكة الـ LAN'], ['الـ pool', 'خلص أو الـ mask غلط'], ['الـ routing', 'مفيش route للخارج أو الرجوع'], ['الـ translation', 'اتمسح أو انتهى']])],
        ['cmd', 'الأوامر', CODE('show ip nat translations\nshow ip nat statistics\nclear ip nat translation *\ndebug ip nat') +
          P('الـ `statistics` بيوري `hits` و `misses`. لو الـ misses بتزيد: الراوتر مش لاقي ترجمة.') +
          TIP('لو غيّرت إعداد، امسح الجدول القديم بـ `clear ip nat translation *`.')],
        ['lab', 'تمرين', DRILL('PAT مظبوط بس مفيش إنترنت. أول حاجة تشوفها؟', 'الـ interfaces: `inside` على الـ LAN و `outside` على الـ ISP، وبعدين الـ ACL.')],
      ],
      cards: [['أمر مسح الترجمات؟', 'clear ip nat translation *'], ['Misses بتزيد؟', 'مفيش ترجمة'], ['أول فحص؟', 'inside/outside']],
      quiz: [['أول فحص لـ NAT؟', ['inside/outside', 'الـ DNS', 'الـ MTU'], 'الأكتر نسيانًا.'], ['ACL مش ماسك الشبكة؟', ['مفيش ترجمة', 'ترجمة جزئية', 'PAT'], 'ما بيترجمش.'], ['debug NAT؟', ['debug ip nat', 'debug nat', 'show debug'], 'اقفله بعدها.']],
    },
    {
      id: 'k-06', title: 'الدرس 87: مقدمة في QoS', secs: [
        ['why', 'ليه QoS', P('الشبكة مش بتخدم كل الـ traffic زي بعض. مكالمة صوت لو اتأخّرت تتقطّع، وتحميل ملف لو اتأخّر محدش يحس. الـ `QoS` (`Quality of Service`) بيدّي **أولوية** للـ traffic المهم.')],
        ['metrics', 'المقاييس', T([['المقياس', 'معناه', 'مشكلته'], ['`Bandwidth`', 'السرعة المتاحة', 'زحمة'], ['`Delay`', 'وقت الوصول', 'الصوت بيتأخر'], ['`Jitter`', 'تغيّر الـ delay', 'الصوت بيتقطع'], ['`Loss`', 'ضياع packets', 'ترسل تاني أو تتقطع']])],
        ['voice', 'احتياج الصوت', L(['`Delay` في اتجاه واحد: أقل من 150 ms.', '`Jitter`: أقل من 30 ms.', '`Loss`: أقل من 1%.']) +
          TIP('الصوت حساس للـ delay و jitter، والـ data حساسة للـ loss.')],
        ['tools', 'الأدوات', FIG(flow(['Classification: نعرف نوع الـ traffic', 'Marking: نحط علامة', 'Queueing: نرتّب الدور', 'Policing/Shaping: نحدد السرعة', 'Congestion avoidance: نتفادى الزحمة']), '')],
      ],
      cards: [['QoS؟', 'أولوية للـ traffic المهم'], ['jitter؟', 'تغيّر الـ delay'], ['حد الـ delay للصوت؟', '150 ms'], ['حد الـ loss؟', '1%']],
      quiz: [['الصوت أكتر حاجة بتأثر بـ؟', ['delay و jitter', 'الحجم', 'الـ MAC'], 'لازم ثابت وسريع.'], ['Jitter؟', ['تغيّر الـ delay', 'ضياع', 'سرعة'], 'الفرق بين packets.'], ['QoS بيعمل؟', ['يدّي أولوية', 'يزوّد السرعة', 'يشفّر'], 'ما بيزوّدش bandwidth.']],
    },
    {
      id: 'k-07', title: 'الدرس 88: Classification في QoS', secs: [
        ['what', 'الفكرة', P('قبل ما نديّ أولوية لازم **نعرف** الـ traffic ده إيه. الـ `classification` هي تحديد نوع الـ packet.')],
        ['how', 'بنصنّف بإيه', L(['**ACL**: الـ IP و الـ port.', '**الـ Protocol**: `NBAR` بيعرف التطبيق (مثل RTP, HTTP).', '**الـ Marking** الموجود في الـ packet (`DSCP` / `CoS`).'])],
        ['mqc', 'الإعداد: class-map', CODE('R1(config)# access-list 100 permit udp any any range 16384 32767\nR1(config)# class-map match-all VOICE\nR1(config-cmap)# match access-group 100') +
          TIP('الـ class-map بيصنّف بس. العمل نفسه (marking أو queue) في الـ `policy-map`.')],
        ['lab', 'تمرين', DRILL('إيه الفرق بين الـ classification والـ marking؟', 'الـ classification تعرف نوع الـ traffic، والـ marking تكتب علامة عليه.')],
      ],
      cards: [['Classification؟', 'تحديد نوع الـ traffic'], ['بنصنّف بإيه؟', 'ACL أو NBAR أو الـ marking'], ['class-map؟', 'بيصنّف']],
      quiz: [['class-map بيعمل؟', ['يصنّف', 'يعلّم', 'يقيّد'], 'policy-map هو اللي يتصرف.'], ['NBAR بيعرف؟', ['التطبيق', 'الـ MAC', 'الـ cable'], 'بالفحص العميق.'], ['الـ classification بتيجي؟', ['الأول', 'الآخر', 'في النص'], 'قبل أي إجراء.']],
    },
    {
      id: 'k-08', title: 'الدرس 89: Marking في QoS', secs: [
        ['what', 'الفكرة', P('بعد التصنيف نكتب **علامة** في الـ packet، والأجهزة اللي بعدين يتعاملوا معاها بدون ما يصنّفوا تاني.')],
        ['where', 'الأماكن', T([['العلامة', 'الطبقة', 'الحجم'], ['`CoS`', 'Layer 2 (802.1Q)', '3 bits (0-7)'], ['`IP Precedence`', 'Layer 3', '3 bits'], ['`DSCP`', 'Layer 3', '6 bits (0-63)']])],
        ['cfg', 'الإعداد', CODE('R1(config)# policy-map MARK\nR1(config-pmap)# class VOICE\nR1(config-pmap-c)# set dscp ef\nR1(config)# interface g0/0\nR1(config-if)# service-policy input MARK') +
          OL(['`class-map` يصنّف.', '`policy-map` يحدد العلامة.', '`service-policy` يطبّق على الـ interface، `input` أو `output`.'])],
        ['lab', 'تمرين', DRILL('أنهي علامة بتعدّي الراوتر وأنهي بتفضل في الـ Ethernet بس؟', 'الـ `CoS` في الـ frame وبتتشال عند الراوتر. الـ `DSCP` في الـ IP header فبتفضل.')],
      ],
      cards: [['علامة Layer 2؟', 'CoS'], ['علامة Layer 3؟', 'DSCP / IP Precedence'], ['الأمر؟', 'set dscp'], ['تطبيق؟', 'service-policy']],
      quiz: [['DSCP حجمها؟', ['6 bits', '3 bits', '8 bits'], '0-63.'], ['CoS موجود في؟', ['الـ 802.1Q tag', 'الـ IP header', 'الـ TCP'], 'Layer 2.'], ['الأمر الأخير؟', ['service-policy', 'class-map', 'access-list'], 'يربط على الـ interface.']],
    },
    {
      id: 'k-09', title: 'الدرس 90: قيم IP Precedence و DSCP', secs: [
        ['ipp', 'IP Precedence', P('3 bits فقط، 8 قيم (0-7). الأعلى أهم. `5` للصوت و `6` و `7` للتحكم.')],
        ['dscp', 'DSCP', T([['الرمز', 'القيمة', 'الاستخدام'], ['`Default`', '0', 'best effort'], ['`EF`', '46', 'الصوت'], ['`AF41`', '34', 'فيديو'], ['`AF31`', '26', 'بيانات مهمة'], ['`CS3`', '24', 'signaling']]) +
          TIP('`AF` بصيغة AFxy: الـ x هو الـ class (1-4، الأعلى أفضل)، والـ y هو الـ drop (1-3، الأعلى يتحذف الأول).')],
        ['phb', 'الـ PHB', P('الـ `PHB` (`Per-Hop Behavior`) هو تصرف كل راوتر مع كل علامة. `EF` معناها: عالي الأولوية، قليل الـ delay.')],
        ['lab', 'تمرين', DRILL('أنهي علامة بتتحط على الصوت؟', '`EF` (46).')],
      ],
      cards: [['DSCP للصوت؟', 'EF = 46'], ['AF41؟', 'فيديو'], ['DSCP بيتكتب في؟', '6 bits'], ['القيمة الافتراضية؟', '0']],
      quiz: [['EF قيمتها؟', ['46', '26', '0'], 'للصوت.'], ['AF بتعني؟', ['Assured Forwarding', 'Audio Forward', 'All Frames'], 'تسليم مضمون نسبيًا.'], ['AF43 مقابل AF41؟', ['AF43 يتحذف الأول', 'AF41 يتحذف الأول', 'سواء'], 'الـ drop الأعلى يتحذف قبل.']],
    },
    {
      id: 'k-10', title: 'الدرس 91: Trust Boundary', secs: [
        ['what', 'الفكرة', P('الـ `trust boundary` هي النقطة اللي عندها بنثق في الـ marking اللي جاي من الأجهزة. لو الجهاز مش موثوق، السويتش **يمسح** أو يعيد الـ marking.')],
        ['why', 'ليه', P('لو كل user قدر يعلّم traffic بتاعه بـ `EF`، كله هياخد أولوية الصوت. فالـ marking لازم يتحط (أو يُوثق) **قريب من المصدر**.') +
          FIG(flow(['PC: غير موثوق', 'IP Phone: موثوق', 'Access Switch: حد الثقة', 'Distribution/Core']), 'الثقة تبدأ من السويتش')],
        ['cfg', 'الإعداد', CODE('SW1(config)# mls qos\nSW1(config)# interface fa0/1\nSW1(config-if)# mls qos trust device cisco-phone\nSW1(config-if)# mls qos trust cos') +
          TIP('`trust device cisco-phone` بيثق بس لو CDP لقى تليفون Cisco. غير كده، بيمسح العلامة.')],
      ],
      cards: [['Trust boundary؟', 'من نثق في الـ marking منه'], ['PC عادي؟', 'غير موثوق'], ['IP Phone؟', 'موثوق']],
      quiz: [['إيه الخطر لو وثقنا في كل جهاز؟', ['أي user ياخد أولوية الصوت', 'الشبكة تقع', 'DNS'], 'يخرّب الـ QoS.'], ['الثقة بتبدأ من؟', ['أقرب سويتش للمصدر', 'الـ ISP', 'الـ server'], 'أقرب حد.'], ['أمر الثقة؟', ['mls qos trust', 'qos trust', 'trust dscp'], 'على الـ interface.']],
    },
    {
      id: 'k-11', title: 'الدرس 92: Traffic Policing', secs: [
        ['what', 'الفكرة', P('الـ `policing` بيحدّ الـ traffic عند سرعة معينة (`CIR`). الزيادة: بتتحذف، أو يتغيّر الـ marking بتاعها.') +
          P('مفيش buffering: الزيادة بتتحذف **على طول**. فمفيش delay لكن في loss.')],
        ['tb', 'Token Bucket', P('الراوتر عنده «حاوية» بتتملى بـ tokens بمعدل الـ `CIR`. كل packet بياخد tokens على قد حجمه. لو الحاوية فاضية: الـ packet **يتخالف** (exceed).') +
          T([['الحالة', 'الإجراء'], ['`conform`', 'عدّي'], ['`exceed`', 'اتحذف أو اتغيّر marking'], ['`violate`', 'اتحذف']])],
        ['cfg', 'الإعداد', CODE('R1(config)# policy-map LIMIT\nR1(config-pmap)# class class-default\nR1(config-pmap-c)# police 1000000 conform-action transmit exceed-action drop\nR1(config)# interface g0/0\nR1(config-if)# service-policy input LIMIT') +
          TIP('الـ policing بيستخدمه الـ ISP على الـ ingress غالبًا.')],
      ],
      cards: [['policing؟', 'يحدّ السرعة والزيادة تتحذف'], ['بيعمل buffer؟', 'لأ'], ['CIR؟', 'السرعة المتفق عليها']],
      quiz: [['الزيادة في policing؟', ['تتحذف', 'تتأخر', 'تتشفّر'], 'مفيش buffer.'], ['بيسبب؟', ['loss', 'delay', 'jitter'], 'الحذف.'], ['conform معناها؟', ['داخل الحد', 'فوق الحد', 'محذوف'], 'يعدّي.']],
    },
    {
      id: 'k-12', title: 'الدرس 93: Traffic Shaping', secs: [
        ['what', 'الفكرة', P('الـ `shaping` بيحدّ الـ traffic برضه، لكن الزيادة **بتتخزّن** في buffer وتتبعت بعدين. يعني تأخير بدل حذف.')],
        ['diff', 'الفرق عن Policing', T([['', 'Policing', 'Shaping'], ['الزيادة', 'تتحذف', 'تتخزّن وتتأخر'], ['`delay`', 'مفيش', 'في'], ['الاتجاه', 'input و output', 'output بس'], ['الشكل', 'حاد', 'ناعم']]) +
          TIP('الـ shaping بتعمله **أنت** عشان تتفادى إن الـ ISP يحذف عليك.')],
        ['cfg', 'الإعداد', CODE('R1(config)# policy-map SHAPE\nR1(config-pmap)# class class-default\nR1(config-pmap-c)# shape average 1000000\nR1(config)# interface g0/1\nR1(config-if)# service-policy output SHAPE') +
          DRILL('عندك لينك 1 Gbps و ISP بيدّيك 100 Mbps ويحذف الزيادة. إيه الحل؟', '`shape average 100000000` على الـ output عشان تبعت على قد العقد.')],
      ],
      cards: [['shaping؟', 'يحدّ السرعة وبيخزّن الزيادة'], ['الفرق عن policing؟', 'تأخير مش حذف'], ['الاتجاه؟', 'output بس']],
      quiz: [['الزيادة في shaping؟', ['تتخزّن', 'تتحذف فورًا', 'تتشفّر'], 'في الـ buffer.'], ['shaping بيسبب؟', ['delay', 'loss فوري', 'تشفير'], 'بيخزّن.'], ['بيتطبّق على؟', ['output', 'input', 'الاتنين'], 'بس الـ output.']],
    },
    {
      id: 'k-13', title: 'الدرس 94: WRED وتفادي الزحمة', secs: [
        ['prob', 'المشكلة: Tail Drop', P('لما الـ queue تمتلي، الـ packets الجديدة بتتحذف كلها (`tail drop`). الـ TCP sessions كلها بتتأثر في نفس الوقت وتهدّي، وبعدين تزيد مرة واحدة. بتتكرر الدورة دي: اسمها `TCP global synchronization`.')],
        ['red', 'RED', P('الـ `RED` (`Random Early Detection`) بيحذف packets **عشوائيًا بدري** قبل ما الـ queue تمتلي. فالـ sessions بتهدّي واحدة واحدة.')],
        ['wred', 'WRED', P('الـ `WRED` هو `RED` **بالأولويات**: الـ packets اللي أولويتها أقل (مثلًا `AF43`) بتتحذف قبل الأعلى (`AF41`).') +
          T([['الـ queue', 'التصرف'], ['فاضية تقريبًا', 'مفيش حذف'], ['بتمتلي (فوق `min`)', 'حذف عشوائي، الأقل أولوية الأول'], ['ممتلية (فوق `max`)', 'حذف كل حاجة (tail drop)']]) +
          TIP('الـ WRED بيشتغل مع TCP بس، لأن الـ TCP بيهدّي لما يحس بحذف.')],
        ['lab', 'تمرين', DRILL('إيه اللي بيمنع الـ TCP global synchronization؟', 'الـ `RED` / `WRED`: حذف عشوائي بدري.')],
      ],
      cards: [['tail drop؟', 'حذف كل الجديد لما الـ queue تمتلي'], ['RED؟', 'حذف عشوائي بدري'], ['WRED؟', 'RED بالأولويات']],
      quiz: [['WRED بيحذف الأول؟', ['الأولوية الأقل', 'الأعلى', 'الصوت'], 'يحمي المهم.'], ['global synchronization بتحصل بسبب؟', ['tail drop', 'WRED', 'shaping'], 'كل الـ TCP بتهدّى مرة واحدة.'], ['WRED بيفيد؟', ['TCP', 'UDP', 'ICMP'], 'لأن TCP بيستجيب للحذف.']],
    },
  ];
};
