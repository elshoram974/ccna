// Unit 7: Security Fundamentals. Fourteen lessons.
module.exports = ({ P, TIP, L, OL, T, FIG, flow, CODE }) => {
  const DRILL = (question, answer) => P(`✏️ **جرّب:** ${question}`) + `<details><summary>الحل</summary>${P(answer)}</details>`;

  return [
    {
      id: 'm-01', title: 'الدرس 107: الـ Wildcard Mask', secs: [
        ['what', 'الفكرة', P('الـ `wildcard mask` هو **عكس** الـ subnet mask. بنستخدمه في الـ `ACL` وفي `network` بتاع OSPF.') +
          T([['البت', 'معناها'], ['`0`', 'لازم **يتطابق**'], ['`1`', '**أي قيمة** (مش مهم)']]) +
          CODE('subnet mask   255.255.255.0\nwildcard      0.0.0.255   (255 ناقص كل رقم)')],
        ['ex', 'أمثلة', T([['المطلوب', 'wildcard'], ['جهاز واحد `192.168.1.5`', '`0.0.0.0` (أو `host`)'], ['أي عنوان', '`255.255.255.255` (أو `any`)'], ['شبكة `/24`', '`0.0.0.255`'], ['شبكة `/26` (64 عنوان)', '`0.0.0.63`'], ['شبكة `/30`', '`0.0.0.3`']]) +
          TIP('الـ wildcard = `255.255.255.255` ناقص الـ subnet mask.')],
        ['range', 'مدى أكبر', P('الأربع شبكات `10.1.4.0` لـ `10.1.7.0` (كل واحدة /24) بتتمثل بـ:') + CODE('10.1.4.0  0.0.3.255') +
          P('لأن الـ 3 في الـ octet التالت معناها آخر 2 bit بيتغيروا: 4 لـ 7.') +
          DRILL('الـ wildcard لـ `172.16.0.0/16`؟', '`0.0.255.255`')],
      ],
      cards: [['0 في wildcard؟', 'لازم يتطابق'], ['1 في wildcard؟', 'أي قيمة'], ['جهاز واحد؟', '0.0.0.0 أو host'], ['أي حاجة؟', 'any']],
      quiz: [['الـ wildcard لـ /24؟', ['0.0.0.255', '255.255.255.0', '0.0.0.0'], 'عكس الـ mask.'], ['الـ wildcard لـ /30؟', ['0.0.0.3', '0.0.0.4', '0.0.0.255'], '255-252=3.'], ['any تساوي؟', ['255.255.255.255 كـ wildcard', '0.0.0.0', '0.0.0.255'], 'كل البتات أي قيمة.']],
    },
    {
      id: 'm-02', title: 'الدرس 108: مقدمة في Access-Lists', secs: [
        ['what', 'الفكرة', P('الـ `ACL` قايمة قواعد `permit` / `deny` بتفلتر الـ traffic. الراوتر بيقارن كل packet بالقايمة.')],
        ['rules', 'قواعد مهمة', OL(['**من فوق لتحت**: أول قاعدة تتطابق هي اللي تتنفّذ، وبعدين يوقف.', 'في **آخر كل ACL** قاعدة خفية: `deny any` (الـ `implicit deny`).', 'بتتطبق على interface **في اتجاه واحد**: `in` أو `out`.', 'ACL واحد لكل protocol ولكل direction لكل interface.']) +
          TIP('لو كتبت `deny` بس من غير `permit any` في الآخر، كل حاجة تتمنع.')],
        ['types', 'الأنواع', T([['النوع', 'الأرقام', 'بيفلتر بـ'], ['`Standard`', '1-99 و 1300-1999', 'الـ source IP بس'], ['`Extended`', '100-199 و 2000-2699', 'protocol، source، destination، port'], ['`Named`', 'اسم', 'standard أو extended']])],
        ['place', 'نحطه فين', L(['`Standard`: **قريب من الـ destination** (لأنه مش بيعرف الـ destination).', '`Extended`: **قريب من الـ source** (عشان نوقف الـ traffic بدري).']) +
          DRILL('ACL فيه `deny 10.1.1.0 0.0.0.255` بس. إيه اللي يحصل لباقي الـ traffic؟', 'يتمنع كله: الـ `implicit deny` في الآخر.')],
      ],
      cards: [['implicit deny؟', 'قاعدة خفية في آخر الـ ACL'], ['standard بيفلتر بـ؟', 'الـ source IP'], ['extended بيتحط؟', 'قريب من الـ source'], ['standard بيتحط؟', 'قريب من الـ destination']],
      quiz: [['القواعد بتتقرا؟', ['من فوق لتحت', 'من تحت لفوق', 'عشوائي'], 'وأول تطابق يكسب.'], ['آخر ACL فيه؟', ['deny any خفي', 'permit any', 'مفيش'], 'الـ implicit deny.'], ['Standard بيفلتر بـ؟', ['الـ source بس', 'الـ port', 'الـ MAC'], 'مفيش destination.']],
    },
    {
      id: 'm-03', title: 'الدرس 109: Standard ACL', secs: [
        ['num', 'الإعداد (رقمي)', CODE('R1(config)# access-list 1 deny 192.168.1.10\nR1(config)# access-list 1 permit 192.168.1.0 0.0.0.255\nR1(config)# interface g0/1\nR1(config-if)# ip access-group 1 out') +
          P('السطر الأول بيمنع جهاز واحد، التاني بيسمح لباقي الشبكة، والباقي `implicit deny`.')],
        ['named', 'الإعداد (Named)', CODE('R1(config)# ip access-list standard BLOCK-PC\nR1(config-std-nacl)# deny host 192.168.1.10\nR1(config-std-nacl)# permit 192.168.1.0 0.0.0.255\nR1(config)# interface g0/1\nR1(config-if)# ip access-group BLOCK-PC out') +
          TIP('الـ named ACL تقدر **تمسح سطر** أو تحط سطر في النص. بالرقمي لازم تمسح الكل وتكتب تاني.')],
        ['vty', 'حماية الـ SSH/Telnet', CODE('R1(config)# access-list 5 permit 192.168.1.100\nR1(config)# line vty 0 4\nR1(config-line)# access-class 5 in') +
          P('بنستخدم `access-class` على الـ `vty` مش `ip access-group`.')],
        ['verify', 'التأكد', CODE('R1# show access-lists\nStandard IP access list 1\n    10 deny   192.168.1.10 (4 matches)\n    20 permit 192.168.1.0, wildcard bits 0.0.0.255\nR1# show ip interface g0/1') +
          DRILL('عايز تمنع `10.0.0.5` بس وتسمح للباقي. اكتب الـ ACL.', '`access-list 2 deny host 10.0.0.5` وبعدين `access-list 2 permit any`.')],
      ],
      cards: [['تطبيق ACL؟', 'ip access-group'], ['على الـ vty؟', 'access-class'], ['عرض الـ ACLs؟', 'show access-lists'], ['host؟', 'جهاز واحد']],
      quiz: [['لتطبيق ACL على interface؟', ['ip access-group', 'access-class', 'ip acl'], 'in أو out.'], ['لحماية الـ vty؟', ['access-class', 'ip access-group', 'access-list'], 'على السطر.'], ['deny بدون permit؟', ['كل حاجة تتمنع', 'يشتغل', 'خطأ'], 'implicit deny.']],
    },
    {
      id: 'm-04', title: 'الدرس 110: Extended ACL', secs: [
        ['syntax', 'الصيغة', CODE('access-list 100 permit tcp <source> <dest> eq <port>') +
          T([['الجزء', 'معناه'], ['`permit/deny`', 'القرار'], ['`tcp/udp/icmp/ip`', 'الـ protocol (`ip` = أي حاجة)'], ['source و dest', 'IP + wildcard، أو `host`، أو `any`'], ['`eq 80`', 'الـ port: `eq`، `gt`، `lt`، `range`']])],
        ['ex', 'مثال', CODE('R1(config)# ip access-list extended WEB-ONLY\nR1(config-ext-nacl)# permit tcp 192.168.1.0 0.0.0.255 host 10.0.0.5 eq 80\nR1(config-ext-nacl)# permit tcp 192.168.1.0 0.0.0.255 host 10.0.0.5 eq 443\nR1(config-ext-nacl)# deny ip any any log\nR1(config)# interface g0/0\nR1(config-if)# ip access-group WEB-ONLY in') +
          P('الشبكة تقدر تفتح موقع `10.0.0.5` بس، وأي حاجة تانية تتمنع وتتسجّل.')],
        ['icmp', 'مثال: ping', CODE('permit icmp any any echo-reply\ndeny icmp any any echo') +
          TIP('بتحطه **قريب من الـ source**: مفيش داعي الـ traffic يمشي في الشبكة وبعدين يتمنع.')],
        ['lab', 'تمرين', DRILL('اسمح لـ `192.168.1.0/24` بـ DNS (UDP 53) لـ `8.8.8.8`.', '`permit udp 192.168.1.0 0.0.0.255 host 8.8.8.8 eq 53`')],
      ],
      cards: [['extended بيفلتر بـ؟', 'protocol, IPs, ports'], ['أرقام extended؟', '100-199'], ['port 80؟', 'eq 80'], ['log؟', 'يسجّل المطابقات']],
      quiz: [['ip في extended معناها؟', ['أي protocol', 'IPv6', 'ICMP'], 'أوسع من tcp/udp.'], ['extended بيتحط؟', ['قريب من الـ source', 'قريب من الـ destination', 'في النص'], 'يوقف بدري.'], ['eq 443؟', ['HTTPS', 'HTTP', 'DNS'], 'بورت 443.']],
    },
    {
      id: 'm-05', title: 'الدرس 111: Time-Based ACL', secs: [
        ['what', 'الفكرة', P('ACL بيشتغل في **أوقات معينة** بس: مثلًا يمنع الـ social media في ساعات الشغل.')],
        ['cfg', 'الإعداد', CODE('R1(config)# time-range WORKHOURS\nR1(config-time-range)# periodic weekdays 8:00 to 17:00\nR1(config)# ip access-list extended NOWEB\nR1(config-ext-nacl)# deny tcp 192.168.1.0 0.0.0.255 any eq 80 time-range WORKHOURS\nR1(config-ext-nacl)# permit ip any any') +
          OL(['`time-range` يحدد الوقت.', 'نربطه بالقاعدة بـ `time-range <اسم>`.', 'القاعدة بتشتغل في الوقت ده بس.'])],
        ['clock', 'الساعة مهمة', TIP('الـ time-range بيعتمد على ساعة الراوتر، فلازم تظبطها بـ `NTP` وإلا الـ ACL هيشتغل في وقت غلط.') +
          CODE('R1# show time-range\nR1# show clock') +
          DRILL('لو ساعة الراوتر ورا بساعتين؟', 'الـ ACL هيبدأ وينتهي متأخر ساعتين.')],
      ],
      cards: [['time-range؟', 'يحدد وقت تشغيل القاعدة'], ['periodic؟', 'وقت متكرر'], ['نظبط الساعة بـ؟', 'NTP']],
      quiz: [['القاعدة بتشتغل؟', ['في الـ time-range بس', 'دايمًا', 'بالليل'], 'برا الوقت بتتجاهل.'], ['إيه اللي بيحدد الوقت؟', ['ساعة الراوتر', 'ساعة الـ PC', 'الـ ISP'], 'محتاج NTP.'], ['periodic weekdays؟', ['أيام الأسبوع', 'كل يوم', 'مرة'], 'الإثنين لـ الجمعة.']],
    },
    {
      id: 'm-06', title: 'الدرس 112: Port Security', secs: [
        ['what', 'الفكرة', P('الـ `port-security` بيحدد **مين يقدر يستخدم** البورت: عدد معين من الـ MAC addresses. حد جاب جهاز غريب: البورت يتصرف.')],
        ['cfg', 'الإعداد', CODE('SW1(config)# interface fa0/1\nSW1(config-if)# switchport mode access\nSW1(config-if)# switchport port-security\nSW1(config-if)# switchport port-security maximum 2\nSW1(config-if)# switchport port-security mac-address sticky\nSW1(config-if)# switchport port-security violation shutdown') +
          L(['`maximum`: كام MAC يتسمح (الافتراضي 1).', '`mac-address sticky`: يحفظ الـ MAC اللي اتعلّمه في الـ config.', 'لازم البورت يكون `access` أو `trunk` مظبوط، مش `dynamic`.'])],
        ['viol', 'أوضاع الـ violation', T([['الوضع', 'اللي يحصل', 'يسجّل؟'], ['`shutdown` (الافتراضي)', 'البورت يقفل (`err-disabled`)', 'أيوه'], ['`restrict`', 'يرمي الـ frames الغريبة', 'أيوه'], ['`protect`', 'يرمي الـ frames الغريبة', 'لأ']])],
        ['fix', 'فتح بورت err-disabled', CODE('SW1(config-if)# shutdown\nSW1(config-if)# no shutdown\n\nSW1# show port-security interface fa0/1\nSW1# show interfaces status err-disabled') +
          DRILL('ليه نستخدم sticky؟', 'عشان السويتش يتعلّم الـ MACs بنفسه ويحفظهم، من غير ما تكتبهم واحد واحد.')],
      ],
      cards: [['port-security بيحدد؟', 'عدد الـ MACs في البورت'], ['الافتراضي للـ violation؟', 'shutdown'], ['sticky؟', 'يحفظ الـ MAC'], ['البورت اتقفل؟', 'shutdown ثم no shutdown']],
      quiz: [['الـ violation الافتراضي؟', ['shutdown', 'restrict', 'protect'], 'err-disabled.'], ['protect بيسجّل؟', ['لأ', 'أيوه', 'أحيانًا'], 'بيرمي بس.'], ['لفتح بورت err-disabled؟', ['shutdown ثم no shutdown', 'reload', 'clear mac'], 'تعيد تشغيله.']],
    },
    {
      id: 'm-07', title: 'الدرس 113: DHCP Snooping', secs: [
        ['prob', 'المشكلة', P('حد يوصّل راوتر أو جهاز بيرد على الـ DHCP (`rogue DHCP server`) فيدّي الضحايا **gateway غلط** ويسرق الـ traffic.')],
        ['how', 'الحل', P('السويتش يعتبر البورتات:') + T([['البورت', 'بيسمح بـ'], ['`Trusted`', 'رسائل السيرفر (Offer, Ack)، زي الـ uplink للسيرفر الحقيقي'], ['`Untrusted`', 'رسائل العميل بس. أي Offer منه بيتمنع']]) +
          P('وكمان السويتش بيبني **binding table**: MAC و IP و VLAN و البورت لكل جهاز خد عنوان.')],
        ['cfg', 'الإعداد', CODE('SW1(config)# ip dhcp snooping\nSW1(config)# ip dhcp snooping vlan 10\nSW1(config)# interface g0/1\nSW1(config-if)# ip dhcp snooping trust\nSW1(config)# interface range fa0/1-24\nSW1(config-if-range)# ip dhcp snooping limit rate 15\n\nSW1# show ip dhcp snooping binding') +
          TIP('بورتات الـ access كلها `untrusted` افتراضيًا. بتفتح بس البورت اللي ناحية الـ DHCP server الحقيقي.')],
      ],
      cards: [['rogue DHCP؟', 'سيرفر مزيف'], ['trusted؟', 'بورت السيرفر الحقيقي'], ['binding table؟', 'MAC+IP+VLAN+port'], ['limit rate؟', 'يحد رسائل DHCP']],
      quiz: [['Offer على untrusted؟', ['يتمنع', 'يعدّي', 'يتسجّل بس'], 'بيحمي من السيرفر المزيف.'], ['الـ binding table بتفيد؟', ['DAI', 'DNS', 'OSPF'], 'بتبني عليها DAI.'], ['البورت الافتراضي؟', ['untrusted', 'trusted', 'down'], 'لازم تفتح الـ uplink.']],
    },
    {
      id: 'm-08', title: 'الدرس 114: ARP Poisoning', secs: [
        ['arp', 'ARP بيثق في أي حد', P('الـ `ARP` ما فيهوش تحقق: أي جهاز يبعت `ARP reply` يقول «العنوان ده أنا» والباقي يصدّق.')],
        ['attack', 'الهجوم', FIG(flow(['PC1 عايز يكلّم الـ gateway', 'المهاجم يبعت ARP كاذب: «أنا الـ gateway»', 'PC1 يبعت للمهاجم', 'المهاجم يقرا ويبعت للـ gateway']), 'Man-in-the-middle') +
          P('كده المهاجم شايف كل الـ traffic، وممكن يعدّل فيه.')],
        ['fix', 'الحماية', L(['`DAI` (الدرس الجاي): السويتش يفحص كل ARP.', 'Static ARP للأجهزة المهمة.', '`Port security` و `DHCP snooping` بيقللوا الفرصة.']) +
          TIP('ظهور MAC الـ gateway على بورت غريب في `show mac address-table` علامة هجوم.')],
      ],
      cards: [['ARP poisoning؟', 'ARP reply كاذب'], ['الهدف؟', 'man-in-the-middle'], ['الحماية؟', 'DAI']],
      quiz: [['الهجوم بيستغل؟', ['إن ARP مفيهوش تحقق', 'ضعف DNS', 'TCP'], 'أي حد يرد.'], ['المهاجم بيعمل نفسه؟', ['الـ gateway', 'الـ DNS', 'السويتش'], 'عشان ياخد الـ traffic.'], ['الحماية؟', ['DAI', 'NAT', 'OSPF'], 'بيفحص ARP.']],
    },
    {
      id: 'm-09', title: 'الدرس 115: DAI (Dynamic ARP Inspection)', secs: [
        ['what', 'الفكرة', P('الـ `DAI` بيفحص كل `ARP` على بورتات الـ untrusted ويقارنه بـ **DHCP snooping binding table**. لو الـ MAC/IP مش متطابقين: يتمنع.')],
        ['cfg', 'الإعداد', CODE('SW1(config)# ip dhcp snooping\nSW1(config)# ip dhcp snooping vlan 10\nSW1(config)# ip arp inspection vlan 10\nSW1(config)# interface g0/1\nSW1(config-if)# ip dhcp snooping trust\nSW1(config-if)# ip arp inspection trust\n\nSW1# show ip arp inspection') +
          TIP('الـ DAI بيعتمد على الـ DHCP snooping. من غيره مفيش binding table يقارن بيه.')],
        ['static', 'الأجهزة بعنوان ثابت', P('الجهاز اللي عنوانه static مش في الـ binding table. بنحط له `ARP ACL`:') + CODE('SW1(config)# arp access-list STATIC\nSW1(config-arp-nacl)# permit ip host 192.168.1.5 mac host 0011.2233.4455\nSW1(config)# ip arp inspection filter STATIC vlan 10')],
        ['rate', 'حد المعدل', P('البورت untrusted بيتحدد بـ `15` ARP في الثانية افتراضيًا، وزيادته بتقفل البورت (`err-disabled`).') +
          DRILL('البورت اللي ناحية السويتش التاني، trusted ولا untrusted؟', 'trusted، عشان الـ ARP اللي معدي بين السويتشات ما يتفحصش تاني.')],
      ],
      cards: [['DAI بيقارن بـ؟', 'DHCP snooping binding'], ['الأمر؟', 'ip arp inspection vlan'], ['الـ uplink؟', 'trusted'], ['الحد الافتراضي؟', '15 ARP/ثانية']],
      quiz: [['DAI من غير snooping؟', ['مفيش binding table', 'يشتغل', 'أسرع'], 'محتاجه.'], ['ARP كاذب؟', ['يتمنع', 'يعدّي', 'يتسجّل'], 'لو ما طابقش.'], ['الأجهزة الثابتة؟', ['ARP ACL', 'NAT', 'VLAN'], 'ما عندهاش binding.']],
    },
    {
      id: 'm-10', title: 'الدرس 116: AAA و 802.1X', secs: [
        ['aaa', 'التلات حروف', T([['الحرف', 'معناه', 'السؤال'], ['`Authentication`', 'التحقق', 'مين إنت؟'], ['`Authorization`', 'الصلاحيات', 'إنت مسموحلك بإيه؟'], ['`Accounting`', 'التسجيل', 'عملت إيه؟']])],
        ['proto', 'RADIUS و TACACS+', T([['', 'RADIUS', 'TACACS+'], ['المعيار', 'مفتوح', 'Cisco'], ['البروتوكول', 'UDP 1812/1813', 'TCP 49'], ['التشفير', 'الباسورد بس', 'الـ packet كله'], ['الفصل', 'auth و authz مع بعض', 'AAA منفصلة']]) +
          TIP('TACACS+ أنسب لإدارة الأجهزة، و RADIUS للـ users والـ wireless.')],
        ['dot1x', '802.1X', P('بتخلي البورت **مقفول** لحد ما الجهاز يثبت هويته. التلات أطراف:') +
          T([['الطرف', 'هو إيه'], ['`Supplicant`', 'الجهاز اللي عايز يتوصل'], ['`Authenticator`', 'السويتش أو الـ AP'], ['`Authentication server`', 'سيرفر RADIUS']]) +
          P('بيستخدم `EAP` لنقل بيانات الدخول.')],
      ],
      cards: [['AAA؟', 'Authentication, Authorization, Accounting'], ['RADIUS بورت؟', 'UDP 1812/1813'], ['TACACS+ بورت؟', 'TCP 49'], ['supplicant؟', 'الجهاز العميل']],
      quiz: [['TACACS+ بيشفّر؟', ['الـ packet كله', 'الباسورد بس', 'مفيش'], 'RADIUS الباسورد بس.'], ['الـ Authenticator في 802.1X؟', ['السويتش', 'الـ PC', 'السيرفر'], 'بيحرس البورت.'], ['Accounting؟', ['تسجيل اللي حصل', 'الدخول', 'الصلاحيات'], 'عملت إيه.']],
    },
    {
      id: 'm-11', title: 'الدرس 117: AAA Authentication على الراوتر', secs: [
        ['local', 'بالـ local database', CODE('R1(config)# username admin secret MyPass1\nR1(config)# aaa new-model\nR1(config)# aaa authentication login default local\nR1(config)# line vty 0 4\nR1(config-line)# login authentication default') +
          P('`aaa new-model` بيفعّل AAA. بعدها `login authentication` بيشتغل من الـ method list.')],
        ['radius', 'بـ RADIUS', CODE('R1(config)# radius server RAD1\nR1(config-radius-server)# address ipv4 192.168.1.50\nR1(config-radius-server)# key SharedKey1\nR1(config)# aaa authentication login default group radius local') +
          TIP('الـ `local` في الآخر **fallback**: لو الـ RADIUS مش شغّال تقدر تدخل بالـ local. من غيره ممكن تتقفل برّا الجهاز.')],
        ['verify', 'التأكد', CODE('R1# show aaa servers\nR1# debug aaa authentication') +
          DRILL('ليه نكتب `local` بعد `group radius`؟', 'عشان لو السيرفر وقع لسه نقدر ندخل بحساب محلي.')],
      ],
      cards: [['تفعيل AAA؟', 'aaa new-model'], ['الـ fallback؟', 'local بعد group radius'], ['server RADIUS؟', 'radius server']],
      quiz: [['أول أمر؟', ['aaa new-model', 'login local', 'radius'], 'بيشغّل AAA.'], ['ليه local آخر القايمة؟', ['fallback', 'سرعة', 'تشفير'], 'لو السيرفر وقع.'], ['method list بتتحط على؟', ['line vty', 'interface', 'router ospf'], 'login authentication.']],
    },
    {
      id: 'm-12', title: 'الدرس 118: AAA على السويتش و 802.1X', secs: [
        ['login', 'الدخول للسويتش', P('نفس الراوتر: `aaa new-model` و `aaa authentication login default group radius local`.')],
        ['dot1x', 'إعداد 802.1X على البورتات', CODE('SW1(config)# aaa new-model\nSW1(config)# radius server RAD1\nSW1(config-radius-server)# address ipv4 192.168.1.50\nSW1(config-radius-server)# key SharedKey1\nSW1(config)# aaa authentication dot1x default group radius\nSW1(config)# dot1x system-auth-control\nSW1(config)# interface fa0/1\nSW1(config-if)# switchport mode access\nSW1(config-if)# authentication port-control auto\nSW1(config-if)# dot1x pae authenticator') +
          OL(['فعّل AAA وعرّف السيرفر.', 'فعّل 802.1X عالميًا.', 'على كل بورت: `access` و `port-control auto`.'])],
        ['verify', 'التأكد', CODE('SW1# show dot1x all\nSW1# show authentication sessions') +
          TIP('من غير ما الجهاز يثبت هويته، البورت بيسمح بـ `EAPOL` بس: مفيش traffic تاني.')],
      ],
      cards: [['تفعيل 802.1X؟', 'dot1x system-auth-control'], ['البورت؟', 'authentication port-control auto'], ['قبل الـ auth؟', 'EAPOL بس']],
      quiz: [['الـ 802.1X بيتطبق؟', ['على البورت', 'على الـ VLAN', 'على الـ router'], 'access port.'], ['port-control auto معناه؟', ['لازم auth', 'مفتوح', 'مقفول'], 'يتحقق الأول.'], ['قبل الـ auth يعدّي؟', ['EAPOL', 'كل حاجة', 'DNS'], 'بس.']],
    },
    {
      id: 'm-13', title: 'الدرس 119: مقدمة في Firewalls', secs: [
        ['what', 'الفكرة', P('الـ `firewall` بيتحكم في الـ traffic بين شبكات حسب قواعد، وبيحمي الشبكة الداخلية من الخارجية.')],
        ['types', 'الأنواع', T([['النوع', 'بيفحص إيه'], ['`Packet filter` (زي ACL)', 'كل packet لوحده'], ['`Stateful`', 'حالة الـ connection: الرد على طلب خارج يعدّي'], ['`Application / proxy`', 'محتوى التطبيق'], ['`NGFW`', 'stateful + IPS + تطبيقات + threat']])],
        ['zones', 'المناطق', FIG(flow(['Outside: الإنترنت', 'Firewall', 'DMZ: سيرفرات عامة', 'Inside: الشبكة الداخلية']), '') +
          L(['`Inside` ← `Outside`: ممنوع غالبًا.', '`Inside` → `Outside`: مسموح، والرد يعدّي تلقائيًا (stateful).', '`DMZ`: السيرفرات اللي الإنترنت لازم يوصلها.'])],
        ['ips', 'IPS', P('الـ `IPS` بيكتشف الهجمات ويمنعها فورًا، بعكس الـ `IDS` اللي بينبّه بس.') +
          DRILL('الفرق بين Stateful و Packet filter؟', 'الـ stateful بيفتكر الـ connections، فالرد على طلب خارج بيعدّي من غير قاعدة. الـ packet filter بيفحص كل packet لوحده.')],
      ],
      cards: [['stateful؟', 'بيفتكر حالة الـ connection'], ['DMZ؟', 'منطقة السيرفرات العامة'], ['IPS؟', 'يكتشف ويمنع'], ['NGFW؟', 'firewall متقدم']],
      quiz: [['Stateful بيسمح بـ؟', ['الرد على الطلب الخارج', 'كل حاجة', 'مفيش'], 'بيفتكر الجلسة.'], ['IPS مقابل IDS؟', ['IPS بيمنع', 'IDS بيمنع', 'سواء'], 'IDS بينبّه بس.'], ['DMZ فيها؟', ['سيرفرات عامة', 'الأجهزة الداخلية', 'الراوترات'], 'الإنترنت يوصلها.']],
    },
    {
      id: 'm-14', title: 'الدرس 120: مقدمة في VPN', secs: [
        ['what', 'الفكرة', P('الـ `VPN` بيعمل **نفق مشفّر** عبر الإنترنت، فتتصل بشبكة بعيدة كأنك فيها، والـ traffic ما يتقراش في الطريق.')],
        ['types', 'نوعين', T([['النوع', 'مين يتصل', 'مثال'], ['`Site-to-site`', 'شبكة بشبكة', 'فرعين الشركة'], ['`Remote access`', 'مستخدم بشبكة', 'موظف من البيت']])],
        ['ipsec', 'IPsec', T([['الجزء', 'بيعمل'], ['`IKE`', 'يتفق على المفاتيح والإعدادات'], ['`ESP`', 'يشفّر ويتحقق'], ['`AH`', 'يتحقق بس، مش بيشفّر'], ['`AES`', 'خوارزمية التشفير'], ['`SHA`', 'التحقق من سلامة البيانات'], ['`DH`', 'تبادل المفاتيح']]) +
          TIP('الـ `GRE` بيعمل نفق لكن **بدون تشفير**. لازم IPsec معاه.')],
        ['ssl', 'SSL VPN', P('الموظف يوصل بالمتصفح أو `client`، بدون إعداد معقّد. شائع في الـ remote access. الـ site-to-site غالبًا IPsec.') +
          DRILL('فرعين محتاجين اتصال دايم ومشفّر. أنهي VPN؟', '`Site-to-site` بـ `IPsec`.')],
      ],
      cards: [['VPN؟', 'نفق مشفّر عبر الإنترنت'], ['site-to-site؟', 'شبكة بشبكة'], ['ESP؟', 'يشفّر'], ['GRE؟', 'نفق من غير تشفير']],
      quiz: [['الموظف من البيت؟', ['remote access', 'site-to-site', 'GRE'], 'مستخدم بشبكة.'], ['الـ GRE بيشفّر؟', ['لأ', 'أيوه', 'أحيانًا'], 'محتاج IPsec.'], ['IKE بيعمل؟', ['يتفق على المفاتيح', 'يشفّر', 'يوجّه'], 'مرحلة التفاوض.']],
    },
  ];
};
