// Unit 3: Network Access, part 1 (LAN). Eight lessons.
module.exports = ({ P, TIP, L, OL, T, FIG, flow, CODE }) => [
  {
    id: 'u3-01', title: 'الدرس 1: مقدمة الـ LAN', secs: [
      ['lan', 'LAN و WAN', P('**LAN** (`Local Area Network`) شبكة محلية. ممكن تكون جهازين بس أو آلاف. الكلمة المهمة: **محلية**.') +
        L(['مبنى واحد = `LAN`.', 'كذا مبنى في نفس المكان = `Campus network`.', '**WAN**: لما تخرج لشبكة بعيدة أو الإنترنت.']) +
        P('التكنولوجيا السائدة في السلكي: `Ethernet`، معيار من `IEEE`. واللاسلكي كله `802.11` (a, b, g, n...).')],
      ['soho', 'SOHO LAN', P('`Small Office Home Office`: شبكة البيت. أبسط شكل: `switch` وجهازين بكابلات `UTP`. تضيف `Access Point` للواي فاي، و `Router` عشان تخرج برا.') +
        FIG(flow(['PCs + Wi-Fi devices', 'Switch + Access Point', 'Router', 'ISP (DSL, cable, 4G)']), 'شبكة البيت') +
        TIP('«الراوتر» اللي في البيت هو في الحقيقة 3 في 1: router و switch و access point.')],
      ['ent', 'Enterprise LAN', P('نفس التكنولوجيا على حجم أكبر: كل دور فيه `switch` و `access point`، وكل الأدوار متوصلة بـ **Core switch**. بنستخدم أكتر من كابل بين الـ switches عشان **الاحتياط** و**السرعة**. لو فيه مبنيين، الـ core switches بتتوصل ببعض، ومنها لـ router للـ WAN.')],
    ],
    cards: [['LAN؟', 'شبكة محلية'], ['Campus network؟', 'كذا مبنى في نفس المكان'], ['معيار اللاسلكي؟', 'IEEE 802.11'], ['راوتر البيت فيه إيه؟', 'router + switch + AP']],
    quiz: [['للخروج من الـ LAN للإنترنت محتاج؟', ['Router', 'Hub', 'Access Point بس'], ''], ['السويتش المركزي اسمه؟', ['Core switch', 'Edge router', 'Modem'], '']],
  },
  {
    id: 'u3-02a', title: 'الدرس 2 — حصة 1: كابلات Ethernet', secs: [
      ['std', 'معايير Ethernet', P('`Ethernet` عيلة معايير اسمها بيبدأ بـ `802.3`. بتوصف طبقتين: **Physical** و **Data Link**. السرعات مختلفة بس **شكل الـ frame واحد**، فتقدر تخلطهم.') +
        T([['السرعة', 'الاسم', 'IEEE', 'الكابل / المسافة'], ['10 Mbps', '`10BASE-T`', '`802.3i`', 'UTP، 100m'], ['100 Mbps', '`100BASE-TX` (Fast)', '`802.3u`', 'UTP، 100m'], ['1 Gbps', '`1000BASE-T`', '`802.3ab`', 'UTP، 100m'], ['1 Gbps', '`1000BASE-LX`', '`802.3z`', 'Fiber، 5000m'], ['10 Gbps', '`10GBASE-T`', '`802.3an`', 'UTP، 100m']])],
      ['utp', 'UTP', P('`Unshielded Twisted Pair`: نحاس بينقل إشارة كهربا. رخيص وسهل، وأقصاه **100 متر**. بيبعت 1 بجهد عالي و 0 بجهد واطي.') +
        L(['4 أزواج (8 أسلاك)، كل زوج لونين متطابقين.', 'الأسلاك **ملفوفة** عشان تقلل التشويش (`EMI` و `crosstalk`).', 'الطرف اسمه `RJ45` فيه 8 `pins`.'])],
      ['cable', 'Straight ولا Crossover؟', P('في `10/100`: زوج للإرسال وزوج للاستقبال، على الـ pins `1,2` و `3,6`. الكمبيوتر والراوتر والـ AP بيبعتوا على `1,2`. الـ switch بيبعت على `3,6`.') +
        T([['بتوصل', 'الكابل'], ['PC مع Switch', 'Straight-through'], ['Router مع Switch', 'Straight-through'], ['Switch مع Switch', 'Crossover'], ['PC مع PC', 'Crossover'], ['PC مع Router', 'Crossover']]) +
        P('في الـ crossover: `1↔3` و `2↔6`.') + TIP('القاعدة: **جهازين من نفس النوع = crossover**. والأجهزة الحديثة فيها `auto-MDIX` بتظبط لوحدها.')],
      ['gig', 'Gigabit', P('`1000BASE-T` بيستخدم **الأزواج الأربعة**، وكل زوج بيبعت ويستقبل في نفس الوقت. الـ crossover فيه كمان `4↔7` و `5↔8`.')],
      ['fiber', 'Fiber', P('بينقل **ضوء** في زجاج أو بلاستيك. فقد أقل، مسافات كيلومترات، ومفيش `EMI`. السويتشات فيها فتحات `SFP` تحط فيها منفذ fiber أو UTP، وممكن تتغير والجهاز شغال.')],
    ],
    cards: [['أقصى طول UTP؟', '100 متر'], ['ليه الأسلاك ملفوفة؟', 'تقلل EMI و crosstalk'], ['Switch مع Switch؟', 'Crossover (أو auto-MDIX)'], ['Gigabit بيستخدم كام زوج؟', '4'], ['SFP؟', 'فتحة تحط فيها fiber أو UTP']],
    quiz: [['PC مع Switch؟', ['Straight-through', 'Crossover', 'Rollover'], 'نوعين مختلفين.'], ['مسافة 2 كيلو؟', ['Fiber', 'UTP Cat5', 'Crossover'], '']],
  },
  {
    id: 'u3-02b', title: 'الدرس 2 — حصة 2: Duplex و Frame و MAC', secs: [
      ['hub', 'Hub والتصادم', P('الـ `Hub` جهاز غبي: اللي ييجي على port يكرره على **الباقي كله**. لو اتنين بعتوا مع بعض يحصل **Collision** والاتنين يضيعوا.') +
        L(['**Half duplex**: يا تبعت يا تستقبل.', '**Full duplex**: الاتنين في نفس الوقت (السويتش).'])],
      ['csma', 'CSMA/CD', P('`Carrier Sense` = اسمع الخط. `Multi Access` = الكل بيشارك. `Collision Detection` = اكتشف التصادم.') +
        OL(['الخط فاضي؟ ابعت.', 'حصل تصادم: ابعت إشارة تشويش (`jam`) عشان محدش يبعت.', 'كل جهاز يستنى وقت **عشوائي**.', 'يعيد الإرسال.']) +
        P('مع switch و full duplex مفيش تصادم، فالبروتوكول متقفل. الواي فاي لسه half duplex وبيستخدم `CSMA/CA` (**تجنّب** التصادم).')],
      ['frame', 'شكل الـ Frame', T([['الحقل', 'دوره'], ['`Preamble` (7 byte)', 'مزامنة'], ['`SFD`', 'الفريم بيبدأ دلوقتي'], ['`Destination`', 'MAC المستقبل'], ['`Source`', 'MAC المرسل'], ['`Type`', '`0800` IPv4، `86DD` IPv6، `0806` ARP'], ['`Data`', 'البيانات، زي IP packet'], ['`FCS`', 'فحص السلامة']]) +
        P('`FCS`: المرسل يحسب قيمة، والمستقبل يحسبها تاني. مختلفة؟ الفريم **يترمي**. مفيش إعادة إرسال هنا، دي شغلة `TCP`.')],
      ['mac', 'MAC Address', P('48 bit (6 byte) بالـ hex. نفس العنوان بـ 3 أشكال: `0000.0c12.3456` (Cisco)، `00:00:0c:12:34:56`، `00-00-0c-12-34-56` (Windows).') +
        L(['أول 24 bit = `OUI`: كود الشركة من `IEEE` (`0000.0c` = Cisco).', 'آخر 24 bit: الشركة توزعهم. العنوان المحروق = `BIA`.', 'Broadcast = `FFFF.FFFF.FFFF`.', 'أنواعه: unicast (واحد)، multicast (مجموعة)، broadcast (الكل).']) +
        P('**تمرين:** `ipconfig /all` وشوف `Physical Address`، أول 6 خانات شركة كارتك.')],
    ],
    cards: [['CSMA/CD فين مستخدم؟', 'half duplex'], ['الواي فاي بيستخدم؟', 'CSMA/CA'], ['طول MAC؟', '48 bit'], ['OUI؟', 'أول 24 bit، كود الشركة'], ['FCS غلط؟', 'الفريم يترمي'], ['Type = 0800؟', 'IPv4']],
    quiz: [['بعد التصادم كل جهاز؟', ['يستنى وقت عشوائي', 'يبعت فورًا', 'يقفل الـ port'], ''], ['مين بيعيد إرسال الفريم الفاسد؟', ['طبقة أعلى زي TCP', 'FCS', 'Preamble'], '']],
  },
  {
    id: 'u3-03', title: 'الدرس 3: Collision Domain', secs: [
      ['what', 'يعني إيه', P('**Collision domain** = المنطقة اللي لو جهازين فيها بعتوا مع بعض يتخبطوا.')],
      ['hist', 'التطور', T([['الجهاز', 'بيعمل إيه', 'Collision domains'], ['كابل coax (`10BASE2`)', 'كل الأجهزة على سلك واحد', 'واحد'], ['`Hub` (`10BASE-T`، star)', 'يكرر الإشارة على الكل', 'واحد للكل'], ['`Bridge`', 'يتعلم MAC ويخزن الفريم', 'يقسمهم لاتنين'], ['`Switch`', 'bridge أسرع وبـ ports كتير', '**واحد لكل port**'], ['`Router`', 'مبينقلش frames بين الـ interfaces', 'بيقسم برضه']])],
      ['why', 'ليه لسه مهم؟', P('لو وصلت `hub` بالسويتش، المنطقة دي فيها تصادم، والـ port ده لازم يبقى **half duplex** بـ `CSMA/CD`. وكمان كارت شبكة أو port بايظ ممكن يعمل collisions.') +
        TIP('امتحان: عدد الـ collision domains = عدد الـ ports المستخدمة على السويتشات والراوترات. كل اللي على hub = واحد.')],
    ],
    cards: [['Switch بـ 8 أجهزة؟', '8 collision domains'], ['Hub بـ 8 أجهزة؟', 'واحد'], ['مين سلف السويتش؟', 'Bridge']],
    quiz: [['Hub عليه 3 أجهزة متوصل بـ port في switch، المنطقة دي كام domain؟', ['1', '3', '4'], ''], ['port متوصل بـ hub يشتغل؟', ['Half duplex', 'Full duplex', 'مقفول'], '']],
  },
  {
    id: 'u3-04', title: 'الدرس 4: Broadcast Domain', secs: [
      ['bc', 'Broadcast', P('حاجة الكل بيستقبلها. السويتش يطلعها من **كل الـ ports إلا اللي جت منه**. مثال: `ARP Request` والـ destination فيه `FF:FF:FF:FF:FF:FF`.') +
        P('والسويتش بيعمل flood كمان لو لسه مش عارف الـ MAC المطلوب.')],
      ['dom', 'Broadcast Domain', P('مجموعة الأجهزة اللي بتستقبل broadcast بعضها.') +
        T([['الجهاز', 'بيمرر broadcast؟'], ['Hub / Switch', 'أيوه'], ['**Router**', '**لأ**، بيقسم الـ domain'], ['`VLAN` على switch', 'كل VLAN domain لوحدها']]) +
        P('مثلًا: ports 1-9 في VLAN و 10-19 في VLAN تانية، ميتكلموش مع بعض من غير routing. افتراضيًا كل الـ ports في `VLAN 1`.')],
      ['why', 'ليه نصغّرها؟', P('الـ broadcast بيضيّع bandwidth، وكل جهاز لازم يشغل الـ CPU يبص فيه حتى لو مش ليه. من 1 لـ 1000 جهاز في domain عادي دلوقتي، بس جهاز واحد بيبعت كتير يأثر على الكل.')],
    ],
    cards: [['مين بيقسم broadcast domain؟', 'Router و VLAN'], ['السويتش بيعمل إيه في broadcast؟', 'flood لكل الـ ports إلا المصدر'], ['VLAN الافتراضية؟', '1']],
    quiz: [['Router بـ 3 interfaces مستخدمة، كام broadcast domain؟', ['3', '1', '0'], ''], ['Switch من غير VLANs، كام broadcast domain؟', ['1', 'بعدد الـ ports', '2'], '']],
  },
  {
    id: 'u3-05', title: 'الدرس 5: السويتش بيتعلم MAC إزاي', secs: [
      ['rule', 'القاعدتين', L(['**يتعلم** من عنوان **المصدر**: يسجل (MAC ، port).', '**يوجّه** حسب عنوان **الوجهة**: يعرفه؟ يبعت على port بتاعه. ميعرفوش؟ **flood**.'])],
      ['story', 'مثال', OL(['H1 (`AAA`) يبعت لـ H2 (`BBB`). السويتش يسجل `AAA` على port 1.', 'مش عارف `BBB`: يبعت لـ H2 و H3.', 'H2 يقبل، و H3 يرمي.', 'H2 يرد: السويتش يسجل `BBB` على port 2.', 'من دلوقتي الفريمات بينهم بس، و H3 ميشوفهاش.'])],
      ['show', 'على السويتش', CODE('SW1# show interfaces status\nSW1# show mac address-table dynamic\nVlan  Mac Address      Type     Ports\n1     fa16.3e15.d86d   DYNAMIC  Gi0/1\n1     fa16.3e5c.bc0f   DYNAMIC  Gi0/2\n1     fa16.3ed2.c7c2   DYNAMIC  Gi0/3\n\nSW1# show mac address-table dynamic address fa16.3e15.d86d\nSW1# show mac address-table dynamic interface Gi0/2')],
      ['age', 'Aging والمسح', P('لو السويتش مشافش العنوان **300 ثانية**، يمسحه.') + CODE('SW1# show mac address-table aging-time\nGlobal Aging Time: 300\nSW1# clear mac address-table dynamic        ! or: address / interface / vlan')],
      ['two', 'سويتشين', P('لو فيه SW1 و SW2 متوصلين على `Gi0/3`، SW1 هيسجل أجهزة SW2 **كلها** على `Gi0/3`. يعني port واحد ممكن يكون عليه MAC كتير.') +
        P('**تمرين (Packet Tracer):** switch و 3 أجهزة، `ping` ثم اعرض الجدول قبل وبعد.')],
    ],
    cards: [['بيتعلم من؟', 'Source MAC'], ['بيوجّه حسب؟', 'Destination MAC'], ['وجهة مجهولة؟', 'Flood'], ['Aging الافتراضي؟', '300 ثانية']],
    quiz: [['فريم لوجهة مش في الجدول؟', ['يتبعت لكل الـ ports إلا المصدر', 'يترمي', 'يروح للراوتر بس'], ''], ['الأمر اللي يعرض الجدول؟', ['show mac address-table', 'show arp', 'show ip route'], '']],
  },
  {
    id: 'u3-06', title: 'الدرس 6: Power over Ethernet', secs: [
      ['what', 'PoE', P('الكهربا تروح للجهاز **من كابل الشبكة نفسه**. بدأت مع تليفونات `VoIP`، وبعدين الـ Access Points والكاميرات وأجهزة `IoT` و `PoS`.') +
        L(['**PD** (`Powered Device`): الجهاز اللي بياخد كهربا.', '**PSE** (`Power Sourcing Equipment`): اللي بيديها.'])],
      ['span', 'Endspan و Midspan', T([['', 'Endspan', 'Midspan'], ['إيه هو', 'Switch فيه PoE', '`PoE injector` في النص'], ['مميزاته', 'جهاز واحد تديره', 'متغيرش السويتش القديم'], ['عيبه', 'ميزانية كهربا محدودة، ممكن مش كل port ياخد الأقصى', 'أجهزة أكتر ومكان وأعطال']]) +
        TIP('`Passive PoE` مش معيار: بيدّي كهربا على طول من غير تفاوض، وممكن **يحرق** جهاز مش بيدعم PoE.')],
      ['types', 'الأنواع', T([['Type', 'المعيار', 'من الـ PSE', 'يوصل للـ PD'], ['1 (PoE)', '`802.3af` (2003)', '15.4 W', '12.95 W'], ['2 (PoE+)', '`802.3at` (2009)', '30 W', '25.5 W'], ['3 (PoE++ / UPOE)', '`802.3bt` (2018)', '60 W', '~51 W'], ['4 (UPOE+)', '`802.3bt`', '99 W', '~71 W']]) +
        P('الفرق بين العمودين: **فقد في الكابل**. Type 1 يشتغل على `CAT3/5`، و Type 2 محتاج `CAT5` أو أعلى ومتوافق مع Type 1. Type 3 و 4 بيستخدموا الأزواج الأربعة. وسيسكو بدأت PoE خاص بيها حوالي 2000.') +
        L(['Type 1: تليفونات، AP عادي، كاميرا ثابتة.', 'Type 2: كاميرا `PTZ`، AP أقوى، شاشة.', 'Type 3: `thin client`، `PoS`، سويتش صغير.', 'Type 4: لابتوب أو تليفزيون.'])],
      ['modes', 'Modes', T([['Mode', 'الكهربا على'], ['A', 'أزواج البيانات (غالبًا endspan)'], ['B', 'الأزواج الفاضية في 10/100 (غالبًا injector)'], ['4-pair', 'الأربعة (Gigabit وأعلى مفيهوش زوج فاضي)']]) +
        P('الـ `PSE` هو اللي يختار. ولو الـ PD بطّل يسحب أقل حد (5-10mA) لمدة 400ms، يفصل عنه.')],
      ['class', 'Classification', OL(['**Detection**: جهد واطي، يدوّر على مقاومة `25kΩ`. موجودة؟ يبقى الجهاز يدعم PoE.', '**Classification**: نبضة، وحسب سحب الجهاز يتحدد الـ class.', 'Type 2 بـ class 4: تصنيف تاني، إما hardware بنبضة تانية (للـ injectors) أو software بـ `LLDP`.']) +
        T([['Class', '0', '1', '2', '3', '4', '5', '6', '7', '8'], ['PSE (W)', '15.4', '4', '7', '15.4', '30', '45', '60', '75', '99']]) +
        P('`802.3af` فيه classes 0-3 (و 0 هي الافتراضية)، `802.3at` ضاف 4، و `802.3bt` ضاف 5-8. وفي bt فيه `auto-class`: الـ PSE يقيس استهلاك الجهاز الفعلي.')],
      ['pc', 'مميزات وعيوب', L(['**مميزات**: توفير كابلات كهربا، `UPS` واحد يغذي الكل، حماية من الحمل الزايد، تحط الجهاز في أي مكان.', '**عيوب**: حرارة في الكابلات، تكييف أكتر، ممكن العزل يسيح، الأجهزة تعجّز أسرع، والمسافة ممكن تقل عن 100m.'])],
    ],
    cards: [['PSE و PD؟', 'اللي بيدي / اللي بياخد كهربا'], ['802.3af؟', '15.4 W'], ['802.3at؟', 'PoE+ لحد 30 W'], ['Midspan؟', 'PoE injector'], ['تفاوض software بـ؟', 'LLDP']],
    quiz: [['كاميرا محتاجة 25 W؟', ['Type 2', 'Type 1', 'Passive'], ''], ['سويتش قديم من غير PoE وجهاز واحد محتاج كهربا؟', ['Injector', 'Crossover', 'Hub'], '']],
  },
  {
    id: 'u3-07', title: 'الدرس 7: أشكال الشبكات', secs: [
      ['all', 'الأنواع', T([['Topology', 'الشكل', 'ميزة / عيب'], ['**Star**', 'الكل متوصل بسويتش في النص', 'بسيط / المركز لو وقع كله يقف'], ['**Full mesh**', 'كل جهاز متوصل بالكل', 'احتياط كامل / غالي و interfaces كتير'], ['**Partial mesh**', 'المهمين بس متوصلين بالكل', 'توازن بين السعر والاحتياط'], ['**Hub and spoke**', 'مركز (HQ) وفروع', 'الترافيك بين الفروع يعدي على المركز، وممكن firewall يفحصه'], ['**Hybrid**', 'خليط', 'ده الواقع']]) +
        FIG(flow(['Core', 'Distribution (full mesh)', 'Access (partial mesh)', 'Users (star)']), 'مثال Hybrid في شركة')],
      ['calc', 'حساب الـ Full mesh', P('عدد الخطوط = `n(n-1)/2`. 4 أجهزة = 6 خطوط. 10 أجهزة = 45.')],
      ['ex', 'مثال partial', P('في المبنى: access switches `A1` و `A2` متوصلين بـ `D1` و `D2`، ومفيش خط بين A1 و A2. أما D1 و D2 فمتوصلين ببعض.')],
    ],
    cards: [['خطوط full mesh لـ 5؟', '10'], ['Hub and spoke؟', 'مركز وفروع'], ['ليه partial mesh؟', 'أرخص وفيه احتياط']],
    quiz: [['6 routers في full mesh، كام خط؟', ['15', '12', '30'], '6×5÷2.'], ['فروع لازم تعدي على المقر؟', ['Hub and spoke', 'Full mesh', 'Bus'], '']],
  },
  {
    id: 'u3-08a', title: 'الدرس 8 — حصة 1: أعطال Speed و Duplex', secs: [
      ['start', 'أول خطوة', P('ping فاشل بين جهازين على سويتش؟ ابدأ بالـ interfaces.') + CODE('SW1# show ip interface brief\nSW1# show interfaces fa0/1\nFastEthernet0/1 is down, line protocol is down (notconnect)\n  Half-duplex, Auto-speed') +
        T([['الحالة', 'معناها'], ['`up / up`', 'شغال'], ['`down / down` (notconnect)', 'طبقة 1: كابل، نوع كابل، كارت، speed'], ['`up / down`', 'طبقة 2: encapsulation مثلًا'], ['`err-disabled`', 'السويتش قفله لسبب'], ['`administratively down`', 'معمول `shutdown`']])],
      ['dup', 'Duplex', CODE('SW1(config)# interface fa0/1\nSW1(config-if)# duplex auto') + P('`Gigabit` مفيهوش half duplex. و `CDP` ممكن يطلعلك رسالة `duplex mismatch`.') +
        TIP('غالبًا duplex mismatch مبيقفلش الـ link: بيشتغل ببطء مع `late collisions` و `CRC`. ركز على العدادات.')],
      ['spd', 'Speed', P('port مظبوط `10Mb/s` والطرف التاني مختلف: ممكن يقع.') + CODE('SW1(config)# interface fa0/3\nSW1(config-if)# speed auto\n%LINK-3-UPDOWN: Interface FastEthernet0/3, changed state to up')],
      ['cnt', 'عدادات تبص عليها', T([['العداد', 'غالبًا'], ['`CRC` / `input errors`', 'كابل وحش أو تشويش'], ['`collisions` / `late collision`', 'مشكلة duplex'], ['`runts` / `giants`', 'فريمات أصغر أو أكبر من الطبيعي']])],
    ],
    cards: [['down/down؟', 'طبقة 1'], ['up/down؟', 'طبقة 2'], ['late collision؟', 'duplex mismatch غالبًا'], ['يظبط السرعة تلقائي؟', 'speed auto']],
    quiz: [['status: administratively down، الحل؟', ['no shutdown', 'duplex auto', 'غير الكابل'], ''], ['CRC بيزيد؟', ['كابل أو تشويش', 'DNS', 'VLAN'], '']],
  },
  {
    id: 'u3-08b', title: 'الدرس 8 — حصة 2: err-disabled و Encapsulation', secs: [
      ['ed', 'Port Security', CODE('SW1# show interfaces fa0/1\nFastEthernet0/1 is down, line protocol is down (err-disabled)\n\nSW1# show interfaces status err-disabled\nPort   Status        Reason\nFa0/1  err-disabled  psecure-violation\n\nSW1# show port-security interface fa0/1\nPort Status            : Secure-shutdown\nMaximum MAC Addresses  : 1\nLast Source Address    : 000c.2928.5c6c\n\nSW1# show port-security interface fa0/1 address\n1  0019.569d.5742  SecureConfigured  Fa0/1') +
        P('الـ port مسموحله MAC واحد (`0019.569d.5742`) وجه جهاز تاني، فاتقفل.')],
      ['fix', 'الإصلاح', P('صلّح السبب (غيّر الـ MAC المسموح أو شيل port security)، وبعدين **اقفل وافتح** الـ port.') + CODE('SW1(config)# interface fa0/1\nSW1(config-if)# no switchport port-security\nSW1(config-if)# shutdown\nSW1(config-if)# no shutdown') +
        TIP('في الشغل الأحسن تغيّر العنوان المسموح بدل ما تشيل الحماية.')],
      ['vio', 'Violation modes', T([['Mode', 'الـ port', 'Log'], ['`shutdown` (الافتراضي)', 'err-disabled', 'أيوه'], ['`restrict`', 'يفضل up ويرمي الترافيك الغريب', 'أيوه'], ['`protect`', 'يفضل up ويرمي', 'لأ']]) + P('يعني عدم وجود err-disabled **مش** معناه إن مفيش مشكلة port security. بص كمان على `show mac address-table`.')],
      ['enc', 'Protocol mismatch', P('خط `Serial` بين راوترين: الحالة `up / down`.') + CODE('R1# show ip interface brief | include 1/0\nSerial1/0  192.168.12.1  YES manual up  down\nR1# show interfaces serial 1/0\n  Encapsulation HDLC\nR2# show interfaces serial 1/0\n  Encapsulation PPP\n\nR1(config)# interface serial 1/0\nR1(config-if)# encapsulation ppp') +
        P('الطرفين لازم نفس الـ encapsulation. معظم المشاكل بتبان من `show interfaces` على الطرفين ومقارنتهم.')],
    ],
    cards: [['سبب err-disabled هنا؟', 'psecure-violation'], ['ترجّع port من err-disabled؟', 'صلّح السبب ثم shutdown / no shutdown'], ['الـ violation الافتراضي؟', 'shutdown'], ['restrict و protect؟', 'الاتنين up، restrict بيسجل log']],
    quiz: [['serial up/down و encapsulation مختلف، طبقة؟', ['2', '1', '4'], ''], ['يعرض سبب err-disabled؟', ['show interfaces status err-disabled', 'show ip route', 'show vlan'], '']],
  },
];
