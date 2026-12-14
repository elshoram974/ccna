// Lessons 2 to 6
module.exports = ({ P, TIP, L, OL, T, FIG, flow, IMG, CODE }) => [
  {
    id: '02-1', title: 'الدرس 2 — حصة 1: عنوان IP وتحويل Binary', secs: [
      ['why', 'ليه محتاجين IP؟', P('`IP` (`Internet Protocol`) بيشيل البيانات في حزم اسمها `IP packets`. كل حزمة وحدة لوحدها: فيها البيانات، وفيها رايحة فين. القرار بيتاخد من **عنوان IP الوجهة**.') +
        L(['شغال في **الطبقة 3** (`Network`).', '**Connectionless**: مبيعملش اتصال قبل ما يبعت. الضمان شغل `TCP` فوقه.', 'كل حزمة بتتعامل لوحدها، ومفيش ضمان إنها توصل بالترتيب.', '**Hierarchical** (هرمي): العنوان متقسم لمستويين، زي كود المحافظة ورقم التليفون.']) +
        P('كل جهاز محتاج عنوان **ميتكررش** على الشبكة، زي رقم التليفون.')],
      ['parts', 'تركيبة العنوان', P('العنوان **32 bit**، مقسوم 4 أجزاء، كل جزء 8 bit اسمه `Octet` (أو `Byte`). وكل عنوان فيه جزء **Network** وجزء **Host**.') +
        T([['', 'Octet 1', 'Octet 2', 'Octet 3', 'Octet 4'], ['IP', '192', '168', '1', '1'], ['Mask', '255', '255', '255', '0'], ['النوع', 'Network', 'Network', 'Network', 'Host']]) +
        P('`Subnet Mask` بيقول للجهاز فين الخط الفاصل: مكان `255` شبكة، ومكان `0` جهاز. هو مش بيخبي حاجة.') +
        TIP('جهازين ليهم نفس جزء الـ Network يكلموا بعض على طول. غير كده لازم `Router`.')],
      ['bin', 'تحويل Binary لـ Decimal', P('الجهاز شايف أصفار وآحاد. كل خانة في الـ Octet ليها قيمة، وتجمع قيم الخانات اللي فيها `1`.') +
        T([['القيمة', '128', '64', '32', '16', '8', '4', '2', '1'], ['192', '1', '1', '0', '0', '0', '0', '0', '0'], ['168', '1', '0', '1', '0', '1', '0', '0', '0'], ['1', '0', '0', '0', '0', '0', '0', '0', '1']]) +
        L(['`192 = 128 + 64`', '`168 = 128 + 32 + 8`', '`255` = كل الخانات `1`، و `0` = كلها صفر.']) +
        P('**العكس** (Decimal لـ Binary): ابدأ من 128. لو الرقم أكبر منها أو يساويها اكتب `1` واطرحها، وإلا اكتب `0`، وكمّل.') +
        P('مثال `200`: 128 (فاضل 72)، 64 (فاضل 8)، 8. يبقى `11001000`.')],
      ['tr', 'تمرين', OL(['حوّل `10.20.30.40` لـ Binary على ورقة.', 'الإجابة: `00001010 . 00010100 . 00011110 . 00101000`.', 'على اللابتوب اكتب `ipconfig` وحوّل عنوانك إنت.'])],
    ],
    cards: [['طول عنوان IPv4؟', '32 bit = 4 octets'], ['قيم خانات الـ octet؟', '128 64 32 16 8 4 2 1'], ['Subnet mask بيعمل إيه؟', 'يفصل جزء Network عن Host'], ['Connectionless يعني؟', 'يبعت من غير ما يعمل اتصال'], ['11000000 = ؟', '192']],
    quiz: [['10101000 تساوي؟', ['168', '172', '160'], '128 + 32 + 8.'], ['مع mask 255.255.255.0، العنوان 192.168.5.9 شبكته؟', ['192.168.5', '192.168', '5.9'], 'أول 3 octets.']],
  },
  {
    id: '02-2', title: 'الدرس 2 — حصة 2: الأصناف والعناوين الخاصة', secs: [
      ['class', 'Classes A و B و C', P('الفرق بينهم: كام شبكة، وكام جهاز في كل شبكة. أول bits في أول octet ثابتة.') +
        T([['Class', 'أول bits', 'أول octet', 'التقسيم', 'Default mask'], ['A', '`0`', '0 – 126', '`N.H.H.H`', '`255.0.0.0`'], ['B', '`10`', '128 – 191', '`N.N.H.H`', '`255.255.0.0`'], ['C', '`110`', '192 – 223', '`N.N.N.H`', '`255.255.255.0`']]) +
        L(['**A**: شبكات قليلة، أجهزة كتير جدًا.', '**C**: شبكات كتير، وكل واحدة 254 جهاز بس. الأشهر في البيوت.', '`127.x.x.x` محجوز لـ **Loopback**: جهازك بيكلم نفسه. جرّب `ping 127.0.0.1`.', '**Class D** من `224` إلى `239`: للـ `Multicast` (رسالة لمجموعة).', '**Class E** من `240` إلى `255`: محجوز للتجارب.']) + IMG('ipv4_classes.svg', 'توزيع الأصناف')],
      ['priv', 'Public و Private', P('**Public**: عنوان فريد على الإنترنت. **Private**: جوه شبكتك بس، ومينفعش يظهر على الإنترنت، وعشان كده بيتكرر في كل بيت.') +
        T([['Class', 'Private range'], ['A', '`10.0.0.0` – `10.255.255.255`'], ['B', '`172.16.0.0` – `172.31.255.255`'], ['C', '`192.168.0.0` – `192.168.255.255`']]) +
        TIP('`172.15.x.x` و `172.32.x.x` عناوين Public. سؤال متكرر.')],
      ['nb', 'Network address و Broadcast', P('في كل شبكة عنوانين **مينفعش** تديهم لجهاز:') +
        L(['**Network address**: كل bits الـ Host = `0`. اسم الشبكة.', '**Broadcast address**: كل bits الـ Host = `1`. رسالة للكل.']) +
        T([['الشبكة', 'Network', 'أول جهاز', 'آخر جهاز', 'Broadcast'], ['`192.168.1.x /24`', '`.0`', '`.1`', '`.254`', '`.255`']]) +
        P('عدد الأجهزة = 2 أُس (عدد bits الـ Host) ناقص 2. في Class C: `2^8 - 2 = 254`.')],
    ],
    cards: [['مدى Class A / B / C؟', '0-126 / 128-191 / 192-223'], ['127.0.0.1؟', 'Loopback'], ['Private B؟', '172.16.0.0 - 172.31.255.255'], ['Class D؟', '224-239 للـ Multicast'], ['أجهزة شبكة /24؟', '254']],
    quiz: [['172.20.1.5 نوعه؟', ['Private', 'Public', 'Loopback'], 'داخل 172.16 - 172.31.'], ['150.10.0.1 من أنهي Class؟', ['B', 'A', 'C'], '150 بين 128 و 191.'], ['Broadcast الشبكة 192.168.7.0/24؟', ['192.168.7.255', '192.168.7.0', '192.168.255.255'], 'bits الـ Host كلها 1.']],
  },
  {
    id: '03-1', title: 'الدرس 3 — IPv4 Header', secs: [
      ['map', 'شكل الـ Header', P('الـ `Header` = بيانات الظرف اللي `IP` بيحطها قبل البيانات. أقل طول **20 byte**، وأقصى طول **60 byte**.') + IMG('ipv4_packet_header.svg', 'IPv4 Header')],
      ['f1', 'حقول التعريف والطول', T([['الحقل', 'الحجم', 'بيقول إيه'], ['`Version`', '4 bit', 'رقم الإصدار، دايمًا `4`'], ['`IHL` (Header Length)', '4 bit', 'طول الـ header بوحدات 4 byte. القيمة `5` = 20 byte، وأقصاها `15` = 60'], ['`Type of Service`', '8 bit', 'للـ `QoS`: أولوية لترافيك زي المكالمات'], ['`Total Length`', '16 bit', 'header + data. من 20 إلى 65,535 byte']])],
      ['f2', 'التقسيم (Fragmentation)', P('لو الحزمة أكبر من اللي الطريق يستحمله (`MTU`، غالبًا 1500 byte) بتتقطع أجزاء.') +
        T([['الحقل', 'الحجم', 'دوره'], ['`Identification`', '16 bit', 'نفس الرقم على كل أجزاء الحزمة الواحدة'], ['`Flags`', '3 bit', 'الأول دايمًا 0، التاني `DF`، التالت `MF`'], ['`Fragment Offset`', '13 bit', 'مكان الجزء ده في الحزمة الأصلية']]) +
        L(['**DF** (`Don\'t Fragment`): ممنوع تقطعها. لو الراوتر مضطر، يرميها ويبعت `ICMP`.', '**MF** (`More Fragments`): لسه فيه أجزاء. آخر جزء بيبقى `0`.']) +
        P('`DF` بيُستخدم في **Path MTU Discovery**: الجهاز يبعت بـ DF، ولو راوتر رد «كبيرة»، يصغّر ويجرب تاني.') +
        TIP('تشبيه: بوستر كبير قطعته شرايح مرقمة عشان يدخل الأظرف.')],
      ['f3', 'TTL و Protocol والعناوين', T([['الحقل', 'الحجم', 'دوره'], ['`TTL`', '8 bit', 'يقل 1 عند كل `Router`. لو بقى 0 الحزمة تترمي ويرجع `ICMP Time Exceeded`'], ['`Protocol`', '8 bit', 'إيه اللي جوه: `ICMP=1`، `TCP=6`، `UDP=17`'], ['`Header Checksum`', '16 bit', 'يكشف خطأ في الـ header بس، مش البيانات'], ['`Source Address`', '32 bit', 'IP المرسل'], ['`Destination Address`', '32 bit', 'IP المستقبل'], ['`Options`', 'متغير', 'نادر. مثال `source route`. بيكبّر الـ header'], ['`Data`', '', 'البيانات نفسها']]) +
        P('**TTL** بيمنع الحزمة تلف للأبد لو فيه `routing loop`.')],
      ['ws', 'في Wireshark', FIG('<img src="../images/lesson03/img_3.jpg" alt="IPv4 header in Wireshark">', 'حزمة حقيقية') +
        T([['Field', 'Value', 'معناها'], ['Version', '4', 'IPv4'], ['Header Length', '20 bytes', 'IHL = 5'], ['Total Length', '1155', 'يعني البيانات 1135'], ['Identification', '`0x69de`', 'رقم الحزمة'], ['Flags', 'Don\'t Fragment', 'DF = 1'], ['Fragment offset', '0', 'مش متقطعة'], ['TTL', '128', 'قيمة بداية Windows'], ['Protocol', 'TCP (6)', ''], ['Source', '`192.168.82.147`', 'Private'], ['Destination', '`192.243.232.2`', 'Public']]) +
        P('**تمرين:** التقط أي حزمة، واكتب TTL والـ Protocol. وبعدين `ping 8.8.8.8` وشوف TTL في الرد.')],
    ],
    cards: [['أقل وأقصى طول IPv4 header؟', '20 و 60 byte'], ['TTL بيعمل إيه؟', 'يقل عند كل router ويمنع اللف'], ['Protocol لـ TCP و UDP و ICMP؟', '6 و 17 و 1'], ['DF و MF؟', 'ممنوع التقسيم / فيه أجزاء تانية'], ['IHL = 5 يعني؟', '20 byte'], ['Checksum بيفحص إيه؟', 'الـ header بس']],
    quiz: [['حزمة TTL بتاعها 1 وصلت Router وهي مش ليه؟', ['يرميها ويبعت ICMP Time Exceeded', 'يعديها عادي', 'يقسمها'], 'TTL يبقى 0.'], ['أجزاء الحزمة الواحدة بنعرفها من؟', ['Identification', 'TTL', 'Version'], 'نفس الرقم.'], ['Protocol = 17 يعني؟', ['UDP', 'TCP', 'ARP'], 'TCP = 6.']],
  },
  {
    id: '04-1', title: 'الدرس 4 — حصة 1: ARP', secs: [
      ['why', 'المشكلة', P('عشان تبعت لجهاز في نفس الشبكة، الحزمة (`IP packet`) لازم تتحط جوه `Ethernet frame` فيه **MAC المصدر** و**MAC الوجهة**.') +
        P('إنت عارف MAC بتاعك، وعارف IP الوجهة لأنك كتبته. **طب MAC الوجهة منين؟** هنا `ARP` (`Address Resolution Protocol`): يحوّل IP لـ MAC.')],
      ['ex', 'المثال: H1 عايز H2', T([['الجهاز', 'IP', 'MAC'], ['H1', '`192.168.1.1`', '`00:0c:29:e7:0f:2e`'], ['H2', '`192.168.1.2`', '`00:0c:29:63:af:d0`']]) +
        P('على H1: `ping 192.168.1.2` فيرجع:') + CODE('Reply from 192.168.1.2: bytes=32 time=15ms TTL=57\nPackets: Sent = 4, Received = 4, Lost = 0 (0% loss)') +
        P('`ping` بيستخدم `ICMP`، وقبل أول حزمة لازم `ARP` يجيب الـ MAC.')],
      ['steps', 'Request و Reply', FIG(flow(['H1: who has 192.168.1.2?', 'Broadcast to everyone', 'H2: that is me, my MAC is ...', 'H1 saves it in ARP table', 'H1 sends the data']), 'خطوات ARP') +
        L(['**ARP Request**: `Broadcast` لـ `FF:FF:FF:FF:FF:FF`، يوصل لكل أجهزة الشبكة. «مين عنده `192.168.1.2`؟»', '**ARP Reply**: `Unicast` من H2 لـ H1 بس. «أنا، وده الـ MAC بتاعي».']) +
        FIG('<img src="../images/lesson04/img_2.jpg" alt="ARP request">', 'ARP Request') + FIG('<img src="../images/lesson04/img_3.jpg" alt="ARP reply">', 'ARP Reply')],
      ['table', 'ARP Table', P('على H1 اكتب `arp -a`:') + CODE('Internet Address     Physical Address      Type\n192.168.1.2          00-0c-29-63-af-d0     dynamic\n192.168.1.255        ff-ff-ff-ff-ff-ff     static\n224.0.0.22           01-00-5e-00-00-16     static') +
        L(['**dynamic**: اتعلّمه بـ ARP، وبيتمسح بعد فترة.', '**static**: النظام ضافه لوحده (broadcast و multicast).', 'الـ `dynamic` هو دليل إن ARP اشتغل.'])],
    ],
    cards: [['ARP بيعمل إيه؟', 'يجيب MAC لعنوان IP معروف'], ['ARP Request نوعه؟', 'Broadcast'], ['ARP Reply نوعه؟', 'Unicast'], ['أمر عرض الجدول؟', 'arp -a'], ['عنوان MAC للـ broadcast؟', 'FF:FF:FF:FF:FF:FF']],
    quiz: [['ARP بيبدأ من معلومة إيه؟', ['IP الوجهة', 'MAC الوجهة', 'Port الوجهة'], 'ويرجع MAC.'], ['مين بيستلم ARP Request؟', ['كل أجهزة الشبكة المحلية', 'H2 بس', 'كل الإنترنت'], 'Broadcast داخل الشبكة.']],
  },
  {
    id: '04-2', title: 'الدرس 4 — حصة 2: ARP في Wireshark ومع Routers', secs: [
      ['ws', 'الحزمتين', CODE('1  Vmware_e7:0f:2e  Broadcast        ARP  42  Who has 192.168.1.2? Tell 192.168.1.1\n2  Vmware_63:af:d0  Vmware_e7:0f:2e  ARP  42  192.168.1.2 is at 00:0c:29:63:af:d0') +
        T([['Field', 'Request', 'Reply'], ['Frame size', '42 byte', '42 byte'], ['Ethernet Src', '`...e7:0f:2e`', '`...63:af:d0`'], ['Ethernet Dst', '`ff:ff:ff:ff:ff:ff`', '`...e7:0f:2e`'], ['Hardware type', 'Ethernet (1)', 'Ethernet (1)'], ['Protocol type', '`0x0800` (IP)', '`0x0800` (IP)'], ['Hardware size / Protocol size', '6 / 4', '6 / 4'], ['**Opcode**', '**1** (request)', '**2** (reply)'], ['Sender MAC', 'H1', 'H2'], ['Sender IP', '`192.168.1.1`', '`192.168.1.2`'], ['Target MAC', '`00:00:00:00:00:00`', 'H1'], ['Target IP', '`192.168.1.2`', '`192.168.1.1`']]) +
        FIG('<img src="../images/lesson04/img_5.jpg" alt="ARP request details">', 'تفاصيل الطلب') + FIG('<img src="../images/lesson04/img_6.jpg" alt="ARP reply details">', 'تفاصيل الرد')],
      ['zero', 'ليه Target MAC أصفار؟', P('مكانين مختلفين:') + L(['**Ethernet destination** = `FF:FF:...` عشان الـ frame يوصل للكل.', '**Target MAC** جوه رسالة ARP = أصفار لأنه هو المجهول اللي بنسأل عليه.'])],
      ['router', 'لو فيه Routers في النص', P('`ARP` **مبيعديش Router**. بيفضل جوه `Broadcast domain` واحد.') +
        FIG(flow(['PC A  (ARP for gateway)', 'Switch 1', 'Router 1  (ARP for Router 2)', 'Router 2  (ARP for PC B)', 'Switch 2', 'PC B']), 'كل خطوة ليها ARP بتاعها') +
        L(['PC A يسأل عن MAC الـ `Default gateway` (الراوتر)، مش PC B.', 'عناوين **IP ثابتة** من الأول للآخر.', 'عناوين **MAC بتتغير** في كل hop.'])],
      ['lab', 'تمرين', OL(['افتح Command Prompt كـ Administrator واكتب `arp -d *` يمسح الجدول.', 'شغّل Wireshark وفلتر `arp`.', 'اعمل `ping` لعنوان الراوتر (شوفه من `ipconfig`).', 'لاقي Request و Reply، واكتب الـ Opcode والـ MAC.', 'اكتب `arp -a` واتأكد إن الراوتر ظهر `dynamic`.'])],
    ],
    cards: [['Opcode الطلب والرد؟', '1 و 2'], ['ARP بيعدي Router؟', 'لأ'], ['الجهاز بيعمل ARP على مين لو الوجهة برا شبكته؟', 'Default gateway'], ['Target MAC في الطلب؟', 'أصفار لأنه مجهول']],
    quiz: [['بتفتح موقع برا شبكتك، ARP بيدور على MAC؟', ['الراوتر', 'السيرفر', 'DNS العالمي'], 'Default gateway.'], ['Opcode = 2؟', ['Reply', 'Request', 'Error'], '']],
  },
  {
    id: '05-1', title: 'الدرس 5 — حصة 1: TCP ولا UDP', secs: [
      ['two', 'ليه اتنين؟', P('الاتنين في **الطبقة 4**. `TCP` = **Reliable** (مضمون). `UDP` = **Best-effort** (يبعت من غير ضمان).') +
        P('**حكاية 1:** بتنزّل فيلم 20 جيجا، ونص الطريق ضاعت كام حزمة. الملف هيبوظ. محتاج `TCP` يبعت الضايع تاني (`Retransmission`).') +
        P('**حكاية 2:** مكالمة `VoIP`. لو حزمة ضاعت وأتبعتت تاني، هتسمع كلمة من ثانيتين فاتوا. أحسن تضيع. محتاج `UDP`.')],
      ['cmp', 'المقارنة', T([['', 'TCP', 'UDP'], ['الاتصال', '`Connection-oriented`', '`Connectionless`'], ['الترتيب', 'أيوه (`Sequence number`)', 'لأ'], ['تأكيد الوصول', 'أيوه (`ACK`)', 'لأ'], ['الاستخدام', 'تحميل، مشاركة ملفات، طباعة، ويب', '`VoIP`، فيديو مباشر']]) +
        P('`VoIP` محتاج ترتيب برضه: بيستخدم بروتوكول اسمه `RTP` فوق `UDP`.') +
        TIP('كتير من الفيديو على الويب فعلًا بيمشي على TCP. في الامتحان: اللحظي = UDP.')],
      ['udp', 'UDP Header: 8 byte بس', T([['الحقل', 'الحجم'], ['`Source port`', '16 bit'], ['`Destination port`', '16 bit'], ['`Length`', '16 bit'], ['`Checksum`', '16 bit']]) +
        IMG('udp_header.png', 'UDP Header') + FIG('<img src="../images/lesson05/img_12.jpg" alt="UDP in Wireshark">', 'UDP في Wireshark') +
        L(['مبيعملش اتصال.', 'كشف أخطاء محدود بالـ checksum.', 'مفيش استرجاع للبيانات الضايعة.'])],
    ],
    cards: [['TCP نوعه؟', 'Reliable و connection-oriented'], ['UDP نوعه؟', 'Best-effort و connectionless'], ['طول UDP header؟', '8 byte'], ['VoIP يستخدم؟', 'UDP ومعاه RTP'], ['حقول UDP؟', 'Source port, Destination port, Length, Checksum']],
    quiz: [['تنزيل ملف مهم؟', ['TCP', 'UDP', 'ARP'], 'لازم كله يوصل.'], ['ليه مكالمة الصوت على UDP؟', ['إعادة الإرسال هتيجي متأخرة ومزعجة', 'UDP أأمن', 'TCP مبيشيلش صوت'], 'Real time.']],
  },
  {
    id: '05-2', title: 'الدرس 5 — حصة 2: 3-Way Handshake و Flow Control', secs: [
      ['hs', 'المصافحة', P('قبل أي بيانات، `TCP` بيعمل اتصال بـ 3 رسايل:') +
        T([['#', 'من', 'Flags', 'SEQ', 'ACK', 'معناها'], ['1', 'H1', '`SYN`', '1', '-', 'عايز أتكلم معاك'], ['2', 'H2', '`SYN, ACK`', '100', '2', 'موافق، وأنا كمان'], ['3', 'H1', '`ACK`', '2', '101', 'تمام']]) +
        IMG('tcp_three_way_handshake.svg', '3-Way Handshake') +
        P('**ACK = رقم البايت الجاي اللي مستنيه.** `SYN` بيتحسب بايت واحد، فالرد `+1`. الأرقام الحقيقية عشوائية وكبيرة.')],
      ['ws', 'في Wireshark', P('مثال: `192.168.1.2` بيتصل بـ `174.143.213.184`: `SYN` ثم `SYN, ACK` ثم `ACK`. في قسم `Flags` تلاقي الـ bit المتفعل.') +
        P('**تمرين:** التقط وافتح موقع، واكتب الفلتر `tcp.flags.syn==1`، وتابع الأرقام.')],
      ['flow', 'Flow control و Window', P('كمبيوتر سريع بيبعت لموبايل ضعيف: الموبايل هيغرق. الحل: كل `segment` من المستقبل فيه **Window size** = «أقدر أستقبل كام byte». المرسل ميتعدهاش.') +
        P('مثال: H1 بعت 10 byte بـ `SEQ=1`. H2 يرد `ACK=11`: «استلمت العشرة، ابعت من 11».') +
        P('**Window أكبر = سرعة أعلى** (`Throughput`)، لأنك بتستنى ACK مرات أقل.')],
      ['tcp', 'اللي TCP بيقدمه', L(['اتصال قبل الإرسال.', '`ACK` لكل اللي يوصل.', '`Retransmission` للضايع.', 'ترتيب بالـ `Sequence number`.', '`Flow control` بالـ `Window`.']) +
        TIP('`tcpdump` أداة لينكس بتلتقط من غير واجهة. تحفظ ملف وتفتحه في Wireshark.')],
    ],
    cards: [['خطوات الـ handshake؟', 'SYN, SYN-ACK, ACK'], ['ACK رقمه بيعني؟', 'البايت الجاي المستني'], ['Window size؟', 'عدد الـ bytes المسموح قبل ACK'], ['SEQ=500 و SYN، الرد ACK = ؟', '501']],
    quiz: [['أول رسالة في الاتصال؟', ['SYN', 'ACK', 'FIN'], ''], ['بعت 20 byte من SEQ=1، الـ ACK؟', ['21', '20', '2'], '1 + 20.'], ['Flow control بيتم بـ؟', ['Window size', 'TTL', 'Port'], '']],
  },
  {
    id: '06-1', title: 'الدرس 6 — TCP Header', secs: [
      ['map', 'شكله', P('أقل طول **20 byte** (`Data Offset = 5`)، وأقصى **60 byte** مع `Options`.') + IMG('tcp_header.png', 'TCP Header')],
      ['f', 'الحقول', T([['الحقل', 'الحجم', 'دوره'], ['`Source port`', '16', 'port المرسل'], ['`Destination port`', '16', 'port البرنامج المطلوب'], ['`Sequence number`', '32', 'ترتيب البيانات. البداية رقم عشوائي، و Wireshark بيعرضه `0` (relative)'], ['`Acknowledgment number`', '32', 'رقم البايت الجاي المطلوب'], ['`Data Offset` (DO)', '4', 'طول الـ header'], ['`Reserved`', '3', 'دايمًا 0'], ['`Flags`', '9', 'نوع الرسالة'], ['`Window`', '16', 'Flow control'], ['`Checksum`', '16', 'فحص أخطاء'], ['`Urgent pointer`', '16', 'آخر البيانات العاجلة لو `URG`'], ['`Options`', '0 – 320', 'اختياري، زي `MSS`']])],
      ['flags', 'الـ Flags الستة المهمة', T([['Flag', 'معناه'], ['`SYN`', 'يلا نبدأ، وده رقم البداية'], ['`ACK`', 'استلمت'], ['`PSH`', 'سلّم للتطبيق فورًا'], ['`FIN`', 'خلصت. الإنهاء **العادي**، وكل طرف يبعت FIN لأن TCP `full duplex`'], ['`RST`', 'اقطع فورًا. لما يحصل خطأ'], ['`URG`', 'فيه بيانات عاجلة']]) +
        TIP('الحقل 9 bit: الستة دول، و 3 للتحكم في الزحمة (`NS`, `CWR`, `ECE`).')],
      ['ws', 'مثال Wireshark', FIG('<img src="../images/lesson06/img_2.jpg" alt="TCP header in Wireshark">', 'أول رسالة SYN') +
        T([['Field', 'Value', 'معناها'], ['Source Port', '41417', 'عشوائي'], ['Destination Port', '23', 'Telnet'], ['Sequence', '0', 'relative'], ['Header Length', '24 byte', 'فيه Options'], ['Flags', '`0x002`', 'SYN'], ['Window', '4128', ''], ['Options', 'MSS 1460', 'أكبر بيانات في segment']])],
    ],
    cards: [['أقل وأقصى TCP header؟', '20 و 60 byte'], ['FIN مقابل RST؟', 'إنهاء عادي / قطع فوري'], ['PSH؟', 'سلّم للتطبيق فورًا'], ['MSS؟', 'أكبر كمية data في segment'], ['Seq و Ack حجمهم؟', '32 bit']],
    quiz: [['الإنهاء الطبيعي للاتصال؟', ['FIN', 'RST', 'SYN'], ''], ['Telnet بيستخدم port؟', ['23', '80', '443'], ''], ['المستقبل بيقول للمرسل «قلل» عن طريق؟', ['Window', 'Checksum', 'Urgent pointer'], '']],
  },
];
