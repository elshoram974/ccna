// Lessons 7 to 11
module.exports = ({ P, TIP, L, OL, T, FIG, flow, IMG, CODE }) => {
  const shot = (n, f, cap) => FIG(`<img src="../images/lesson${n}/${f}" alt="${cap}" loading="lazy">`, cap);
  return [
  {
    id: '07-1', title: 'الدرس 7 — حصة 1: Window و Slow Start و RED', secs: [
      ['win', 'Windowing', P('`TCP` بيتابع كل byte اتبعت. المستقبل لازم يبعت `ACK`، ولو متأخرش المرسل بيعيد الإرسال.') +
        P('المرسل بيبعت مجموعة `segments` مرة واحدة من غير ما يستنى `ACK` لكل واحد. حجم المجموعة المسموح = **Window size**. المستقبل عنده `Receive buffer` بيخزن فيه لحد ما التطبيق يقرا، وبيعلن المساحة الفاضية.') +
        T([['Host 1 يبعت', 'Host 2 يرد'], ['Segment 1', '`ACK 2`'], ['Segments 2, 3', '`ACK 4`'], ['Segments 4, 5, 6, 7', '`ACK 8`']]) +
        TIP('البداية صغيرة، وكل نجاح الـ window بيكبر.')],
      ['slow', 'الزحمة و Slow Start', P('**Congestion** = الـ interface جاله أكتر من طاقته، الطوابير (`Queues`) تتملي، والحزم تقع.') +
        P('فيه نافذتين: نافذة المستقبل (`rwnd`)، ونافذة الزحمة (`cwnd`) عند المرسل. المرسل بيلتزم **بالأصغر**.') +
        OL(['**Slow Start**: الـ window بتتضاعف كل دورة: 1، 2، 4، 8 (أسي).', 'حصل فقد: ترجع **1 segment**.', 'تتضاعف تاني لحد **نص** الحجم اللي حصل عنده الفقد.', 'بعدها تزيد **واحد واحد** (خطي).'])],
      ['gs', 'Global Synchronization', P('لما الطابور يتملي، **كل** الاتصالات تفقد حزم في نفس اللحظة، فكلها تصغّر مع بعض، وبعدين تكبر مع بعض، وتتملي تاني. النتيجة: متوسط استخدام الخط قليل.') +
        shot('07', 'img_4.jpg', 'كل الاتصالات بتقع مع بعض')],
      ['red', 'الحل: RED و WRED', P('`RED` (`Random Early Detection`) بيرمي حزم **عشوائية بدري** قبل ما الطابور يتملي، فالاتصالات تبطّأ واحدة واحدة.') +
        L(['**Tail drop**: الطابور اتملى فكل الجديد يترمي. ده سبب المزامنة.', '**WRED**: زي RED بس بيرمي الأقل أولوية الأول (حسب `TOS`).']) + shot('07', 'img_5.jpg', 'مع RED المتوسط أعلى بكتير')],
    ],
    cards: [['Slow Start بيكبر إزاي؟', 'أسي لحد الحد، وبعده خطي'], ['Global Synchronization؟', 'كل الاتصالات تصغّر وتكبر مع بعض'], ['RED؟', 'رمي عشوائي بدري قبل امتلاء الطابور'], ['WRED؟', 'RED حسب الأولوية'], ['rwnd و cwnd؟', 'المرسل ياخد الأصغر']],
    quiz: [['بعد فقد حزمة في Slow Start الـ window؟', ['ترجع 1 segment', 'تتضاعف', 'تفضل زي ما هي'], ''], ['مين بيمنع Global Synchronization؟', ['RED', 'ARP', 'TTL'], '']],
  },
  {
    id: '07-2', title: 'الدرس 7 — حصة 2: Window Scaling في Wireshark', secs: [
      ['setup', 'التجربة', P('PC سريع `10.56.100.1` (Gigabit) بينسخ ملف كبير بـ `SSH` لـ Raspberry Pi `10.56.100.164` (FastEthernet وإمكانيات قليلة).') + shot('07', 'img_7.jpg', 'التوصيل')],
      ['scale', 'Scaling Factor', P('حقل `Window` 16 bit، أقصاه **65535** byte. عشان نكبّر، بنتفق في الـ `SYN` و `SYN, ACK` على **Window Scale** (معامل ضرب).') +
        P('في `SYN, ACK` الـ Pi طلب window `29200`. الـ PC أعلن `8388480` بالمعامل، بس ده مش مهم هنا لأن البيانات رايحة للـ Pi.') + shot('07', 'img_10.jpg', 'SYN, ACK وخيار Window Scale')],
      ['story', 'اللي حصل بالوقت', shot('07', 'img_9.jpg', 'IO Graph: window مع الوقت') +
        T([['الوقت', 'الحدث'], ['ثانية 6', 'النقل بدأ، والـ window كبرت بسرعة (وصلت `132,480`)'], ['ثانية 10', 'نزلت: الـ Pi مش ملاحق، وأعلن `26752`'], ['', 'الـ PC بعت 18 segment × 1460 + واحد 472 = 26752، وظهر `TCP Window Full`'], ['ثانية 30', 'الـ Pi بعت `Window = 0` (`ZeroWindow`): وقف'], ['بعدها', '`TCP Window Update`: window `25600`، والنقل كمل']]) +
        shot('07', 'img_11.jpg', 'window بتكبر') + shot('07', 'img_12.jpg', 'TCP Window Full') + shot('07', 'img_13.jpg', 'ZeroWindow') + shot('07', 'img_14.jpg', 'Window Update')],
      ['udp', 'UDP مفيهوش window', P('`UDP` مبيبطّأش. وقت الزحمة `TCP` يقلل و `UDP` لأ، فـ UDP ياخد الخط و TCP يجوع (**Starvation**). عشان كده ساعات بنحدد سرعة UDP.') +
        P('**تمرين:** انسخ ملف على شبكتك، وارسم `Statistics > I/O Graphs`، وفلتر `tcp.analysis.zero_window`.')],
    ],
    cards: [['أقصى window من غير scaling؟', '65535 byte'], ['Window Scale بيتفق عليه إمتى؟', 'في الـ handshake'], ['ZeroWindow؟', 'المستقبل بيقول وقّف'], ['TCP Starvation؟', 'UDP ياخد الخط لأنه مبيبطأش']],
    quiz: [['26752 = كام segment بـ 1460 والباقي؟', ['18 و 472', '17 و 1460', '19 و 0'], '18×1460=26280.'], ['المستقبل بعت Window = 0، المرسل؟', ['يوقف مؤقتًا', 'يقفل الاتصال', 'يبعت أسرع'], '']],
  },
  {
    id: '08-1', title: 'الدرس 8 — حصة 1: ICMP و Ping', secs: [
      ['what', 'ICMP', P('`ICMP` (`Internet Control Message Protocol`, `RFC 792`) للتشخيص والإبلاغ عن الأخطاء: «الجهاز مش موجود»، «الخدمة مش متاحة».') +
        L(['بيتحط جوه `IP packet`، ومع ذلك بيتحسب **طبقة 3** مش 4.', 'السبب: هو بيخدم IP نفسه، ومبينقلش بيانات مستخدم.']) +
        TIP('زي إشعار البريد: «العنوان غلط». مش بينقل جوابك، بيبلغك بالمشكلة.')],
      ['hdr', 'الـ Header: 8 byte', T([['الحقل', 'الحجم', 'دوره'], ['`Type`', '8 bit', 'نوع الرسالة'], ['`Code`', '8 bit', 'تفاصيل أكتر عن النوع'], ['`Checksum`', '16 bit', 'سلامة الرسالة'], ['`Rest of header`', '32 bit', 'حسب النوع، وبعده البيانات']]) + shot('08', 'img_1.jpg', 'ICMP header')],
      ['types', 'الأنواع والأكواد', T([['Type', 'Code', 'المعنى'], ['0', '0', 'Echo Reply'], ['3', '0', 'Network unreachable'], ['3', '1', 'Host unreachable'], ['3', '3', 'Port unreachable'], ['3', '4', 'محتاجة تقسيم و DF متفعل'], ['3', '13', 'ممنوع إداريًا (`ACL`)'], ['5', '0', 'Redirect للشبكة'], ['5', '1', 'Redirect للجهاز'], ['8', '0', 'Echo Request'], ['11', '0', 'TTL خلص في الطريق']])],
      ['ping', 'Ping', P('`ping` يبعت **Type 8**، والهدف يرد **Type 0**.') + shot('08', 'img_2.jpg', 'Echo Request و Reply') + shot('08', 'img_3.jpg', 'Ping في Wireshark') +
        CODE('Router# ping 10.0.0.2\nSending 5, 100-byte ICMP Echos to 10.0.0.2, timeout is 2 seconds:\n!!!!!\nSuccess rate is 100 percent (5/5), round-trip min/avg/max = 1/2/4 ms') +
        T([['الرمز', 'معناه'], ['`!`', 'الرد وصل'], ['`.`', 'timeout'], ['`U`', 'رسالة Destination Unreachable']]) +
        TIP('`.....` افحص الكابل والعنوان والمسار. `U.U.U` فيه router بيقول مش عارف أوصل.')],
    ],
    cards: [['ICMP طبقة؟', '3'], ['Ping أنواعه؟', '8 طلب و 0 رد'], ['Type 3 Code 13؟', 'ممنوع بسبب ACL'], ['Type 11؟', 'TTL خلص'], ['! و . و U؟', 'نجاح / timeout / unreachable']],
    quiz: [['Echo Request رقمه؟', ['8', '0', '3'], ''], ['Port unreachable؟', ['Type 3 Code 3', 'Type 3 Code 1', 'Type 5 Code 3'], ''], ['أقل ICMP header؟', ['8 byte', '20 byte', '2 byte'], '']],
  },
  {
    id: '08-2', title: 'الدرس 8 — حصة 2: Traceroute و Redirect و Unreachable', secs: [
      ['tr', 'Traceroute', P('بيعرفك كل `Router` (hop) في الطريق. بيلعب على `TTL`:') +
        FIG(flow(['TTL=1 : R1 drops, sends Type 11', 'TTL=2 : R2 drops, sends Type 11', 'TTL=3 : reaches the Server']), 'كل مرة TTL يزيد واحد') + shot('08', 'img_5.jpg', 'فكرة Traceroute') +
        CODE('Router# traceroute 10.0.0.5\n 1 10.0.0.1 4 ms 2 ms 1 ms\n 2 10.0.0.3 8 ms 6 ms 5 ms\n 3 10.0.0.5 12 ms 10 ms 9 ms') +
        L(['Windows `tracert` بيبعت `ICMP Echo`.', 'Cisco و Linux `traceroute` بيبعتوا `UDP`.', 'الاتنين بيعتمدوا على `Time Exceeded` اللي راجعة.']) +
        TIP('لو hop 2 بـ 5ms و hop 3 بـ 200ms، التأخير بينهم.')],
      ['redir', 'ICMP Redirect (Type 5)', P('الجهاز بعت لـ Router A، و A عارف إن Router B **على نفس الشبكة** طريقه أحسن. A يوصّل الحزمة، ويقول للجهاز: «المرة الجاية ابعت لـ B».') + shot('08', 'img_10.jpg', 'Redirect') +
        TIP('ممكن يُستغل في `Man-in-the-Middle`. بيتقفل بـ `no ip redirects`.')],
      ['unr', 'Destination Unreachable (Type 3)', T([['Code', 'المعنى', 'السبب الشائع'], ['0', 'Network', 'مفيش route في جدول التوجيه'], ['1', 'Host', 'الشبكة معروفة بس الجهاز مبيردش على ARP'], ['3', 'Port', 'مفيش برنامج على الـ port'], ['4', 'Fragmentation needed', 'حزمة كبيرة و DF'], ['13', 'Administratively prohibited', '`ACL` على الراوتر']]) +
        P('**0 مقابل 1:** 0 = كود المنطقة مش موجود أصلًا. 1 = الرقم صح والتليفون مقفول.') +
        TIP('فشل ping مش معناه أكيد إن الجهاز مطفي. ممكن firewall بيمنع ICMP.')],
      ['lab', 'تمرين', OL(['`ping 8.8.8.8` والتقط بفلتر `icmp`، واكتب Type في الطلب والرد.', '`tracert 8.8.8.8` واكتب عدد الـ hops.', '`ping -i 1 8.8.8.8` واقرا الرسالة اللي رجعت ومين بعتها.'])],
    ],
    cards: [['Traceroute بيعتمد على؟', 'TTL متزايد و Time Exceeded'], ['tracert في Windows يبعت؟', 'ICMP Echo'], ['Redirect رقمه؟', 'Type 5'], ['Code 0 مقابل 1؟', 'الشبكة / الجهاز']],
    quiz: [['ping -i 1 لعنوان بعيد يرجع؟', ['TTL expired من الراوتر الأول', 'رد عادي', 'Port unreachable'], ''], ['أمر يمنع Redirect؟', ['no ip redirects', 'no icmp', 'shutdown'], '']],
  },
  {
    id: '09-1', title: 'الدرس 9 — حصة 1: DNS والأسماء', secs: [
      ['what', 'DNS', P('`DNS` (`Domain Name System`) بيحوّل الاسم لـ IP. إنت تحفظ `networklessons.com`، والجهاز محتاج `95.85.36.216`. زي جهات الاتصال في الموبايل.') +
        L(['**Distributed**: آلاف السيرفرات، ومفيش واحد عنده كل الأسماء.', '**Hierarchical**: شجرة مقلوبة، والسيرفر اللي ميعرفش يسأل غيره.'])],
      ['tree', 'الشجرة', IMG('dns_domain_names.svg', 'شجرة DNS') + shot('09', 'img_1.jpg', 'المستويات') +
        T([['المستوى', 'مثال', 'ملاحظة'], ['`Root`', '`.`', '13 عنوان منطقي (`a` إلى `m.root-servers.net`)، تديرهم 12 مؤسسة، ووراهم مئات الأجهزة بـ `Anycast`'], ['`TLD`', '`.com` `.org` `.net` / `.eg` `.uk` `.de`', '`gTLD` عام، و `ccTLD` دولة'], ['`Second-level`', '`cisco.com`', 'الاسم المحجوز'], ['`Subdomain / Host`', '`tools.cisco.com`', 'خدمة أو جهاز']])],
      ['fqdn', 'FQDN', P('**Fully Qualified Domain Name** = الاسم كامل لحد الجذر، وآخره نقطة: `vps.networklessons.com.` المتصفح بيخبيها.') +
        T([['الجزء', 'دوره'], ['`.` الأخيرة', 'الجذر'], ['`com`', 'TLD'], ['`networklessons`', 'الدومين'], ['`vps`', 'الجهاز']]) +
        TIP('في ملفات `Zone`، لو نسيت النقطة السيرفر يضيف الدومين تاني: `mail.example.com.example.com.`')],
    ],
    cards: [['DNS بيعمل إيه؟', 'اسم لـ IP'], ['FQDN؟', 'الاسم الكامل لحد الجذر'], ['.eg نوعه؟', 'ccTLD'], ['عدد الـ root المنطقيين؟', '13']],
    quiz: [['قمة الشجرة؟', ['Root (.)', '.com', 'اسم الجهاز'], ''], ['في vps.networklessons.com الـ TLD؟', ['com', 'vps', 'networklessons'], '']],
  },
  {
    id: '09-2', title: 'الدرس 9 — حصة 2: خطوات الاستعلام و UDP/TCP و Wireshark', secs: [
      ['cfg', 'جهازك بيسأل مين؟', CODE('C:\\> ipconfig /all\n IPv4 Address . . : 10.56.100.1\n Subnet Mask  . . : 255.255.255.0\n Default Gateway  : 10.56.100.254\n DNS Servers  . . : 10.56.100.253\n DNS Suffix . . . : networklessons.local')],
      ['res', 'الخطوات', FIG(flow(['PC asks local DNS 10.56.100.253', 'Local DNS asks Root', 'then TLD (.com)', 'then Authoritative server', 'answer: 95.85.36.216']), 'رحلة السؤال') + shot('09', 'img_2.jpg', 'Query و Reply') +
        L(['**Recursive**: جهازك للسيرفر المحلي: «هات الإجابة النهائية».', '**Iterative**: السيرفر المحلي للباقيين: كل واحد يقوله «اسأل اللي بعدي».', 'السيرفر المحلي مسؤول عن الأسماء الداخلية، وللإنترنت يسأل الـ Root أو سيرفر الـ `ISP`.'])],
      ['port', 'Port 53: الاتنين', T([['البروتوكول', 'إمتى', 'ليه'], ['`UDP 53`', 'الاستعلام العادي', 'سريع من غير handshake'], ['`TCP 53`', '`Zone transfer`، رد أكبر من 512 byte، `DNSSEC`', 'لازم يوصل كامل']]) +
        P('لو الرد كبير، السيرفر يفعّل `TC bit` فالجهاز يعيد بـ TCP. (مع `EDNS0` ممكن UDP يشيل أكتر من 512.)')],
      ['ws', 'Wireshark', shot('09', 'img_3.jpg', 'Query') + CODE('IPv4 10.56.100.1 -> 10.56.100.253\nUDP  54821 -> 53\nTransaction ID 0x2b4c, Flags 0x0100 (query)\nQuery: networklessons.com type A class IN') +
        shot('09', 'img_4.jpg', 'Response') + CODE('IPv4 10.56.100.253 -> 10.56.100.1\nUDP  53 -> 54821\nTransaction ID 0x2b4c, Flags 0x8180 (no error)\nAnswer: A 95.85.36.216') +
        P('`Transaction ID` بيربط الرد بالسؤال، لأن UDP مفيهوش اتصال. بعد الرد يبدأ `3-way handshake` على `80` أو `443`.')],
    ],
    cards: [['Port DNS؟', '53'], ['إمتى TCP؟', 'Zone transfer أو رد كبير'], ['Recursive؟', 'هات الإجابة النهائية'], ['Transaction ID؟', 'يطابق الرد بالسؤال']],
    quiz: [['الاستعلام العادي؟', ['UDP 53', 'TCP 80', 'UDP 67'], ''], ['Zone transfer؟', ['TCP 53', 'UDP 53', 'ICMP'], '']],
  },
  {
    id: '09-3', title: 'الدرس 9 — حصة 3: Records و Cisco و حل المشاكل', secs: [
      ['rec', 'أنواع السجلات', T([['Record', 'بيعمل إيه'], ['`A`', 'اسم لـ IPv4'], ['`AAAA`', 'اسم لـ IPv6 (128 bit)'], ['`CNAME`', 'اسم مستعار لاسم تاني'], ['`MX`', 'سيرفر الإيميل، ومعاه أولوية'], ['`PTR`', 'العكس: IP لاسم'], ['`NS`', 'السيرفرات المسؤولة عن الـ zone'], ['`SOA`', 'بيانات إدارية ورقم النسخة والمؤقتات'], ['`TXT`', 'نصوص، زي حماية الإيميل']])],
      ['cisco', 'على Cisco', CODE('Router(config)# no ip domain-lookup') + P('من غيره لو كتبت `shwo` غلط، الراوتر يفتكره اسم جهاز ويقعد يترجم.') +
        CODE('Router(config)# ip domain-lookup\nRouter(config)# ip name-server 8.8.8.8 1.1.1.1\nRouter(config)# ip domain-name mycompany.local')],
      ['tools', 'أوامر التشخيص', T([['الأمر', 'النظام', 'بيعمل'], ['`ipconfig /displaydns`', 'Windows', 'يعرض الـ cache'], ['`ipconfig /flushdns`', 'Windows', 'يمسحه'], ['`nslookup google.com`', 'Windows', 'يسأل DNS'], ['`dig google.com`', 'Linux / macOS', 'تفاصيل أكتر']])],
      ['fix', 'النت «قاطع»: شخّص', OL(['`ping 8.8.8.8`. نجح؟ يبقى التوصيل والتوجيه سليمين.', '`ping google.com`. `could not find host`؟ المشكلة DNS.', '`ipconfig /all` شوف سيرفر DNS، و `ipconfig /flushdns`، وجرّب `8.8.8.8` أو `1.1.1.1`.']) +
        TIP('DNS العادي **Cleartext**. `DoH` (443) و `DoT` (853) بيشفروه.')],
    ],
    cards: [['AAAA؟', 'IPv6'], ['MX؟', 'إيميل'], ['PTR؟', 'IP لاسم'], ['CNAME؟', 'اسم مستعار'], ['يمنع تهنيج الأمر الغلط؟', 'no ip domain-lookup']],
    quiz: [['ping 8.8.8.8 شغال و google.com لأ؟', ['DNS', 'الكابل', 'الـ switch'], ''], ['سجل البريد؟', ['MX', 'A', 'PTR'], '']],
  },
  {
    id: '10-1', title: 'الدرس 10 — حصة 1: Console وأوضاع CLI', secs: [
      ['con', 'كابل Console', P('`CLI` = تكتب أوامر، و`show` للفحص. جهاز جديد مفيهوش IP، فتوصّل **فيزيائيًا** على `Console port` (أزرق سماوي) بكابل `Rollover` (RJ-45 إلى DB9 أو USB)، أو منفذ mini/micro-USB.') +
        shot('10', 'img_1.jpg', 'منافذ Console') + shot('10', 'img_2.png', 'كابل Rollover')],
      ['putty', 'إعدادات PuTTY', T([['Setting', 'Value'], ['Speed', '`9600`'], ['Data bits', '8'], ['Parity', 'None'], ['Stop bits', '1'], ['Flow control', 'None']]) + shot('10', 'img_5.jpg', 'PuTTY') +
        P('البرامج: `PuTTY` أو `Tera Term` أو `SecureCRT`.') +
        TIP('ظهرت رموز غريبة؟ الـ speed غلط.')],
      ['modes', 'الأوضاع', T([['الوضع', 'Prompt', 'تدخله بـ', 'بتعمل إيه'], ['User EXEC', '`Switch>`', 'أول ما توصّل', 'ping، وshow محدود'], ['Privileged EXEC', '`Switch#`', '`enable`', 'كل show، و copy و reload'], ['Global config', '`Switch(config)#`', '`configure terminal`', 'إعدادات الجهاز كله'], ['Interface', '`(config-if)#`', '`interface FastEthernet 0/1`', 'بورت واحد'], ['Line', '`(config-line)#`', '`line console 0`', 'الكونسول و VTY'], ['Router', '`(config-router)#`', '`router ospf 1`', 'التوجيه']]) +
        L(['`disable` يرجعك من `#` لـ `>`.', '`exit` خطوة واحدة لورا.', '`end` أو `Ctrl+Z` على طول لـ `#`.'])],
      ['try', 'تمرين (Packet Tracer)', CODE('Switch> enable\nSwitch# configure terminal\nSwitch(config)# interface FastEthernet 0/1\nSwitch(config-if)# description LAN_UPLINK\nSwitch(config-if)# exit\nSwitch(config)# exit\nSwitch# disable') + P('نزّل `Cisco Packet Tracer` من `netacad.com`، حط switch، ونفّذ سطر سطر.')],
    ],
    cards: [['إعدادات الكونسول؟', '9600 8-N-1، بدون flow control'], ['Prompt الـ Privileged؟', '#'], ['exit و end؟', 'خطوة / لـ # على طول'], ['كابل الكونسول؟', 'Rollover']],
    quiz: [['من > لـ # بـ؟', ['enable', 'configure terminal', 'exit'], ''], ['(config-if)# وعايز # مرة واحدة؟', ['end', 'exit', 'disable'], '']],
  },
  {
    id: '10-2', title: 'الدرس 10 — حصة 2: الذاكرة والحفظ', secs: [
      ['mem', 'أنواع الذاكرة', T([['الذاكرة', 'بتتمسح مع الكهربا؟', 'فيها', 'تشوفها'], ['`RAM`', 'أيوه', '`running-config`، routing table، ARP', '`show running-config`'], ['`NVRAM`', 'لأ', '`startup-config`، register', '`show startup-config`'], ['`Flash`', 'لأ', 'صورة `IOS` (.bin) ونسخ', '`show flash:`'], ['`ROM`', 'لأ (قراءة بس)', 'bootstrap، `POST`، `ROMMON`', '`show version`']]) + shot('10', 'img_9.jpg', 'RAM و NVRAM')],
      ['save', 'الحفظ', P('أي أمر بيشتغل فورًا في `running-config`. لو مش محفوظ يضيع مع reload.') + CODE('Switch# copy running-config startup-config\nDestination filename [startup-config]?\nBuilding configuration...\n[OK]\nSwitch# write memory        ! or: wr')],
      ['erase', 'ضبط المصنع', CODE('Switch# write erase         ! or: erase startup-config\nSwitch# reload\nSwitch# delete flash:vlan.dat') + TIP('مسح `startup-config` **مبيمسحش VLANs**. هي في `vlan.dat` على الـ Flash.')],
    ],
    cards: [['running-config فين؟', 'RAM'], ['startup-config فين؟', 'NVRAM'], ['IOS فين؟', 'Flash'], ['VLANs فين؟', 'vlan.dat في Flash'], ['أمر الحفظ؟', 'copy run start أو wr']],
    quiz: [['الكهربا قطعت من غير حفظ؟', ['التعديلات تضيع', 'تفضل', 'IOS يتمسح'], ''], ['POST في؟', ['ROM', 'RAM', 'NVRAM'], '']],
  },
  {
    id: '10-3', title: 'الدرس 10 — حصة 3: المساعدة والاختصارات والفلترة', secs: [
      ['help', '? و Tab', L(['`?` لوحدها: كل أوامر الوضع.', '`c?` من غير مسافة: الأوامر اللي بتبدأ بـ c.', '`clock ?` بمسافة: الكلمة اللي بعدها.', '`Tab` يكمّل الكلمة لو الحروف كفاية: `conf` ثم Tab.']) +
        CODE('Switch# clock ?\n  set  Set the time and date\nSwitch# clock set ?\n  hh:mm:ss  Current Time\nSwitch# clock set 15:30:00 ?\n  <1-31>  Day of the month\n  MONTH   Month of the year')],
      ['err', 'رسايل الخطأ', T([['الرسالة', 'معناها', 'الحل'], ['`% Ambiguous command`', 'الحروف تنفع لأكتر من أمر (`c`)', 'اكتب أكتر'], ['`% Incomplete command`', 'ناقص جزء', 'استخدم `?`'], ['`% Invalid input detected at \'^\' marker`', 'غلط كتابة', 'بص على الحرف فوق `^`']])],
      ['keys', 'الاختصارات', T([['الاختصار', 'بيعمل'], ['`Ctrl+A` / `Ctrl+E`', 'أول / آخر السطر'], ['`Ctrl+Z`', 'ارجع لـ `#`'], ['`Ctrl+C`', 'الغي، أو اخرج من Setup'], ['سهم فوق / تحت', 'الأوامر اللي فاتت'], ['`Ctrl+Shift+6`', 'وقّف ping أو traceroute أو ترجمة معلقة']]) +
        P('الـ History بيحفظ 10 أوامر افتراضيًا: `show history`، وتكبّره بـ `terminal history size 50` (أقصى 256).')],
      ['do', 'أمر do', P('`show` و `ping` من أوامر `#`. من جوه config تحط قبلها `do`.') + CODE('Switch(config-if)# do show ip interface brief\nFastEthernet0/1  unassigned  YES unset  up    up\nFastEthernet0/2  unassigned  YES unset  down  down\nSwitch(config)# do ping 10.1.1.1\n!!!!!') + TIP('في IOS القديم `?` مكانش بيشتغل بعد `do`.')],
      ['pipe', 'الفلترة بـ |', T([['الفلتر', 'يعرض', 'مثال'], ['`include`', 'السطور اللي فيها الكلمة', '`show ip int br | include up`'], ['`exclude`', 'كل حاجة غيرها', '`show ip int br | exclude unassigned`'], ['`begin`', 'من أول سطر مطابق', '`show run | begin line vty`'], ['`section`', 'البلوك كله', '`show run | section line`']]) + P('وكمان `append` و `redirect` يحفظوا الناتج.')],
    ],
    cards: [['c? و clock ?', 'أوامر بحرف c / اللي بعد clock'], ['% Incomplete؟', 'ناقص معاملات'], ['Ctrl+Shift+6؟', 'يوقف العملية'], ['do؟', 'أوامر # من وضع config'], ['| section؟', 'البلوك كله']],
    quiz: [['^ بتشاور على؟', ['مكان الغلط', 'آخر الأمر', 'نجاح'], ''], ['تخبي البورتات من غير IP؟', ['| exclude unassigned', '| include unassigned', '| begin ip'], '']],
  },
  {
    id: '11-1', title: 'الدرس 11 — حصة 1: حماية Console', secs: [
      ['why', 'المشكلة', P('الجهاز من المصنع: اللي يوصّل الكابل ويضغط Enter يلاقي `Switch>` من غير أي باسورد.') + IMG('cisco_console_cable.jpg', 'كابل Console')],
      ['pw', 'طريقة 1: باسورد واحدة', CODE('Switch(config)# line console 0\nSwitch(config-line)# password cisco\nSwitch(config-line)# login') + TIP('`password` لوحدها **مش كفاية**. `login` هو اللي بيخليه يسأل.')],
      ['local', 'طريقة 2: مستخدمين', P('الباسورد المشتركة متعرفكش مين دخل.') + CODE('Switch(config)# username admin password cisco\nSwitch(config)# line console 0\nSwitch(config-line)# login local') +
        T([['الأمر', 'بيتأكد من'], ['`login`', 'باسورد الـ line'], ['`login local`', '`username` المحفوظين على الجهاز']]) +
        TIP('اعمل الـ `username` **قبل** `login local`، وإلا ممكن تتقفل برا الجهاز.') + P('`cisco` مثال للتمرين بس. في الشغل باسورد قوية.')],
    ],
    cards: [['login؟', 'باسورد الخط'], ['login local؟', 'username من الجهاز'], ['أمر الدخول على الكونسول؟', 'line console 0']],
    quiz: [['كتبت password ونسيت login؟', ['مش هيسأل عن باسورد', 'هيسأل عادي', 'الجهاز يتقفل'], ''], ['محتاج username و password؟', ['login local', 'login', 'enable'], '']],
  },
  {
    id: '11-2', title: 'الدرس 11 — حصة 2: حماية Enable وأنواع التشفير', secs: [
      ['en', 'enable password', P('من غير حماية، `enable` يديك كل الصلاحيات.') + CODE('Switch(config)# enable password cisco') + P('بقى يسأل، بس المشكلة إنها متخزنة **مكشوفة**.')],
      ['t7', 'Type 0 و Type 7', CODE('Switch# show running-config | include password\nno service password-encryption\nenable password cisco\nusername admin password 0 cisco') + P('`0` = نص صريح. الأمر ده يموّهها:') +
        CODE('Switch(config)# service password-encryption\n! result:\nenable password 7 13061E010803\nusername admin password 7 110A1016141D') +
        TIP('**Type 7 مش تشفير حقيقي** (`Vigenère XOR` بمفتاح ثابت معروف). بيتفك فورًا. بيحمي من حد بيبص من ورا كتفك بس.')],
      ['sec', 'enable secret (Hash)', P('`secret` بتتخزن `Hash`: اتجاه واحد، مبتترجعش.') + CODE('Switch(config)# enable secret cisco\nenable secret 5 $1$CANW$U9Y8O6KeFhrFR4l1Qo07h/') +
        P('لو الاتنين موجودين، **`enable secret` بيكسب** و `enable password` بيتجاهل.')],
      ['t89', 'Type 8 و 9', CODE('Switch(config)# enable secret ?\n  0  UNENCRYPTED password will follow\n  5  MD5 HASHED secret will follow\n  8  PBKDF2 HASHED secret will follow\n  9  SCRYPT HASHED secret will follow\n\nSwitch(config)# enable algorithm-type sha256 secret cisco\nSwitch(config)# username rene algorithm-type sha256 secret cisco') +
        T([['Type', 'الخوارزمية', 'الأمر', 'القوة'], ['0', 'نص صريح', '`password`', 'صفر'], ['7', 'Vigenère', '`service password-encryption`', 'ضعيف جدًا'], ['5', 'MD5 + salt', '`enable secret`', 'قديم، بيتخمّن بسرعة'], ['8', 'PBKDF2 SHA-256', '`algorithm-type sha256 secret`', 'قوي (موصى به)'], ['9', 'Scrypt', '`algorithm-type scrypt secret`', 'الأقوى، بياكل ذاكرة المهاجم']])],
    ],
    cards: [['Type 7؟', 'تمويه بيتفك'], ['Type 5؟', 'MD5'], ['Type 8 و 9؟', 'PBKDF2 و Scrypt'], ['secret و password مع بعض؟', 'secret يكسب']],
    quiz: [['أضعف تشفير من دول؟', ['Type 7', 'Type 5', 'Type 9'], ''], ['service password-encryption بيطلع Type؟', ['7', '5', '8'], '']],
  },
  {
    id: '11-3', title: 'الدرس 11 — حصة 3: SSH و AAA وتحصين الجهاز', secs: [
      ['vty', 'VTY و SSH', P('الإدارة عن بعد على خطوط `VTY` (غالبًا 16: من 0 لـ 15). من غير باسورد أو مصادقة، الجهاز **بيرفض** الاتصال.') +
        CODE('Switch(config)# hostname SW1\nSW1(config)# ip domain-name mynetwork.com\nSW1(config)# username admin secret StrongPass123\nSW1(config)# crypto key generate rsa modulus 2048\nSW1(config)# ip ssh version 2\nSW1(config)# line vty 0 15\nSW1(config-line)# transport input ssh\nSW1(config-line)# login local') +
        T([['', 'Telnet', 'SSH'], ['Port', '23', '22'], ['التشفير', 'مفيش', 'أيوه (زي AES)'], ['في Wireshark', '`Follow TCP Stream` يبين الباسورد', 'مش مقروء']]) + TIP('`transport input ssh` بيقفل Telnet.')],
      ['aaa', 'AAA', P('500 جهاز: لو موظف مشي هتعدّل 500 مرة؟ الحل سيرفر مركزي. **AAA** = `Authentication` (إنت مين) و `Authorization` (مسموحلك إيه) و `Accounting` (عملت إيه).') +
        FIG(flow(['Admin logs in (SSH)', 'Switch = AAA client', 'TACACS+ / RADIUS server', 'allow or deny']), 'ISE أو FreeRADIUS') + IMG('radius_authentication.png', 'RADIUS') +
        T([['', 'TACACS+', 'RADIUS'], ['الأصل', 'Cisco', 'معيار مفتوح IETF'], ['النقل', '`TCP 49`', '`UDP 1812/1813` (أو 1645/1646)'], ['AAA', 'كل واحد منفصل', 'Authentication و Authorization مع بعض'], ['التشفير', 'المحتوى كله', 'الباسورد بس'], ['الاستخدام', 'إدارة أجهزة الشبكة', 'دخول المستخدمين و Wi-Fi']]) +
        CODE('Switch(config)# aaa new-model\nSwitch(config)# tacacs server ISE_SERVER\nSwitch(config-server-tacacs)# address ipv4 10.1.1.50\nSwitch(config-server-tacacs)# key MySecretKey123')],
      ['harden', 'قائمة التحصين', OL(['`enable algorithm-type sha256 secret <pass>`', '`username <user> algorithm-type sha256 secret <pass>`', '`line con 0` ثم `login local`', '`line vty 0 15` ثم `transport input ssh` و `login local`', '`service password-encryption`']) + P('وأهم حاجة باسورد طويلة: حروف كبيرة وصغيرة وأرقام ورموز.')],
    ],
    cards: [['Telnet و SSH ports؟', '23 و 22'], ['AAA؟', 'Authentication, Authorization, Accounting'], ['TACACS+ نقل وتشفير؟', 'TCP 49 والمحتوى كله'], ['RADIUS نقل وتشفير؟', 'UDP 1812/1813 والباسورد بس']],
    quiz: [['تسمح بـ SSH بس؟', ['transport input ssh', 'login local', 'ip ssh version 2'], ''], ['بيشفر المحتوى كله؟', ['TACACS+', 'RADIUS', 'Telnet'], '']],
  },
];
};
