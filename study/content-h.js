// Unit 4: IP Connectivity, part 2 (Routing). Nine lessons.
module.exports = ({ P, TIP, L, OL, T, FIG, flow, CODE }) => {
  const DRILL = (question, answer) => P(`✏️ **جرّب:** ${question}`) + `<details><summary>الحل</summary>${P(answer)}</details>`;
  const topo = FIG(flow(['H1 192.168.1.1', 'R1', 'R2', 'H2 192.168.2.2']), 'R1 و R2 بينهم 192.168.12.0/24');

  return [
    {
      id: 'h-01', title: 'الدرس 54: الـ Default Gateway', secs: [
        ['what', 'الفكرة', P('الـ host لو عايز يبعت **برة** شبكته، يبعت لـ `default gateway`: راوتر أو `multilayer switch`.')],
        ['how', 'بيعرف إزاي', P('بيقارن عنوانه وعنوان الهدف بالـ `subnet mask` (`255.255.255.0`):') +
          T([['الهدف', 'المقارنة مع `192.168.1.1`', 'يعمل ARP لمين'], ['`192.168.1.2`', 'نفس الشبكة', 'للهدف نفسه'], ['`192.168.2.1`', 'شبكة تانية', 'للـ gateway `192.168.1.254`']])],
        ['key', 'أهم نقطة', FIG(flow(['H1', 'gateway 192.168.1.254', 'الهدف 192.168.2.1']), 'برة الشبكة') +
          TIP('الـ frame بيروح بـ **MAC الراوتر**، لكن الـ IP packet جواه هدفه لسه `192.168.2.1`.')],
        ['ex', 'تمرين', DRILL('جهاز `10.1.1.20/26`. هل `10.1.1.70` في نفس الشبكة؟', 'لأ. الـ `/26` هنا من `.0` لـ `.63`، و `.70` في اللي بعدها. يبعت للـ gateway.')],
      ],
      cards: [['default gateway؟', 'راوتر الخروج من الشبكة'], ['هدف برة الشبكة: ARP لمين؟', 'الـ gateway'], ['الـ IP الهدف بيتغير عند الـ gateway؟', 'لأ']],
      quiz: [['الجهاز بيعرف الهدف local إزاي؟', ['الـ subnet mask', 'الـ MAC', 'DNS'], ''], ['من غير gateway الجهاز يقدر؟', ['يكلم شبكته بس', 'يكلم أي حد', 'ولا حاجة'], '']],
    },
    {
      id: 'h-02', title: 'الدرس 55: Static Route', secs: [
        ['why', 'المشكلة', P('الراوتر بيعرف الشبكات **المتوصلة فيه بس**. أي شبكة تانية: يرمي الـ packet. فبنقوله الطريق بإيدينا.') +
          FIG(flow(['HQ 192.168.12.1', 'Branch 192.168.12.2', 'شبكة 2.2.2.0/24']), '')],
        ['cmd', 'الأمر', CODE('HQ# ping 2.2.2.2\n.....   Success rate is 0 percent\n\nHQ(config)# ip route 2.2.2.0 255.255.255.0 192.168.12.2\n\nHQ# show ip route\nS  2.2.2.0 [1/0] via 192.168.12.2') +
          T([['الجزء', 'معناه'], ['`2.2.2.0`', 'الشبكة المطلوبة'], ['`255.255.255.0`', 'الـ mask بتاعها'], ['`192.168.12.2`', '`next hop`: أبعت لمين']]) +
          TIP('متنساش طريق **الرجوع**. لو الطرف التاني ميعرفش شبكتك، الـ ping هيفشل.')],
        ['def', 'Default Route', P('الإنترنت فيه شبكات كتير جدًا. سطر واحد يقول: أي حاجة متعرفهاش ابعتها لـ `ISP`.') +
          CODE('HQ(config)# ip route 0.0.0.0 0.0.0.0 1.2.3.1') + P('بيظهر `S*`، ويبقى `gateway of last resort`.')],
        ['lpm', 'أدق سطر يكسب', P('الهدف `192.168.1.140` والتلاتة دول يغطوه:') +
          T([['السطر', 'via', 'يكسب؟'], ['`192.168.0.0/16`', '`10.1.1.2`', 'لأ'], ['`192.168.1.0/24`', '`10.2.2.2`', 'لأ'], ['`192.168.1.128/25`', '`10.3.3.2`', '✅ الأطول']]) +
          TIP('`longest prefix match`: أطول mask هو اللي يتنفذ.')],
        ['bad', 'العيب', P('مع راوترات كتير هتكتب routes كتير، ولو لينك وقع مفيش تحويل لوحده. هنا ييجي `dynamic routing`.') +
          DRILL('اكتب على `Branch` route لشبكة `1.2.3.0/24` عن طريق `HQ`.', '`ip route 1.2.3.0 255.255.255.0 192.168.12.1`')],
      ],
      cards: [['أمر static route؟', 'ip route network mask next-hop'], ['default route؟', 'ip route 0.0.0.0 0.0.0.0 next-hop'], ['S في الجدول؟', 'static'], ['longest prefix match؟', 'أدق mask يكسب']],
      quiz: [['راوتر مش لاقي أي route؟', ['يرمي الـ packet', 'يعمل flood', 'يبعت لكل الجيران'], 'غير السويتش.'], ['10.1.1.5 مع /8 و /24 يغطوه؟', ['/24', '/8', 'الاتنين'], '']],
    },
    {
      id: 'h-03', title: 'الدرس 56: Floating Static Route', secs: [
        ['idea', 'الفكرة', P('`static route` الـ `AD` بتاعه `1`، فبيكسب أي routing protocol. لو عايزه **احتياطي** بس، ارفع الـ `AD`. اسمه `floating static route`.') +
          T([['الطريق', 'عن طريق', 'AD'], ['الأساسي (`RIP`)', '`R2`', '120'], ['الاحتياطي (static)', '`R3`', '121']])],
        ['cfg', 'الإعداد', CODE('R1(config)# ip route 192.168.23.0 255.255.255.0 192.168.13.3 121') +
          P('الرقم اللي في الآخر هو الـ `AD`.')],
        ['see', 'شكله في الجدول', CODE('! الأساسي شغال\nR 192.168.23.0/24 [120/1] via 192.168.12.2\n\n! الأساسي وقع\nS 192.168.23.0/24 [121/0] via 192.168.13.3') +
          TIP('طول ما الأساسي موجود، الاحتياطي **مستخبي** ومش ظاهر في `show ip route`. ولما الأساسي يرجع يتشال.')],
        ['ex', 'تمرين', DRILL('الأساسي `OSPF`. اكتب احتياطي لـ `10.5.0.0/16` عن طريق `10.0.0.9`.', 'أي `AD` أكبر من `110`، مثلًا: `ip route 10.5.0.0 255.255.0.0 10.0.0.9 111`')],
      ],
      cards: [['floating static؟', 'static احتياطي بـ AD عالي'], ['AD احتياطي لـ RIP؟', 'أكبر من 120'], ['AD احتياطي لـ OSPF؟', 'أكبر من 110']],
      quiz: [['static بـ AD 1 مع RIP لنفس الشبكة؟', ['static يكسب', 'RIP يكسب', 'الاتنين'], ''], ['الأساسي EIGRP، احتياطي AD؟', ['95', '1', '80'], 'أكبر من 90.']],
    },
    {
      id: 'h-04', title: 'الدرس 57: رحلة الـ Packet خطوة خطوة', secs: [
        ['top', 'الشبكة', topo + P('`routing` هنا يعني **تمرير** الـ packet من interface لـ interface، مش تعلم الطرق.')],
        ['h1', 'H1', OL(['الهدف local؟ لأ، يبقى gateway `192.168.1.254`.', 'يعرف MAC الـ gateway من `ARP table` (`arp -a`)، أو يبعت `ARP request`.', 'يبعت frame.'])],
        ['r1', 'R1', OL(['يفحص الـ `FCS`. غلط؟ يرمي.', 'الـ MAC الهدف بتاعه؟ (أو broadcast/multicast بيسمعه).', 'يفك الـ frame ويرميه.', 'يفحص `header checksum`.', 'يدور في الـ `routing table`: `192.168.2.0/24 via 192.168.12.2`.', 'يدور تاني على `192.168.12.2` يطلع من أنهي port (`recursive lookup`).', 'ينقص `TTL` بواحد ويحسب الـ checksum من جديد.', '`ARP` لـ `192.168.12.2`، ويعمل **frame جديد** ويبعت.'])],
        ['r2', 'R2 و H2', P('`R2` يعمل نفس الخطوات، بس الشبكة `connected`، فيعمل `ARP` لـ `H2` نفسه. `H2` يلاقي الـ MAC والـ IP بتوعه، ويبص على `protocol field` (TCP ولا UDP).')],
        ['table', 'إيه بيتغير', T([['', '`MAC` المصدر والهدف', '`IP` المصدر والهدف', '`TTL`'], ['كل hop', '**بيتغيروا**', 'ثابتين', 'ينقص 1']]) +
          TIP('ده سؤال امتحان مشهور. (استثناء الـ IP: لما يكون فيه `NAT`.)') +
          DRILL('الـ frame من `R1` لـ `R2`: MAC المصدر والهدف إيه؟ و IP؟', 'MAC: من `R1` (الـ port ناحية `R2`) لـ `R2`. IP: من `192.168.1.1` لـ `192.168.2.2`.')],
        ['codes', 'أكواد الجدول', T([['الكود', 'معناه'], ['`C`', 'شبكة متوصلة'], ['`L`', 'عنوان الراوتر نفسه `/32`'], ['`S`', 'static'], ['`O` / `D` / `R`', 'OSPF / EIGRP / RIP']])],
      ],
      cards: [['بيتغير كل hop؟', 'MAC و TTL'], ['ثابت في الطريق؟', 'IP المصدر والهدف'], ['L في الجدول؟', 'local /32'], ['recursive lookup؟', 'دور على طريق للـ next hop']],
      quiz: [['FCS غلط؟', ['الـ frame يترمي', 'الراوتر يصلحه', 'يطلب إعادة'], 'Ethernet مبيصلحش.'], ['TTL داخل R1 بـ 128 بعد R2؟', ['126', '128', '127'], '']],
    },
    {
      id: 'h-05', title: 'الدرس 58: Router on a Stick', secs: [
        ['idea', 'الفكرة', P('كل `VLAN` شبكة لوحدها، ومحتاجين راوتر بينهم. بدل port لكل VLAN: **كابل واحد** `trunk`، والراوتر يعمل `sub-interfaces`.') +
          FIG(flow(['VLAN 10 و 20', 'SW1', 'trunk (802.1Q)', 'R1 fa0/0.10 و .20']), '')],
        ['sw', 'السويتش', CODE('SW1(config)# interface fa0/3\nSW1(config-if)# switchport trunk encapsulation dot1q\nSW1(config-if)# switchport mode trunk\nSW1(config-if)# switchport trunk allowed vlan 10,20') +
          P('سطر `encapsulation` بيتكتب بس في السويتشات اللي بتدعم `ISL` كمان.')],
        ['r', 'الراوتر', CODE('R1(config)# interface fa0/0\nR1(config-if)# no shutdown\nR1(config)# interface fa0/0.10\nR1(config-subif)# encapsulation dot1Q 10\nR1(config-subif)# ip address 192.168.10.254 255.255.255.0\nR1(config)# interface fa0/0.20\nR1(config-subif)# encapsulation dot1Q 20\nR1(config-subif)# ip address 192.168.20.254 255.255.255.0') +
          L(['`encapsulation dot1Q 10` هو اللي بيربط الـ sub-interface بالـ VLAN. رقم `.10` مجرد اسم.', 'الـ gateway بتاع أجهزة كل VLAN هو IP الـ sub-interface بتاعها.', 'متنساش `no shutdown` على الـ port الأساسي.'])],
        ['pro', 'ميزة وعيب', T([['ميزة', 'عيب'], ['رخيص: أي سويتش L2', 'الراوتر `single point of failure`، والترافيك طالع ونازل على نفس الكابل']]) +
          DRILL('أضف `VLAN 30` بشبكة `192.168.30.0/24`.', '`interface fa0/0.30` ثم `encapsulation dot1Q 30` ثم `ip address 192.168.30.254 255.255.255.0`، وأضف 30 للـ allowed على السويتش بـ `switchport trunk allowed vlan add 30`.')],
      ],
      cards: [['router on a stick؟', 'كابل trunk واحد و sub-interfaces'], ['أمر ربط الـ VLAN؟', 'encapsulation dot1Q'], ['gateway الجهاز؟', 'IP الـ sub-interface']],
      quiz: [['لينك السويتش للراوتر؟', ['trunk', 'access', 'routed'], ''], ['نسيت encapsulation؟', ['الراوتر ميعرفش الـ VLAN', 'يشتغل عادي', 'السويتش يقفل'], '']],
    },
    {
      id: 'h-06', title: 'الدرس 59: InterVLAN Routing', secs: [
        ['opts', '3 طرق', T([['الطريقة', 'الجهاز', 'امتى'], ['`Router on a stick`', 'راوتر + سويتش L2', 'شبكة صغيرة'], ['`SVI`', '`multilayer switch`', 'أكتر من port في الـ VLAN'], ['`Routed port`', '`multilayer switch`', 'port واحد للشبكة دي']])],
        ['svi', 'SVI', CODE('SW1(config)# ip routing\nSW1(config)# interface vlan 10\nSW1(config-if)# ip address 192.168.10.254 255.255.255.0\nSW1(config-if)# no shutdown\nSW1(config)# interface vlan 20\nSW1(config-if)# ip address 192.168.20.254 255.255.255.0\nSW1(config-if)# no shutdown') +
          TIP('لو نسيت `ip routing` السويتش مش هيعمل routing table.')],
        ['up', 'SVI امتى تبقى up/up', OL(['الـ VLAN موجودة و active.', 'فيه port واحد على الأقل (access أو trunk) شايل الـ VLAN، شغال وفي `forwarding`.']) +
          P('`switchport autostate exclude` على port يخليه مايأثرش على حالة الـ SVI.')],
        ['routed', 'Routed Port', CODE('SW3(config)# interface fa0/16\nSW3(config-if)# no switchport\nSW3(config-if)# ip address 192.168.10.254 255.255.255.0') +
          L(['مش تابع لأي VLAN.', 'مبيدعمش `sub-interfaces` زي الراوتر.'])],
        ['rp', 'Routing Protocols', P('الـ `multilayer switch` يقدر يشغل `OSPF` و `EIGRP` سواء على `SVI` أو `routed port`.')],
        ['ex', 'تمرين', DRILL('SVI بتاع VLAN 10 حالتها `up/down`. السبب؟', 'مفيش port شغال في VLAN 10 (أو الـ VLAN مش موجودة). اتأكد بـ `show vlan brief`.')],
      ],
      cards: [['SVI؟', 'interface افتراضي للـ VLAN'], ['أمر تشغيل الـ routing؟', 'ip routing'], ['تحويل port لـ L3؟', 'no switchport']],
      quiz: [['SVI up/down غالبًا؟', ['مفيش port active في الـ VLAN', 'IP غلط', 'كابل console'], ''], ['routed port يدعم sub-interfaces على السويتش؟', ['لأ', 'أيوه', 'في access بس'], '']],
    },
    {
      id: 'h-07', title: 'الدرس 60: Traceroute', secs: [
        ['why', 'ليه', P('`ping` يقولك فيه مشكلة. `traceroute` يقولك **فين**: كل راوتر في الطريق.')],
        ['ttl', 'الحيلة: TTL', P('كل راوتر ينقص `TTL` بواحد، ولما يوصل 0 يرمي ويرد `TTL exceeded`.') +
          T([['probe', 'مين يرد', 'الرد'], ['`TTL=1`', '`R1`', '`TTL exceeded`'], ['`TTL=2`', '`R2`', '`TTL exceeded`'], ['`TTL=3`', '`R3`', '`TTL exceeded`'], ['`TTL=4`', 'الهدف', 'وصلنا']]) +
          P('كل قيمة بتتبعت 3 مرات عشان متوسط الوقت.')],
        ['os', 'حسب النظام', T([['النظام', 'الأمر', 'بيبعت'], ['Windows', '`tracert`', '`ICMP`'], ['Linux', '`traceroute`', '`UDP` (من port 33434)'], ['Cisco IOS', '`traceroute`', '`UDP`']]) +
          CODE('R1# traceroute 192.168.3.1 probe 1\n  1 192.168.12.2 0 msec\n  2 192.168.23.3 4 msec\n  3 192.168.3.1 0 msec') +
          P('بطيء على Cisco بسبب DNS lookup: `no ip domain-lookup`. للإلغاء `Ctrl+Shift+6`.')],
        ['read', 'قراءة النتيجة', T([['اللي تشوفه', 'معناه'], ['`* * *`', 'مفيش رد: مفيش طريق، أو firewall/ACL'], ['`!H`', '`host unreachable`: الراوتر ده ميعرفش الهدف']])],
        ['back', 'طريق الرجوع', P('ممكن الفشل يكون لأن الراوترات مش عارفة ترد **لمصدرك**.') +
          CODE('R1# traceroute 192.168.3.1 source loopback 0') +
          DRILL('الـ trace وقف بعد `R2`. تبص فين؟', 'على `R3` وما بعده: هل عنده طريق للهدف، وطريق رجوع للمصدر؟')],
      ],
      cards: [['traceroute بيعتمد على؟', 'TTL'], ['Windows بيبعت؟', 'ICMP'], ['Cisco بيبعت؟', 'UDP'], ['!H؟', 'unreachable']],
      quiz: [['أول probe الـ TTL؟', ['1', '255', '30'], ''], ['الأمر على Windows؟', ['tracert', 'traceroute', 'trace'], '']],
    },
    {
      id: 'h-08', title: 'الدرس 61: Administrative Distance', secs: [
        ['q', 'السؤال', P('`OSPF` و `EIGRP` بيدوا طريقين **لنفس الشبكة**. نصدق مين؟ الأقل `AD`.')],
        ['tbl', 'الجدول (احفظه)', T([['المصدر', 'AD'], ['`Connected`', '0'], ['`Static`', '1'], ['`EIGRP`', '90'], ['`OSPF`', '110'], ['`RIP`', '120']]) + TIP('**الأقل يكسب.**')],
        ['br', 'الأقواس', CODE('R 2.2.2.0 [120/1] via 192.168.12.2\nS 3.3.3.0 [1/0]   via 192.168.13.3') +
          P('`[AD/metric]`. الـ metric في `RIP` = `hop count`.')],
        ['order', 'ترتيب القرار', OL(['**أطول prefix** وقت تمرير الـ packet.', 'لنفس الشبكة بنفس الـ mask: **أقل AD**.', 'لنفس البروتوكول: **أقل metric**.']) +
          DRILL('`10.0.0.0/24` من `RIP` و `10.0.0.0/16` من `EIGRP`. الهدف `10.0.0.5`؟', 'طريق `RIP`، لأن `/24` أطول. الـ AD بيقارن نفس الـ prefix بس.')],
      ],
      cards: [['AD connected؟', '0'], ['AD static؟', '1'], ['AD EIGRP / OSPF / RIP؟', '90 / 110 / 120'], ['[120/1]؟', 'AD / metric']],
      quiz: [['OSPF و EIGRP لنفس الشبكة؟', ['EIGRP', 'OSPF', 'الاتنين'], ''], ['أقل AD بعد connected؟', ['static', 'EIGRP', 'OSPF'], '']],
    },
    {
      id: 'h-09', title: 'الدرس 62: مزايا وعيوب Route Summarization', secs: [
        ['what', 'الفكرة', P('سطر واحد يمثل شبكات كتير. اسمه كمان `aggregation` أو `supernetting`. الحساب اتشرح في الدرس 52.') +
          CODE('R1(config)# interface g0/1\nR1(config-if)# ip summary-address rip 172.16.0.0 255.255.0.0\n\nR2# show ip route rip\nR 172.16.0.0/16 [120/1] via 192.168.12.1')],
        ['good', 'المزايا', L(['`memory` أقل: جدول أصغر.', '`bandwidth` و `CPU` أقل.', '**استقرار**: لو شبكة واحدة وقعت، الملخص يفضل معلن ومفيش updates.', 'الملخص بيتشال بس لما **كل** الشبكات اللي تحته تقع.'])],
        ['bad1', 'عيب 1: ترافيك لشبكات مش موجودة', P('`172.16.4.4` جوه `/16` بس مش موجودة. `R2` يبعتها لـ `R1`، و `R1` يرميها.') +
          CODE('R2# ping 172.16.4.4\nU.U.U    ! U = unreachable')],
        ['bad2', 'عيب 2: Sub-optimal routing', T([['`R2` عنده', 'عن طريق'], ['`172.16.0.0/16` (ملخص)', '`R1` مباشرة'], ['`172.16.1.0/24` (مفصل)', '`R3` ثم `R1`']]) +
          P('هيختار `R3` عشان `/24` أدق، حتى لو الطريق أطول.') +
          DRILL('ملخص معلن لـ 4 شبكات وواحدة وقعت. الجيران هيعرفوا؟', 'لأ. الملخص فاضل طالما فيه شبكة واحدة شغالة.')],
      ],
      cards: [['summarization اسمه كمان؟', 'supernetting'], ['U في ping؟', 'unreachable'], ['امتى الملخص يختفي؟', 'لما كل الشبكات تحته تقع']],
      quiz: [['ميزة مش من مزايا summarization؟', ['تشفير الترافيك', 'جدول أصغر', 'استقرار'], ''], ['ملخص /16 ومفصل /24 للهدف؟', ['المفصل /24', 'الملخص', 'الأقدم'], '']],
    },
  ];
};
