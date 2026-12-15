// Unit 6: IPv6. Twelve lessons.
module.exports = ({ P, TIP, L, OL, T, FIG, flow, CODE }) => {
  const DRILL = (question, answer) => P(`✏️ **جرّب:** ${question}`) + `<details><summary>الحل</summary>${P(answer)}</details>`;

  return [
    {
      id: 'l-01', title: 'الدرس 95: مقدمة في IPv6', secs: [
        ['why', 'ليه IPv6', P('`IPv4` عنوانه 32 bit يعني حوالي 4 مليار عنوان، وخلصوا. `IPv6` عنوانه **128 bit**: رقم ضخم لدرجة إن كل جهاز في الدنيا ياخد عنوانه العام بدون `NAT`.') +
          T([['', 'IPv4', 'IPv6'], ['الطول', '32 bit', '128 bit'], ['الشكل', '`192.168.1.1`', '`2001:db8::1`'], ['الكتابة', 'عشري', 'Hex، 8 مجموعات بـ `:`'], ['Broadcast', 'فيه', 'مفيش (multicast بدله)']])],
        ['look', 'شكل العنوان', CODE('2001:0db8:0000:0000:0000:0000:0000:0001\n^^^^ ^^^^ ^^^^ ^^^^ ^^^^ ^^^^ ^^^^ ^^^^\n 8 مجموعات × 16 bit = 128 bit') +
          P('كل مجموعة اسمها `hextet` (أربع أرقام hex).')],
        ['move', 'الانتقال من IPv4', T([['الطريقة', 'الفكرة'], ['`Dual stack`', 'الجهاز يشغّل IPv4 و IPv6 مع بعض'], ['`Tunneling`', 'نبعت IPv6 داخل IPv4'], ['`Translation`', 'نترجم بينهم (NAT64)']])],
        ['cfg', 'التشغيل على راوتر', CODE('R1(config)# ipv6 unicast-routing\nR1(config)# interface g0/0\nR1(config-if)# ipv6 address 2001:db8:1::1/64\nR1(config-if)# no shutdown\n\nR1# show ipv6 interface brief') +
          TIP('من غير `ipv6 unicast-routing` الراوتر يشتغل كـ host: ما يعمل routing لـ IPv6.')],
      ],
      cards: [['طول IPv6؟', '128 bit'], ['عدد المجموعات؟', '8 hextets'], ['Dual stack؟', 'IPv4 و IPv6 معًا'], ['تفعيل routing؟', 'ipv6 unicast-routing']],
      quiz: [['IPv6 طوله؟', ['128 bit', '64 bit', '32 bit'], 'ثمانية hextets.'], ['مفيش في IPv6؟', ['broadcast', 'multicast', 'unicast'], 'استُبدل بـ multicast.'], ['لتفعيل routing؟', ['ipv6 unicast-routing', 'ip routing', 'ipv6 enable'], 'الراوتر لازم يعرف.']],
    },
    {
      id: 'l-02', title: 'الدرس 96: اختصار عناوين IPv6', secs: [
        ['r1', 'القاعدة 1: شيل الأصفار اللي في الأول', P('في كل hextet، الأصفار اللي على الشمال تتشال:') +
          CODE('2001:0db8:0000:0010:0000:0000:0000:0001\n2001:db8:0:10:0:0:0:1')],
        ['r2', 'القاعدة 2: `::` مرة واحدة', P('أطول مجموعة أصفار متتالية تتحول لـ `::`:') +
          CODE('2001:db8:0:10:0:0:0:1\n2001:db8:0:10::1') +
          TIP('تستخدم `::` **مرة واحدة بس** في العنوان، وإلا مش هنعرف عدد الأصفار في كل واحدة. ولو فيه مجموعتين متساويتين، الأولى هي اللي تتشال.')],
        ['back', 'الرجوع للطويل', P('العنوان `2001:db8::1` فيه 3 hextets ظاهرة، يعني ناقص 5. فالـ `::` بتساوي 5 hextets أصفار:') + CODE('2001:0db8:0000:0000:0000:0000:0000:0001')],
        ['lab', 'تمرين', DRILL('اختصر `2001:0DB8:0000:0000:0000:0000:0000:0001`.', '`2001:db8::1`'), ],
      ],
      cards: [['الأصفار اللي في الأول؟', 'تتشال'], ['استخدام ::؟', 'مرة واحدة'], [':: بتمثل؟', 'مجموعات أصفار']],
      quiz: [['2001:0db8:0:0:0:0:0:1 مختصرة؟', ['2001:db8::1', '2001:db8:1', '2001::db8:1'], 'مجموعة أصفار واحدة.'], ['كام مرة ::؟', ['مرة', 'مرتين', 'بلا حد'], 'مرة واحدة.'], ['0010 بعد الاختصار؟', ['10', '1', '0010'], 'الصفر الأول يتشال بس.']],
    },
    {
      id: 'l-03', title: 'الدرس 97: أنواع عناوين IPv6', secs: [
        ['types', 'الأنواع', T([['النوع', 'النطاق', 'زي إيه في IPv4'], ['`Global unicast`', '`2000::/3`', 'عنوان عام'], ['`Unique local`', '`FC00::/7` (عمليًا `FD..`)', 'عنوان خاص'], ['`Link-local`', '`FE80::/10`', 'نفس اللينك بس'], ['`Multicast`', '`FF00::/8`', 'multicast'], ['`Loopback`', '`::1`', '127.0.0.1'], ['`Unspecified`', '`::`', '0.0.0.0']])],
        ['ll', 'Link-local', P('كل interface عنده `link-local` **أوتوماتيك** يبدأ بـ `FE80`. ما بيتعداش الراوتر. الـ routing protocols والـ NDP بيستخدموه، والـ default gateway بيبقى هو.')],
        ['mc', 'Multicast مهم', T([['العنوان', 'معناه'], ['`FF02::1`', 'كل الأجهزة على اللينك'], ['`FF02::2`', 'كل الراوترات'], ['`FF02::5`', 'راوترات OSPFv3'], ['`FF02::1:FFxx:xxxx`', 'solicited-node']])],
        ['any', 'Anycast', P('نفس العنوان على أكتر من جهاز، والرسالة بتروح لأقرب واحد. بتتاخد من نطاق الـ unicast.') +
          DRILL('العنوان `FE80::1` من أنهي نوع؟', '`link-local`: بيبدأ بـ `FE80`.')],
      ],
      cards: [['Global unicast؟', '2000::/3'], ['Link-local؟', 'FE80::/10'], ['كل الأجهزة؟', 'FF02::1'], ['كل الراوترات؟', 'FF02::2'], ['Loopback؟', '::1']],
      quiz: [['FE80 معناه؟', ['link-local', 'global', 'multicast'], 'بيتعداش الراوتر.'], ['FF02::2؟', ['كل الراوترات', 'كل الأجهزة', 'OSPF'], 'all routers.'], ['العنوان العام؟', ['2001:db8::1', 'FE80::1', 'FF02::1'], 'جزء من 2000::/3.']],
    },
    {
      id: 'l-04', title: 'الدرس 98: إزاي تلاقي الـ Prefix', secs: [
        ['what', 'الـ prefix', P('الـ `/64` معناها: أول 64 bit هما **الشبكة**، وآخر 64 هما الجهاز. تقريبًا كل الـ LANs `/64`.') +
          CODE('2001:db8:abcd:12:3456:789a:bcde:f012 /64\n|---- network (64) ----|---- host (64) ----|')],
        ['find', 'خطواتك', OL(['اكتب العنوان كامل.', 'خد أول `n` bit (كل hextet = 16 bit).', 'صفّر الباقي.']) +
          P('في `/64` بتاخد 4 hextets الأولانيين وتصفّر الباقي:') + CODE('2001:db8:abcd:12::/64')],
        ['sub', 'تقسيم Subnets', P('الشركة بتاخد `/48` من الـ ISP. فضل 16 bit (الـ hextet الرابع) هو **Subnet ID**: يعني 65,536 شبكة `/64`.') +
          T([['الشبكة', 'الـ prefix'], ['الـ subnet 1', '`2001:db8:acad:1::/64`'], ['الـ subnet 2', '`2001:db8:acad:2::/64`'], ['الـ subnet 10', '`2001:db8:acad:a::/64`']]) +
          TIP('الـ hextet بالـ hex: يعني الـ subnet رقم 10 هو `a` مش `10`.')],
        ['lab', 'تمرين', DRILL('الـ prefix لـ `2001:db8:1:5:aaaa:bbbb:cccc:dddd/64`؟', '`2001:db8:1:5::/64`')],
      ],
      cards: [['كل LAN بتبقى؟', '/64'], ['الـ ISP بيدّي؟', 'عادة /48'], ['الـ subnet ID في /48؟', 'الـ hextet الرابع']],
      quiz: [['/64 معناها؟', ['64 bit للشبكة', '64 جهاز', '64 subnet'], 'والباقي للجهاز.'], ['/48 فيها كام /64؟', ['65,536', '256', '16'], '16 bit للـ subnets.'], ['صفّر الباقي في؟', ['إيجاد الـ prefix', 'الاختصار', 'الـ EUI'], 'بعد الـ bits المطلوبة.']],
    },
    {
      id: 'l-05', title: 'الدرس 99: الـ EUI-64', secs: [
        ['what', 'الفكرة', P('الجهاز يبني الـ 64 bit الأخيرة من الـ **MAC address** تلقائي: ده `EUI-64`.')],
        ['steps', 'الخطوات', OL(['قسّم الـ MAC نصين.', 'حط `FF:FE` في النص.', 'اقلب الـ bit السابع (الـ `U/L bit`) في أول byte.']) +
          CODE('MAC:   0050.56AB.CDEF\n1) 00:50:56 | AB:CD:EF\n2) 00:50:56:FF:FE:AB:CD:EF\n3) 00 = 0000 0000  ->  0000 0010 = 02\n   => 0250:56FF:FEAB:CDEF')],
        ['cfg', 'الإعداد', CODE('R1(config-if)# ipv6 address 2001:db8:1::/64 eui-64\n\nR1# show ipv6 interface g0/0') +
          P('الراوتر هيجمع الـ prefix مع الـ EUI-64 من الـ MAC بتاع الـ interface.') +
          TIP('الـ bit السابع بيتقلب: `00` بقى `02`، و `02` بقى `00`.')],
        ['lab', 'تمرين', DRILL('الـ EUI-64 لـ MAC `AABB.CCDD.EEFF`؟', 'أول byte `AA` = `1010 1010`، نقلب السابع: `1010 1000` = `A8`. فالنتيجة `A8BB:CCFF:FEDD:EEFF`.')],
      ],
      cards: [['EUI-64؟', 'نبني الـ host part من الـ MAC'], ['بنحط في النص؟', 'FFFE'], ['بنقلب؟', 'الـ bit السابع'], ['الأمر؟', 'ipv6 address .../64 eui-64']],
      quiz: [['بنحط في نص الـ MAC؟', ['FFFE', 'FE80', '0000'], 'ويتقلب السابع.'], ['MAC بيبدأ بـ 00 يبقى؟', ['02', '00', 'FF'], 'الـ bit السابع بيتقلب.'], ['EUI-64 بيبني؟', ['الـ 64 bit الأخيرة', 'الـ prefix', 'الـ gateway'], 'الـ interface ID.']],
    },
    {
      id: 'l-06', title: 'الدرس 100: Solicited-Node Multicast', secs: [
        ['why', 'ليه', P('في IPv4 كنا بنسأل `ARP` بـ broadcast: كل الأجهزة تتشوش. في IPv6 مفيش broadcast. بنسأل **multicast** صغير مالوش غير الأجهزة المعنية بس.')],
        ['how', 'العنوان بيتبني إزاي', P('خد `FF02::1:FF` وحط بعده **آخر 24 bit** (6 أرقام hex) من الـ unicast:') +
          CODE('unicast:          2001:db8::1234:5678:9abc\nآخر 24 bit:       78:9abc\nsolicited-node:   FF02::1:FF78:9ABC') +
          T([['الجزء', 'معناه'], ['`FF02::1:FF`', 'ثابت'], ['آخر 6 أرقام', 'من عنوان الجهاز']])],
        ['mac', 'والـ MAC', P('الـ multicast ده بيتحول لـ MAC بيبدأ بـ `33:33` (للـ IPv6 multicast) وبعده آخر 32 bit من العنوان. السويتش يوصّله للأجهزة المهتمة بس.') +
          DRILL('الـ solicited-node لـ `2001:db8::5:abcd:ef12`؟', 'آخر 24 bit: `cd:ef12`. فالنتيجة `FF02::1:FFCD:EF12`.')],
      ],
      cards: [['solicited-node؟', 'FF02::1:FF + آخر 24 bit'], ['بيحل محل؟', 'ARP broadcast'], ['MAC الـ IPv6 multicast؟', 'بيبدأ بـ 33:33']],
      quiz: [['الـ solicited-node بياخد؟', ['آخر 24 bit', 'أول 24 bit', 'الـ MAC كله'], 'من الـ unicast.'], ['مفيش في IPv6؟', ['broadcast', 'multicast', 'unicast'], 'استُبدل.'], ['بيبدأ بـ؟', ['FF02::1:FF', 'FE80::', '2001::'], 'ثابت.']],
    },
    {
      id: 'l-07', title: 'الدرس 101: IPv6 Neighbor Discovery', secs: [
        ['what', 'الفكرة', P('الـ `NDP` بديل الـ `ARP` في IPv6، وبيستخدم رسائل `ICMPv6`. بيعمل: يعرف MAC الجار، ويلاقي الراوتر، ويكتشف تكرار العنوان.')],
        ['msgs', 'الرسائل', T([['الرسالة', 'النوع', 'بتعمل إيه'], ['`NS` Neighbor Solicitation', '135', 'مين عنده العنوان ده؟ (بدل ARP request)'], ['`NA` Neighbor Advertisement', '136', 'أنا عندي، وده الـ MAC (بدل ARP reply)'], ['`RS` Router Solicitation', '133', 'فيه راوتر هنا؟'], ['`RA` Router Advertisement', '134', 'أنا راوتر، وده الـ prefix'], ['`Redirect`', '137', 'فيه طريق أحسن']])],
        ['dad', 'DAD', P('قبل ما الجهاز يستخدم عنوان، بيبعت `NS` للعنوان ده نفسه. لو حد رد: العنوان مكرر. ده `Duplicate Address Detection`.') +
          CODE('R1# show ipv6 neighbors') +
          TIP('الـ `RA` الراوتر بيبعته كل فترة، ويبعته فورًا لما حد يبعت `RS`.')],
      ],
      cards: [['NDP بديل لـ؟', 'ARP'], ['NS؟', 'مين عنده العنوان؟'], ['NA؟', 'أنا، وده الـ MAC'], ['RA؟', 'الراوتر يعلن الـ prefix'], ['DAD؟', 'اكتشاف تكرار العنوان']],
      quiz: [['NS بديل؟', ['ARP request', 'ARP reply', 'DNS'], 'بتسأل.'], ['RA بيبعتها؟', ['الراوتر', 'الـ PC', 'السويتش'], 'عشان الأجهزة تعرف الـ prefix.'], ['NDP بيشتغل فوق؟', ['ICMPv6', 'TCP', 'UDP'], 'رسائل ICMPv6.']],
    },
    {
      id: 'l-08', title: 'الدرس 102: SLAAC', secs: [
        ['what', 'الفكرة', P('الـ `SLAAC` (`Stateless Address Autoconfiguration`) بيخلّي الجهاز **يكوّن عنوانه لوحده** من غير DHCP server.')],
        ['steps', 'الخطوات', OL(['الجهاز يبعت `RS`.', 'الراوتر يرد بـ `RA` فيه الـ prefix (`/64`).', 'الجهاز يضيف الـ interface ID: `EUI-64` أو عشوائي.', 'يعمل `DAD` ويستخدم العنوان.']) +
          FIG(flow(['PC: RS (فيه راوتر؟)', 'Router: RA (الـ prefix 2001:db8:1::/64)', 'PC يبني: prefix + interface ID', 'DAD ثم استخدام']), '')],
        ['gw', 'الـ gateway', P('الـ default gateway هو **عنوان الـ link-local للراوتر** اللي بعت الـ `RA`.') +
          TIP('الـ SLAAC بياخد الـ prefix بس. الـ DNS محتاج `DHCPv6 stateless` أو إعداد تاني.')],
      ],
      cards: [['SLAAC؟', 'الجهاز يكوّن عنوانه لوحده'], ['الـ prefix جاي من؟', 'RA من الراوتر'], ['الـ gateway؟', 'link-local الراوتر']],
      quiz: [['SLAAC محتاج؟', ['راوتر بيبعت RA', 'DHCP server', 'DNS'], 'من غير DHCP.'], ['الـ interface ID بيتبني من؟', ['EUI-64 أو عشوائي', 'الـ DHCP', 'الراوتر'], 'الجهاز لوحده.'], ['الـ gateway؟', ['link-local الراوتر', 'FF02::2', '::1'], 'عنوان مصدر الـ RA.']],
    },
    {
      id: 'l-09', title: 'الدرس 103: إعداد DHCPv6', secs: [
        ['modes', 'ثلاث حالات', T([['الحالة', 'العنوان من', 'الباقي (DNS)'], ['`SLAAC`', 'الجهاز لوحده', 'مفيش'], ['`Stateless DHCPv6`', 'SLAAC', 'DHCPv6 (flag O)'], ['`Stateful DHCPv6`', 'DHCPv6 server', 'DHCPv6 (flag M)']]) +
          P('الراوتر بيعلن الحالة في الـ `RA` بـ flags: `M` (Managed) و `O` (Other).')],
        ['cfg', 'إعداد السيرفر', CODE('R1(config)# ipv6 dhcp pool LAN6\nR1(config-dhcpv6)# address prefix 2001:db8:1::/64\nR1(config-dhcpv6)# dns-server 2001:4860:4860::8888\nR1(config-dhcpv6)# domain-name example.com\nR1(config)# interface g0/0\nR1(config-if)# ipv6 dhcp server LAN6\nR1(config-if)# ipv6 nd managed-config-flag') +
          L(['`ipv6 nd managed-config-flag`: يضبط الـ `M`: خد العنوان من DHCPv6.', '`ipv6 nd other-config-flag`: يضبط الـ `O`: العنوان SLAAC والباقي DHCPv6.'])],
        ['relay', 'Relay', CODE('R1(config-if)# ipv6 dhcp relay destination 2001:db8:9::5') +
          P('زي `ip helper-address`: للسيرفر اللي في شبكة تانية. بورتات DHCPv6: `UDP 546` (client) و `547` (server).')],
      ],
      cards: [['flag M؟', 'خد العنوان من DHCPv6'], ['flag O؟', 'DNS وغيره بس من DHCPv6'], ['relay؟', 'ipv6 dhcp relay destination'], ['بورتات؟', 'UDP 546 و 547']],
      quiz: [['Stateless DHCPv6 بيدّي؟', ['DNS بس', 'العنوان', 'الـ gateway'], 'العنوان بيجي من SLAAC.'], ['flag M معناه؟', ['العنوان من DHCPv6', 'DNS بس', 'SLAAC'], 'Managed.'], ['تطبيق الـ pool على interface؟', ['ipv6 dhcp server', 'ip dhcp pool', 'ipv6 nd'], 'تحت الـ interface.']],
    },
    {
      id: 'l-10', title: 'الدرس 104: مثال على توزيع عناوين IPv6', secs: [
        ['plan', 'السيناريو', P('شركة عندها `2001:db8:acad::/48`. هنقسمها: كل LAN ياخد `/64`.') +
          T([['الشبكة', 'الـ prefix'], ['LAN المبيعات', '`2001:db8:acad:1::/64`'], ['LAN الدعم', '`2001:db8:acad:2::/64`'], ['اللينك بين R1 و R2', '`2001:db8:acad:12::/64`']])],
        ['cfg', 'الإعداد على R1', CODE('R1(config)# ipv6 unicast-routing\nR1(config)# interface g0/0\nR1(config-if)# ipv6 address 2001:db8:acad:1::1/64\nR1(config)# interface g0/1\nR1(config-if)# ipv6 address 2001:db8:acad:12::1/64\nR1(config-if)# no shutdown')],
        ['verify', 'التأكد', CODE('R1# show ipv6 interface brief\nGigabitEthernet0/0 [up/up]\n    FE80::1\n    2001:DB8:ACAD:1::1') +
          P('كل interface فيه عنوانين: الـ `link-local` (`FE80`) والـ global اللي كتبته.') +
          DRILL('إيه العنوان اللي لازم يتحط على PC في LAN المبيعات يشاور على الراوتر كـ gateway؟', '`2001:db8:acad:1::1` أو الـ link-local `FE80::1`.')],
      ],
      cards: [['كل LAN ياخد؟', '/64'], ['كل interface فيه؟', 'link-local + global'], ['أمر التأكد؟', 'show ipv6 interface brief']],
      quiz: [['الـ prefix لكل LAN؟', ['/64', '/48', '/128'], 'الشائع.'], ['الـ link-local بيتكتب؟', ['أوتوماتيك', 'بإيدك دايمًا', 'مش موجود'], 'FE80 تلقائي.'], ['اللينك بين راوترين؟', ['/64 برضه', '/48', '/32'], 'الأبسط (أو /127).']],
    },
    {
      id: 'l-11', title: 'الدرس 105: Summarization في IPv6', secs: [
        ['why', 'الفكرة', P('زي IPv4: بدل ما ننشر شبكات كتير، ننشر **prefix واحد** يغطيهم. الجدول يصغر.')],
        ['how', 'الخطوات', OL(['اكتب الـ prefixes.', 'شوف الـ hextet اللي بيتغيّر.', 'اكتبه بالـ binary، وشوف أطول جزء مشترك.', 'الـ prefix الجديد = اللي ثبت.'])],
        ['ex', 'مثال', P('أربع شبكات:') + CODE('2001:db8:0:0::/64\n2001:db8:0:1::/64\n2001:db8:0:2::/64\n2001:db8:0:3::/64') +
          P('الـ hextet الرابع: `0`، `1`، `2`، `3` يعني `0000`، `0001`، `0010`، `0011`. آخر **2 bit** بس هما اللي بيتغيروا. فالمشترك 14 bit من الـ 16، يعني الـ prefix:') +
          CODE('48 + 16 - 2 = 62\n2001:db8::/62') +
          DRILL('لخّص `2001:db8:0:4::/64` لـ `2001:db8:0:7::/64`.', 'الرابع: 4 لـ 7 = `0100` لـ `0111`: آخر 2 bit بتتغير. `2001:db8:0:4::/62`.')],
      ],
      cards: [['summarization؟', 'prefix واحد لكتير'], ['أربع /64 متتالية؟', 'بتتلخص /62'], ['بنشوف؟', 'الـ bits المشتركة']],
      quiz: [['4 شبكات /64 متتالية بتتلخص؟', ['/62', '/60', '/63'], '2 bit بيتغيروا.'], ['8 شبكات /64؟', ['/61', '/62', '/60'], '3 bits.'], ['الفايدة؟', ['جدول routing أصغر', 'سرعة أكبر', 'أمان'], 'أقل routes.']],
    },
    {
      id: 'l-12', title: 'الدرس 106: Static Route في IPv6', secs: [
        ['cmd', 'الأمر', CODE('R1(config)# ipv6 unicast-routing\nR1(config)# ipv6 route 2001:db8:2::/64 2001:db8:12::2\nR1(config)# ipv6 route ::/0 2001:db8:12::2') +
          T([['الجزء', 'معناه'], ['`2001:db8:2::/64`', 'الشبكة المطلوبة'], ['`2001:db8:12::2`', 'الـ next hop'], ['`::/0`', 'الـ default route (زي 0.0.0.0/0)']]) +
          TIP('زي IPv4 بالظبط، بس بيستخدم `ipv6 route` والـ prefix بدل الـ mask.')],
        ['ll', 'لو الـ next hop link-local', P('الـ link-local بيتكرر على كل interface، فلازم تقول **أنهي interface**:') +
          CODE('R1(config)# ipv6 route 2001:db8:2::/64 g0/1 FE80::2') +
          P('الـ routes الـ static بتظهر بـ `S` في `show ipv6 route`.')],
        ['float', 'الـ Floating', CODE('R1(config)# ipv6 route 2001:db8:2::/64 2001:db8:13::3 5') +
          P('الرقم الأخير هو الـ `AD`. الـ route ده احتياطي: ما يتستخدمش إلا لو الأساسي وقع.') +
          DRILL('اكتب default route لـ `2001:db8:12::2`.', '`ipv6 route ::/0 2001:db8:12::2`')],
      ],
      cards: [['أمر static route؟', 'ipv6 route'], ['الـ default؟', '::/0'], ['next hop link-local؟', 'لازم تقول الـ interface'], ['floating؟', 'AD أعلى']],
      quiz: [['default route في IPv6؟', ['::/0', '0.0.0.0/0', '::1'], 'الأقصر.'], ['الأمر؟', ['ipv6 route', 'ip route', 'route ipv6'], 'ipv6 route.'], ['FE80 كـ next hop؟', ['محتاج interface', 'مش بيشتغل', 'محتاج ::'], 'عشان بيتكرر.']],
    },
  ];
};
