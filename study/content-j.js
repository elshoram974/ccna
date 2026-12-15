// Unit 4 end and Unit 5 start: Gateway Redundancy, DHCP, SNMP. Eight lessons.
module.exports = ({ P, TIP, L, OL, T, FIG, flow, CODE }) => {
  const DRILL = (question, answer) => P(`✏️ **جرّب:** ${question}`) + `<details><summary>الحل</summary>${P(answer)}</details>`;

  return [
    {
      id: 'j-01', title: 'الدرس 74: Gateway Redundancy: HSRP و VRRP و GLBP', secs: [
        ['why', 'المشكلة', P('الـ PC عنده default gateway **واحد** بس. لو الـ gateway ده وقع، الـ PC مش هيخرج من شبكته حتى لو فيه راوتر تاني شغّال.') +
          FIG(flow(['PC: gateway = 192.168.1.3 (افتراضي)', 'SW1 و SW2 يتشاركوا العنوان ده', 'الباقي يطلع للشبكات التانية']), 'الحل: gateway افتراضي')],
        ['how', 'الحل', P('راوترين (أو multilayer switches) بيتشاركوا **عنوان IP افتراضي** ومعاه `virtual MAC`. واحد هو الـ `active` والتاني احتياطي. لو الـ active وقع، التاني يمسك العنوان والـ PC ما يحسش.')],
        ['proto', 'التلات بروتوكولات', T([['البروتوكول', 'مين صنعه', 'الأدوار', 'مميزات'], ['`HSRP`', 'Cisco', 'Active / Standby', 'الأشهر'], ['`VRRP`', 'IEEE (معياري)', 'Master / Backup', 'يشتغل مع أجهزة شركات تانية'], ['`GLBP`', 'Cisco', 'AVG + AVFs', 'بيوزّع الحمل بين الراوترات']])],
        ['cfg', 'إعداد HSRP', CODE('SW1(config-if)# standby 1 ip 192.168.1.3\nSW1(config-if)# standby 1 priority 110\nSW1(config-if)# standby 1 preempt\n\nSW1# show standby brief') +
          L(['الـ `priority` الافتراضي `100`، والأعلى هو الـ active.', 'من غير `preempt` الراوتر الأقوى مش بياخد الدور لو رجع بعد ما التاني استلم.', 'الـ `hello` كل 3 ثواني والـ `hold` 10.'])],
      ],
      cards: [['ليه gateway افتراضي؟', 'لو الـ gateway وقع الـ PC يفضل شغّال'], ['HSRP نوعه؟', 'Cisco'], ['VRRP؟', 'معياري IEEE'], ['GLBP؟', 'Cisco وبيوزّع الحمل'], ['الـ priority الافتراضي؟', '100']],
      quiz: [['الـ PC بيستخدم كـ gateway؟', ['العنوان الافتراضي', 'عنوان SW1', 'عنوان SW2'], 'الاتنين بيتشاركوه.'], ['البروتوكول المعياري؟', ['VRRP', 'HSRP', 'GLBP'], 'الباقي Cisco.'], ['مين اللي يوزّع الحمل؟', ['GLBP', 'HSRP', 'VRRP'], 'بيستخدم أكتر من gateway في نفس الوقت.']],
    },
    {
      id: 'j-02', title: 'الدرس 75: مقدمة في DHCP', secs: [
        ['what', 'يعني إيه DHCP', P('`DHCP` بيدّي الجهاز **إعداداته أوتوماتيك**: IP و mask و default gateway و DNS. من غيره لازم تكتب كل ده بإيدك على كل جهاز.')],
        ['dora', 'الـ DORA', FIG(flow(['Discover: الجهاز يصرخ: مين DHCP server؟', 'Offer: السيرفر يعرض عنوان', 'Request: الجهاز يقول: عايز العنوان ده', 'Acknowledge: السيرفر يأكد']), 'الـ 4 خطوات') +
          P('أول رسالتين broadcast، لأن الجهاز لسه معندوش IP. بيستخدموا `UDP` بورت `67` (server) و `68` (client).')],
        ['lease', 'الـ Lease', P('العنوان **بيتأجّر** لمدة (الافتراضي في Cisco يوم). قبل ما يخلص، الجهاز يجدد. ولو مفيش DHCP server، ويندوز بياخد عنوان من `169.254.x.x` (`APIPA`) ويقدر يكلّم نفس الشبكة بس.') +
          TIP('لو شفت `169.254` على جهاز، يبقى مفيش DHCP وصله.')],
        ['opts', 'السيرفر بيدّي إيه', T([['الإعداد', 'مثال'], ['`IP` و `mask`', '192.168.1.50 / 255.255.255.0'], ['`Default gateway`', '192.168.1.1'], ['`DNS`', '8.8.8.8'], ['`Lease time`', '24 ساعة']])],
      ],
      cards: [['DORA؟', 'Discover, Offer, Request, Acknowledge'], ['بورتات DHCP؟', 'UDP 67 و 68'], ['APIPA؟', '169.254.x.x'], ['الـ lease؟', 'مدة تأجير العنوان']],
      quiz: [['أول رسالة؟', ['Discover', 'Offer', 'Request'], 'الجهاز بيدوّر على سيرفر.'], ['169.254.x.x معناها؟', ['مفيش DHCP', 'DHCP شغّال', 'IP ثابت'], 'عنوان APIPA.'], ['Discover بيتبعت؟', ['broadcast', 'unicast', 'multicast بس'], 'الجهاز معندوش IP لسه.']],
    },
    {
      id: 'j-03', title: 'الدرس 76: إعداد DHCP Server على Cisco', secs: [
        ['cfg', 'الإعداد', CODE('R1(config)# ip dhcp excluded-address 192.168.1.1 192.168.1.10\nR1(config)# ip dhcp pool LAN\nR1(dhcp-config)# network 192.168.1.0 255.255.255.0\nR1(dhcp-config)# default-router 192.168.1.1\nR1(dhcp-config)# dns-server 8.8.8.8\nR1(dhcp-config)# lease 1') +
          T([['الأمر', 'بيعمل إيه'], ['`excluded-address`', 'عناوين السيرفر ما يوزّعهاش (الـ gateway مثلًا)'], ['`pool`', 'اسم المجموعة'], ['`network`', 'الشبكة اللي يوزّع منها'], ['`default-router`', 'الـ gateway اللي يتبعت للعميل'], ['`lease`', 'يوم']]) +
          TIP('أضف الـ `excluded-address` **قبل** الـ pool عشان السيرفر ما يوزّعش عنوان الـ gateway بالغلط.')],
        ['verify', 'التأكد', CODE('R1# show ip dhcp binding\nR1# show ip dhcp pool\nR1# show ip dhcp conflict') +
          L(['`binding`: مين خد أنهي عنوان.', '`pool`: كام عنوان اتوزّع.', '`conflict`: عناوين لقى حد تاني بيستخدمها.'])],
        ['lab', 'تمرين', DRILL('عايز الـ pool يوزّع من `10.0.0.0/24` لكن يستبعد `10.0.0.1` لـ `10.0.0.20`. اكتب أول سطرين.', '`ip dhcp excluded-address 10.0.0.1 10.0.0.20` وبعدين `ip dhcp pool X` و `network 10.0.0.0 255.255.255.0`.')],
      ],
      cards: [['أمر استبعاد عناوين؟', 'ip dhcp excluded-address'], ['أمر عرض اللي اتوزّع؟', 'show ip dhcp binding'], ['إيه default-router؟', 'الـ gateway للعميل']],
      quiz: [['الـ excluded-address بيمنع؟', ['توزيع العناوين دي', 'الـ DNS', 'الـ lease'], 'نحمي عناوين الأجهزة الثابتة.'], ['أي أمر يوريك العناوين اللي اتوزّعت؟', ['show ip dhcp binding', 'show ip route', 'show dhcp'], 'ده جدول الـ leases.'], ['الـ network في الـ pool؟', ['الشبكة المراد التوزيع منها', 'الـ gateway', 'الـ DNS'], 'مع الـ mask.']],
    },
    {
      id: 'j-04', title: 'الدرس 77: DHCP Relay Agent', secs: [
        ['why', 'المشكلة', P('الـ DHCP Discover **broadcast**، والراوتر ما يعدّيش broadcast. فلو الـ DHCP server في شبكة تانية، الطلب مش هيوصله.') +
          FIG(flow(['PC (شبكة A)', 'الراوتر + helper-address', 'DHCP Server (شبكة B)']), '')],
        ['fix', 'الحل', CODE('R1(config)# interface gigabitEthernet 0/0\nR1(config-if)# ip helper-address 192.168.20.5') +
          P('بنكتبه على الـ interface اللي **ناحية العملاء**. الراوتر يحوّل الـ broadcast لـ **unicast** للسيرفر `192.168.20.5`.') +
          TIP('الـ helper-address مش بيشتغل للـ DHCP بس: بيحوّل كمان TFTP و DNS وغيرهم.')],
        ['pool', 'الـ pool', P('السيرفر لازم يكون عنده `pool` للشبكة بتاعة العملاء، وإلا مش هيعرف يرد.')],
        ['lab', 'تمرين', DRILL('ليه الـ `ip helper-address` على interface العملاء مش على interface السيرفر؟', 'لأن الـ broadcast جاي من ناحية العملاء، والراوتر لازم يلتقطه من هناك.')],
      ],
      cards: [['relay بيعمل؟', 'يحوّل broadcast لـ unicast للسيرفر'], ['الأمر؟', 'ip helper-address'], ['بيتكتب على؟', 'interface ناحية العملاء']],
      quiz: [['ليه محتاجين relay؟', ['الراوتر ما يعدّيش broadcast', 'السيرفر بطيء', 'الـ DNS'], 'الـ Discover broadcast.'], ['الأمر؟', ['ip helper-address', 'ip dhcp relay', 'dhcp server'], 'ده اللي بيحوّل.'], ['على أي interface؟', ['ناحية العملاء', 'ناحية السيرفر', 'أي واحد'], 'من هناك جاي الطلب.']],
    },
    {
      id: 'j-05', title: 'الدرس 78: الراوتر كـ DHCP Client', secs: [
        ['why', 'الحالة', P('أحيانًا الراوتر نفسه يحتاج عنوان من الـ ISP، زي راوتر البيت اللي بياخد IP من مزوّد الإنترنت.')],
        ['cfg', 'الإعداد', CODE('R1(config)# interface gigabitEthernet 0/1\nR1(config-if)# ip address dhcp\nR1(config-if)# no shutdown\n\nR1# show ip interface brief\nR1# show dhcp lease') +
          P('بعد كده الراوتر هيبعت Discover ويخد IP، وممكن ياخد كمان default route من الـ DHCP.')],
        ['check', 'لو العنوان مجاش', L(['اتأكد إن الـ interface `up`.', 'اتأكد إن الكابل ناحية الـ ISP.', 'شوف `show dhcp lease` للـ lease الحالي.', 'جرّب `shutdown` و `no shutdown`.']) +
          DRILL('إيه الأمر اللي بيخلي interface ياخد IP من DHCP؟', '`ip address dhcp` تحت الـ interface.')],
      ],
      cards: [['راوتر كـ DHCP client؟', 'ip address dhcp'], ['عرض الـ lease؟', 'show dhcp lease']],
      quiz: [['الأمر؟', ['ip address dhcp', 'ip dhcp client', 'dhcp enable'], 'تحت الـ interface.'], ['لو الـ interface down؟', ['مش هياخد IP', 'ياخد عادي', 'ياخد APIPA'], 'لازم no shutdown.'], ['أمر عرض الـ lease؟', ['show dhcp lease', 'show ip lease', 'show ip dhcp'], 'ده اللي يظهر الإيجار.']],
    },
    {
      id: 'j-06', title: 'الدرس 79: مقدمة في SNMP', secs: [
        ['what', 'ليه SNMP', P('`SNMP` (`Simple Network Management Protocol`) بيخلّي سيرفر **يراقب** الأجهزة: الـ CPU والـ interfaces والـ traffic، وينبهك لو حصل عطل. من غيره هتدخل على كل جهاز لوحده.')],
        ['parts', 'الأجزاء', T([['الجزء', 'هو إيه'], ['`NMS` (Manager)', 'السيرفر اللي بيراقب'], ['`Agent`', 'برنامج على الجهاز بيرد'], ['`MIB`', 'قاعدة بيانات بكل القيم'], ['`OID`', 'رقم بيعرّف قيمة معينة']])],
        ['msg', 'الرسائل', T([['الرسالة', 'من لـ', 'بتعمل إيه'], ['`Get`', 'Manager لـ Agent', 'اقرا قيمة'], ['`Set`', 'Manager لـ Agent', 'غيّر قيمة'], ['`Trap`', 'Agent لـ Manager', 'تنبيه فوري، بدون تأكيد'], ['`Inform`', 'Agent لـ Manager', 'تنبيه مع تأكيد']]) +
          P('بورت الـ Agent `UDP 161`، وبورت الـ Traps `UDP 162`.')],
        ['ver', 'الإصدارات', T([['الإصدار', 'الأمان'], ['`v1`', 'community string بنص عادي'], ['`v2c`', 'community string بنص عادي'], ['`v3`', 'authentication وتشفير']]) +
          TIP('الـ community string زي password بس **بتتبعت من غير تشفير** في v1 و v2c. لو عايز أمان استخدم v3.')],
      ],
      cards: [['SNMP بيعمل؟', 'مراقبة الأجهزة'], ['Trap؟', 'تنبيه من الجهاز للسيرفر'], ['بورتات SNMP؟', '161 و 162'], ['الإصدار الآمن؟', 'v3']],
      quiz: [['تنبيه فوري من الجهاز؟', ['Trap', 'Get', 'Set'], 'يتبعت لما يحصل حدث.'], ['الـ MIB؟', ['قاعدة بيانات القيم', 'نوع cable', 'بروتوكول'], 'فيها الـ OIDs.'], ['أي إصدار فيه تشفير؟', ['v3', 'v2c', 'v1'], 'v1 و v2c بنص عادي.']],
    },
    {
      id: 'j-07', title: 'الدرس 80: إعداد SNMPv2', secs: [
        ['cfg', 'الإعداد', CODE('R1(config)# snmp-server community SECRET1 ro\nR1(config)# snmp-server community SECRET2 rw\nR1(config)# snmp-server host 192.168.1.100 version 2c SECRET1\nR1(config)# snmp-server enable traps') +
          T([['الأمر', 'بيعمل إيه'], ['`community ... ro`', 'قراءة بس'], ['`community ... rw`', 'قراءة وكتابة'], ['`host`', 'سيرفر الـ traps'], ['`enable traps`', 'شغّل التنبيهات']]) +
          TIP('الـ `rw` خطر: أي حد يعرف الـ community يقدر **يغيّر** إعدادات الجهاز. استخدم `ro` إلا لو لازم.')],
        ['verify', 'التأكد', CODE('R1# show snmp\nR1# show snmp community') +
          DRILL('عايز سيرفر `10.0.0.9` يقدر يقرا بس بالـ community `MON`. اكتب الأمر.', '`snmp-server community MON ro`')],
      ],
      cards: [['community للقراءة؟', 'ro'], ['للقراءة والكتابة؟', 'rw'], ['إرسال traps لـ؟', 'snmp-server host']],
      quiz: [['community بـ ro تسمح بـ؟', ['القراءة', 'الكتابة', 'الاتنين'], 'read-only.'], ['الأخطر؟', ['rw', 'ro', 'trap'], 'ممكن يغيّر الإعدادات.'], ['أمر عرض الإعداد؟', ['show snmp', 'show ip snmp', 'show monitor'], 'ده الأساسي.']],
    },
    {
      id: 'j-08', title: 'الدرس 81: إعداد SNMPv3', secs: [
        ['why', 'ليه v3', P('في v3 مفيش community string بنص عادي. فيه **مستخدمين** وفي ثلاث مستويات أمان:') +
          T([['المستوى', 'Authentication', 'Encryption'], ['`noAuthNoPriv`', 'لأ', 'لأ'], ['`authNoPriv`', 'أيوه', 'لأ'], ['`authPriv`', 'أيوه', 'أيوه']])],
        ['cfg', 'الإعداد', CODE('R1(config)# snmp-server group ADMINS v3 priv\nR1(config)# snmp-server user BOB ADMINS v3 auth sha AuthPass1 priv aes 128 PrivPass1\nR1(config)# snmp-server host 192.168.1.100 version 3 priv BOB') +
          OL(['اعمل `group` بمستوى `priv`.', 'اعمل `user` جوّا الـ group، مع باسورد التوثيق (`auth`) وباسورد التشفير (`priv`).', 'قول للجهاز يبعت traps لسيرفر بالـ user ده.']) +
          TIP('الـ `priv` يعني auth + تشفير. ده الأكثر أمانًا.')],
        ['lab', 'تمرين', DRILL('أنهي مستوى يوفر تشفير؟', '`authPriv`، وبيتكتب `priv` في الـ group.')],
      ],
      cards: [['أكتر مستوى أمان في v3؟', 'authPriv'], ['إزاي تضيف user؟', 'snmp-server user'], ['v3 بدل community؟', 'users وgroups']],
      quiz: [['الـ priv معناها؟', ['تشفير', 'قراءة بس', 'trap'], 'التشفير بالإضافة للتوثيق.'], ['v3 بيستخدم؟', ['users', 'community', 'ACL'], 'بدل الـ community string.'], ['أول خطوة؟', ['group', 'host', 'trap'], 'الـ user بيتحط داخل group.']],
    },
  ];
};
