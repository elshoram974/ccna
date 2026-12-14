// Unit 3: Network Access, part 4 (Wireless). Twelve lessons.
module.exports = ({ P, TIP, L, OL, T, FIG, flow, CODE }) => [
  {
    id: 'w-01a', title: 'الدرس 29 — حصة 1: الشبكة اللاسلكية', secs: [
      ['diff', 'إيه المختلف عن الكابل', P('البيانات ماشية في الهوا بموجات `radio`. والإرسال والاستقبال على **نفس التردد**، فالـ `Wi-Fi` شغال `half-duplex`: واحد بس يتكلم في المرة.') +
        T([['', 'كابل `half-duplex`', '`Wi-Fi`'], ['البروتوكول', '`CSMA/CD`: يكتشف التصادم', '`CSMA/CA`: **يتجنبه** (يسمع ويستنى دوره)']]) +
        P('في الهوا صعب تكتشف إن إشارتين خبطوا في بعض، عشان كده بنتجنب من الأول.')],
      ['issues', 'التحديات', T([['التحدي', 'معناه'], ['`Coverage`', 'تحط الـ access points فين وبأنهي تردد'], ['`Interference`', 'أجهزة كتير على نفس التردد'], ['`Privacy`', 'أي حد قريب يسمع، فلازم authentication و encryption'], ['`Regulations`', 'كل دولة ليها قوانين للقوة والترددات']])],
      ['signal', 'اللي بيأذي الإشارة', T([['الظاهرة', 'معناها', 'مثال'], ['`Reflection`', 'الإشارة ترتد', 'معدن، أسانسير'], ['`Scattering`', 'تتفرتك لأجزاء ضعيفة', 'سطح خشن'], ['`Absorption`', 'المادة تمتصها', 'مياه وجسم الإنسان']]) +
        TIP('التردد الأعلى = سرعة أعلى، بس مدى أقل.')],
      ['orgs', 'المنظمات', T([['المنظمة', 'شغلتها'], ['`ITU-R`', 'تنظم ترددات الراديو في العالم'], ['`IEEE`', 'تعمل المعايير، والـ Wi-Fi اسمه `802.11`'], ['`Wi-Fi Alliance`', 'منظمة غير ربحية، تختبر الأجهزة وتديها شهادة `Wi-Fi`']])],
    ],
    cards: [['Wi-Fi شغال full ولا half duplex؟', 'half duplex'], ['CSMA/CA؟', 'تجنب التصادم'], ['مثال absorption؟', 'المياه وجسم الإنسان'], ['مين بيعمل معيار 802.11؟', 'IEEE']],
    quiz: [['الـ Wi-Fi بيستخدم؟', ['CSMA/CA', 'CSMA/CD', 'Token Ring'], 'بيتجنب التصادم.'], ['الإشارة بترتد من المعدن، اسمها؟', ['Reflection', 'Absorption', 'Scattering'], '']],
  },
  {
    id: 'w-01b', title: 'الدرس 29 — حصة 2: الترددات والقنوات', secs: [
      ['ism', 'ترددات ISM', P('ترددات `ISM` (`Industrial, Scientific, Medical`) أي حد يستخدمها **من غير ترخيص**. العيب: زحمة وتداخل. الـ `Wi-Fi` بيستخدم `2.4 GHz` و `5 GHz`.')],
      ['std', 'المعايير', T([['المعيار', 'التردد', 'أقصى سرعة'], ['`802.11a`', '5 GHz', '54 Mbit'], ['`802.11b`', '2.4 GHz', '11 Mbit'], ['`802.11g`', '2.4 GHz', '54 Mbit'], ['`802.11n`', '2.4 و 5 GHz', '600 Mbit'], ['`802.11ac`', '5 GHz', 'أعلى من Gigabit (نظريًا)']]) +
        L(['`b` و `g` متوافقين لأنهم على نفس التردد.', 'دي سرعات نظرية في الطبقة 1. الفعلي أقل بكتير بسبب الـ headers والـ half-duplex.'])],
      ['ch', 'القنوات', P('في `2.4 GHz` القنوات متداخلة. اللي **مش** متداخلين 3 بس:') + P('<bdi><b>1 — 6 — 11</b></bdi>') +
        L(['`5 GHz` فيه قنوات أكتر بكتير، بس تغطيته أقل من `2.4 GHz`.', '`Channel bonding`: تدمج قناتين فتاخد ضعف العرض وسرعة أعلى. في `2.4 GHz` ده بيسيبك من غير أي قناة نضيفة.'])],
      ['old', 'حماية قديمة مبتنفعش', T([['الطريقة', 'ليه فاشلة'], ['`MAC filtering`', 'الـ MAC بيتبعت من غير تشفير حتى مع WPA2، وسهل يتقلد'], ['إخفاء الـ `SSID`', 'بيختفي من الـ `beacon` بس، ولسه ظاهر في `probe request/response`'], ['`WEP`', 'بيتكسر في دقايق']]) +
        TIP('متعملش sniffing على شبكة مش بتاعتك أو من غير تصريح.')],
    ],
    cards: [['القنوات غير المتداخلة في 2.4؟', '1 و 6 و 11'], ['أقصى سرعة 802.11g؟', '54 Mbit'], ['802.11a على أنهي تردد؟', '5 GHz'], ['ليه إخفاء SSID مش حماية؟', 'ظاهر في probe frames']],
    quiz: [['قنوات 2.4 غير المتداخلة؟', ['1, 6, 11', '1, 2, 3', '1, 5, 10'], ''], ['أنهي تغطيته أحسن؟', ['2.4 GHz', '5 GHz', 'زي بعض'], ''], ['أسرع معيار من دول؟', ['802.11n', '802.11g', '802.11b'], '']],
  },
  {
    id: 'w-02', title: 'الدرس 30: الـ Wireless LAN في البيت والشركة', secs: [
      ['soho', 'في البيت (SOHO)', P('راوتر البيت جهاز واحد جواه: `router` و `switch` و `access point` وممكن `modem`.') +
        P('الـ `AP` اللي بيعمل كل حاجة لوحده اسمه **autonomous AP**. بيكلم الموبايلات بـ `802.11`، ويكلم الشبكة السلكية بـ `Ethernet`.')],
      ['ent', 'في الشركة', L(['`AP` واحد ميكفيش: التغطية والسرعة محدودين.', 'بنوزع APs كتير في الـ `access layer`، قريب من المستخدمين.', '**Roaming**: تتحرك من AP للتاني من غير ما تفصل.'])],
      ['wlc', 'الـ WLC', P('عشان الـ APs تبقى شبكة واحدة، بنجيب `WLC` (`Wireless LAN Controller`). هو اللي يدير، والـ APs تبقى خفيفة (`Lightweight AP`) وشغلها تمرر الترافيك.') +
        FIG(flow(['Wireless client', 'Lightweight AP', 'CAPWAP tunnel', 'WLC', 'Wired network']), 'الترافيك بيعدي على الـ WLC') +
        T([['', '`Autonomous AP`', '`Lightweight AP` + `WLC`'], ['الإعداد', 'كل AP لوحده', 'مرة واحدة على الـ WLC'], ['SSID جديد', 'تضيفه على كل AP', 'يتوزع على الكل'], ['المناسب', 'البيت والأماكن الصغيرة', 'الشركات']])],
    ],
    cards: [['Autonomous AP؟', 'بيعمل كل حاجة لوحده'], ['Roaming؟', 'التنقل بين APs من غير فصل'], ['WLC؟', 'بيدير الـ APs مركزيًا'], ['النفق بين AP و WLC؟', 'CAPWAP']],
    quiz: [['مين بيعمل authentication في شبكة فيها lightweight APs؟', ['WLC', 'السويتش', 'كل AP لوحده'], ''], ['راوتر البيت فيه؟', ['autonomous AP', 'lightweight AP', 'WLC'], '']],
  },
  {
    id: 'w-03a', title: 'الدرس 31 — حصة 1: الـ Service Sets', secs: [
      ['ssid', 'SSID و BSSID', P('`Service set` = مجموعة أجهزة wireless بتتكلم مع بعض بنظام معين.') +
        T([['', 'معناه'], ['`SSID`', 'اسم الشبكة اللي بتشوفه. **مش لازم يكون فريد**'], ['`BSSID`', '`MAC address` بتاع راديو الـ AP. **فريد**']])],
      ['types', 'الأنواع', T([['النوع', 'معناه'], ['`IBSS` (ad hoc)', 'أجهزة متوصلة ببعض **من غير AP**'], ['`BSS`', '`AP` واحد وكل الأجهزة بتعدي عليه'], ['`ESS`', 'كذا AP بنفس الـ `SSID` متوصلين بالسلكي'], ['`MBSS` (mesh)', 'APs متوصلة ببعض لاسلكيًا']])],
      ['bss', 'الـ BSS', L(['الجهاز يبعت `association request`، والـ AP يقبل أو يرفض. بعد القبول اسمه `client` أو `STA`.', 'كل الترافيك يعدي على الـ AP، **حتى بين جهازين جنب بعض**.', 'مساحة تغطية الـ AP اسمها `BSA` (`Basic Service Area`).', 'الـ BSS كلها على **قناة واحدة**.'])],
      ['ds', 'الـ DS', P('الشبكة السلكية اللي ورا الـ AP اسمها `Distribution System`. الـ AP يتوصل بالسويتش بـ `802.1Q trunk`، وكل `SSID` يتربط بـ `VLAN`، وكل واحدة ليها `BSSID` (غالبًا الـ MAC + 1).') +
        FIG(flow(['SSID Staff = VLAN 20 / SSID Guest = VLAN 30', 'Access Point', '802.1Q trunk', 'Switch']), 'نفس الراديو، شبكتين')],
    ],
    cards: [['IBSS؟', 'ad hoc من غير AP'], ['BSSID؟', 'MAC راديو الـ AP'], ['BSA؟', 'مساحة تغطية الـ AP'], ['DS؟', 'الشبكة السلكية ورا الـ AP']],
    quiz: [['شبكة من غير AP؟', ['IBSS', 'BSS', 'ESS'], ''], ['جهازين في نفس الـ BSS بيتكلموا؟', ['عن طريق الـ AP', 'مباشرة', 'عن طريق الراوتر بس'], ''], ['اللينك بين AP وسويتش فيه كذا SSID؟', ['trunk', 'access', 'console'], '']],
  },
  {
    id: 'w-03b', title: 'الدرس 31 — حصة 2: ESS و Mesh و أوضاع تانية', secs: [
      ['ess', 'ESS', P('محتاجينها لسببين: **التغطية** (AP واحد ميكفيش دور كامل)، و**السرعة** (القناة واحدة و half-duplex، وكل ما المستخدمين زادوا السرعة قلت. والجهاز البعيد بيبعت ببطء فياخد وقت هوا أكتر).') +
        L(['نفس الـ `SSID`، وكل AP ليه `BSSID` مختلف.', 'لازم **overlap** بين الـ APs عشان `roaming`.', 'APs المتجاورة على **قنوات مختلفة** عشان متتداخلش.'])],
      ['mesh', 'Mesh (MBSS)', P('لما توصيل كابل لكل AP صعب (مدينة مثلًا).') +
        FIG(flow(['Wired network', 'RAP (Root AP)', 'MAP (wireless backhaul)', 'MAP', 'Clients']), 'واحد على الأقل بالكابل') +
        L(['غالبًا راديو للـ `backhaul` بين الـ APs، وراديو للـ clients.', 'محتاج بروتوكول يختار أحسن طريق من غير loop: معيار `802.11s`، و Cisco عندها `AWPP`.'])],
      ['modes', 'أوضاع تانية', T([['الوضع', 'شغلته', 'ملاحظة'], ['`Repeater`', 'يعيد إرسال الإشارة لمدى أبعد', 'overlap حوالي 50%، ولو راديو واحد السرعة **تقل للنص**'], ['`Workgroup Bridge`', 'يوصل جهاز سلكي (طابعة قديمة) بالـ Wi-Fi', '`uWGB` لجهاز واحد، `WGB` (Cisco) لكذا جهاز'], ['`Outdoor Bridge`', 'يربط مبنيين من غير كابل', '`point-to-point` أو `point-to-multipoint`']]) +
        TIP('في `point-to-point` بنستخدم antennas موجهة (`directional`). الموقع اللي في النص في `multipoint` بياخد `omnidirectional`.')],
    ],
    cards: [['ليه ESS؟', 'التغطية والسرعة'], ['RAP؟', 'AP في الـ mesh متوصل بالكابل'], ['Repeater براديو واحد؟', 'السرعة تقل للنص تقريبًا'], ['WGB؟', 'يوصل أجهزة سلكية بشبكة wireless']],
    quiz: [['APs في ESS المتجاورة تبقى على؟', ['قنوات مختلفة', 'نفس القناة', 'نفس الـ BSSID'], ''], ['تربط مبنيين من غير كابل؟', ['Outdoor Bridge', 'Repeater', 'IBSS'], ''], ['معيار الـ mesh؟', ['802.11s', '802.11i', '802.1X'], '']],
  },
  {
    id: 'w-04', title: 'الدرس 32: معماريات Cisco اللاسلكية', secs: [
      ['auto', 'Autonomous (Local MAC)', P('كل الذكاء جوه الـ AP. بيتوصل بـ `trunk` فيه مثلًا `VLAN 10` للإدارة و `20` و `30` للـ SSIDs، وتدخل عليه بـ `SSH` تظبط القناة والقوة والـ SSIDs.') +
        L(['كل AP يتظبط **لوحده**.', 'الـ VLANs لازم تتمد في الشبكة كلها (`stretched VLANs`) عشان الـ roaming.', 'مفيش نقطة مركزية لـ `QoS` أو `IDS`.', 'تمام لشبكة صغيرة، مبتكبرش كويس. (`Cisco Prime` يسهّل الإدارة شوية.)'])],
      ['split', 'Split-MAC', P('نقسم الشغل: اللي **لازم فورًا** يفضل في الـ AP، والإدارة تروح للـ `WLC`.') +
        T([['`Lightweight AP` (real-time)', '`WLC` (management)'], ['إرسال فريمات 802.11', '`authentication`'], ['`MAC management`', '`association` و `roaming`'], ['التشفير', 'الأمان و `QoS`']]) +
        L(['الـ AP مبيشتغلش من غير WLC (الاستثناء `FlexConnect`).', 'الاتنين بيتأكدوا من بعض بشهادات `X.509`، فمحدش يضيف AP غريب.'])],
      ['capwap', 'CAPWAP', P('نفق بين الـ AP والـ WLC (معيار `RFC 5415`، أصله `LWAPP` من Cisco).') +
        T([['النفق', 'شايل إيه', 'UDP port', 'مشفر؟'], ['`Control`', 'إعداد وإدارة الـ AP', '`5246`', 'أيوه'], ['`Data`', 'ترافيك الـ clients', '`5247`', 'لأ افتراضيًا']]) +
        L(['الـ AP على `access port` في أي VLAN، المهم يوصل للـ WLC بالـ IP.', 'الـ WLC على `trunk` فيه كل VLANs الـ SSIDs.'])],
      ['wlcf', 'اللي الـ WLC بيقدر يعمله', L(['`RF monitoring` واكتشاف `rogue APs`.', '`WIPS`: يمنع الدخول غير المصرح.', 'يختار القناة وقوة الإرسال لكل AP تلقائي.', 'يوزع الـ clients على الـ APs، و roaming سريع.', '`Self-healing`: لو AP مات، يزود قوة اللي حواليه.'])],
      ['cloud', 'Cloud-based AP (Meraki)', P('الإدارة في الكلاود (`Cisco Meraki`): الـ AP يتوصل بالإنترنت ويظبط نفسه، وتتابع من `dashboard`.') +
        T([['', 'رايح فين'], ['`Control plane` (إدارة)', 'الكلاود'], ['`Data plane` (ترافيك المستخدمين)', 'يفضل في الشبكة المحلية، فمحتاج `trunk` للـ AP']])],
    ],
    cards: [['Split-MAC؟', 'real-time في AP، والإدارة في WLC'], ['CAPWAP ports؟', '5246 control و 5247 data'], ['مين مشفر افتراضيًا؟', 'control tunnel'], ['Meraki؟', 'cloud-based: الإدارة بس في الكلاود']],
    quiz: [['التشفير في split-MAC بيتعمل في؟', ['الـ AP', 'الـ WLC', 'السويتش'], 'real-time.'], ['بورت سويتش للـ lightweight AP؟', ['access', 'trunk', 'routed'], ''], ['في Meraki داتا المستخدمين؟', ['تفضل محلية', 'تروح الكلاود', 'تعدي على WLC'], '']],
  },
  {
    id: 'w-05', title: 'الدرس 33: أوضاع الـ AP', secs: [
      ['modes', 'الأوضاع', P('AP كتير من Cisco يشتغل `autonomous` أو `lightweight` حسب الـ image. وضع الـ lightweight الافتراضي `local`.') +
        T([['الوضع', 'شغلته', 'يخدم clients؟'], ['`Local`', 'يعمل BSS على قناة، وفي الفاضي يمسح باقي القنوات (noise و rogue و IDS)', 'أيوه'], ['`Monitor`', 'حساس بس: مبيبعتش. IDS و rogue وتحديد مكان الأجهزة', 'لأ'], ['`FlexConnect`', 'لفرع بعيد: يعمل switching محلي ويفضل شغال لو الـ WAN وقع', 'أيوه'], ['`Sniffer`', 'يلقط الفريمات ويبعتها لـ `Wireshark` أو `Omnipeek`', 'لأ'], ['`Rogue Detector`', 'يقارن على الشبكة **السلكية** الـ MACs اللي اتشافت في الهوا', 'لأ'], ['`Bridge/Mesh`', 'يربط مواقع أو يعمل mesh', 'لأ'], ['`Flex+Bridge`', 'mesh مع قدرات FlexConnect', 'حسب الإعداد'], ['`SE-Connect`', 'تحليل الطيف (`spectrum`) لمعرفة مصدر التداخل', 'لأ']])],
      ['flex', 'ليه FlexConnect', FIG(flow(['Branch AP (FlexConnect)', 'WAN link', 'WLC at HQ']), 'لو الـ WAN وقع، الفرع يكمل شغل') +
        P('AP بوضع `local` في فرع: كل داتا المستخدمين تلف على الـ WAN للـ HQ، ولو الـ WAN وقع الـ Wi-Fi يقع.')],
    ],
    cards: [['الوضع الافتراضي؟', 'local'], ['وضع لفرع بعيد؟', 'FlexConnect'], ['وضع تحليل التداخل؟', 'SE-Connect'], ['Monitor mode؟', 'حساس من غير إرسال']],
    quiz: [['AP يبعت الفريمات لـ Wireshark؟', ['Sniffer', 'Monitor', 'Local'], ''], ['فرع والـ WAN بيقع كتير؟', ['FlexConnect', 'Local', 'SE-Connect'], ''], ['وضع Monitor يخدم clients؟', ['لأ', 'أيوه', 'على 5 GHz بس'], '']],
  },
  {
    id: 'w-06', title: 'الدرس 34: أماكن نشر الـ WLC', secs: [
      ['models', 'الأربع طرق', T([['الطريقة', 'الـ WLC فين', 'أقصى APs', 'أقصى clients'], ['`Unified` (centralized)', 'جهاز في الـ core', '6000', '64000'], ['`Cloud-based`', 'VM في data center (private cloud)', '3000', '32000'], ['`Embedded`', 'جوه switch stack', '200', '4000'], ['`Mobility Express`', 'جوه AP', '100', '2000']]) +
        TIP('`Cloud-based WLC` **غير** `Meraki`. هنا لسه فيه WLC وأنفاق CAPWAP.')],
      ['when', 'تختار إيه', L(['`Unified`: campus كبير، وأغلب الترافيك رايح للإنترنت أو data center. سهل تطبق الأمان في مكان واحد.', '`Cloud-based`: campus أصغر وعندك data center.', '`Embedded`: فرع أو campus صغير. الـ APs ممكن تبقى على سويتشات تانية.', '`Mobility Express`: فرع فيه APs قليلة. ميزات أقل.', 'محتاج أكتر من الحد؟ ضيف WLC تاني.'])],
    ],
    cards: [['Unified WLC أقصى APs؟', '6000'], ['Cloud-based؟', '3000'], ['Embedded؟', '200'], ['Mobility Express؟', '100']],
    quiz: [['WLC جوه AP؟', ['Mobility Express', 'Embedded', 'Unified'], ''], ['WLC جوه switch stack؟', ['Embedded', 'Cloud-based', 'Meraki'], ''], ['أكبر واحد؟', ['Unified', 'Cloud-based', 'Embedded'], '']],
  },
  {
    id: 'w-07a', title: 'الدرس 35 — حصة 1: إعداد السويتش للـ WLC', secs: [
      ['plan', 'الخطة', T([['VLAN', 'استخدامها', 'Subnet'], ['10', 'management (WLC و APs)', '`192.168.10.0/24`'], ['20', 'SSID1', '`192.168.20.0/24`'], ['30', 'SSID2 (مثلًا ضيوف)', '`192.168.30.0/24`']]) +
        P('`WLC1` = `192.168.10.100`، و `SW1` = `.254` في كل VLAN. السويتش L3 وهو الـ gateway و `DHCP`.')],
      ['vlan', '1) الـ VLANs والـ ports', CODE('SW1(config)# vlan 10\nSW1(config-vlan)# name MANAGEMENT\nSW1(config)# vlan 20\nSW1(config-vlan)# name SSID1\nSW1(config)# vlan 30\nSW1(config-vlan)# name SSID2\n\n! to the WLC: trunk\nSW1(config)# interface gi0/6\nSW1(config-if)# switchport trunk encapsulation dot1q\nSW1(config-if)# switchport mode trunk\nSW1(config-if)# switchport trunk allowed vlan 10,20,30\n\n! to the APs: access\nSW1(config)# interface range gi0/7 - 8\nSW1(config-if-range)# switchport mode access\nSW1(config-if-range)# switchport access vlan 10\nSW1(config-if-range)# spanning-tree portfast')],
      ['l3', '2) الـ routing و DHCP', CODE('SW1(config)# ip routing\nSW1(config)# interface vlan 10\nSW1(config-if)# ip address 192.168.10.254 255.255.255.0\nSW1(config)# interface vlan 20\nSW1(config-if)# ip address 192.168.20.254 255.255.255.0\nSW1(config)# interface vlan 30\nSW1(config-if)# ip address 192.168.30.254 255.255.255.0\n\nSW1(config)# ip dhcp pool VLAN10\nSW1(dhcp-config)# network 192.168.10.0 255.255.255.0\nSW1(dhcp-config)# default-router 192.168.10.254\n! repeat for VLAN20 and VLAN30') +
        P('الـ APs في نفس VLAN بتاع الـ WLC، فبتلاقيه **لوحدها**.')],
    ],
    cards: [['بورت الـ WLC؟', 'trunk'], ['بورت الـ AP (lightweight)؟', 'access في VLAN الإدارة'], ['يشغل routing على L3 switch؟', 'ip routing']],
    quiz: [['ليه WLC على trunk؟', ['محتاج كل VLANs الـ SSIDs', 'عشان PoE', 'عشان CAPWAP مشفر'], ''], ['أمر DHCP يحدد الـ gateway؟', ['default-router', 'ip gateway', 'network'], '']],
  },
  {
    id: 'w-07b', title: 'الدرس 35 — حصة 2: الـ Wizard والتأكد', secs: [
      ['boot', 'أول تشغيل', P('المثال `WLC 2504` و APs `2702`. لو عايز reset: وأنت بتشغّل اضغط `ESC` واختار `Clear configuration`. بعدها يبدأ الـ wizard. اللي بين `[ ]` هو الافتراضي، واضغط Enter تاخده.')],
      ['wiz', 'إجابات الـ wizard', T([['السؤال', 'الإجابة'], ['`Terminate autoinstall?`', '`yes` (Enter)'], ['`System Name`', '`WLC1`'], ['`Administrative User / Password`', '`admin` وباسورد قوي'], ['`Link Aggregation`', '`NO`'], ['`Management IP / Netmask / Router`', '`192.168.10.100` / `255.255.255.0` / `192.168.10.254`'], ['`Management VLAN / Port`', '`10` / `1`'], ['`DHCP Server`', '`192.168.10.254`'], ['`Virtual Gateway IP`', '`192.0.2.1`'], ['`Multicast IP`', '`239.1.1.1`'], ['`Mobility/RF Group Name`', '`mobility`'], ['`Network Name (SSID)`', '`lab`'], ['`Configure a RADIUS Server now?`', '`no`'], ['`Country Code`', 'كود بلدك'], ['`802.11a / b / g` و `Auto-RF`', 'سيبهم `YES`'], ['الوقت', '`NTP` أو يدوي'], ['`Configuration correct?`', '`yes` ثم يعمل reboot']]) +
        L(['`Virtual IP`: للتعامل بين الـ WLC والـ clients بس (mobility، DHCP relay، guest web login). `192.0.2.0/24` مخصصة للتجارب فآمنة. زمان كانوا بيستخدموا `1.1.1.1`، ودلوقتي ده DNS بتاع Cloudflare.', 'نفس `Mobility group` = الـ WLCs تعمل roaming وتسند بعض. نفس `RF group` = تحسب القنوات سوا.'])],
      ['ver', 'التأكد', CODE('SW1# show ip dhcp binding\n192.168.10.22   01d4.6d50.fa18.64   Automatic\n192.168.10.23   0188.1dfc.af4e.58   Automatic') +
        OL(['شوف إن الـ APs خدت IP (الأمر اللي فوق).', 'افتح المتصفح على `https://192.168.10.100`.', 'ادخل باليوزر والباسورد.', 'في الـ dashboard تأكد إن الـ APs عملت join.', 'للإعداد اضغط `Advanced` فوق على اليمين.'])],
    ],
    cards: [['IP الـ virtual interface؟', '192.0.2.1'], ['تعرف إن APs خدت IP؟', 'show ip dhcp binding'], ['شاشة الإعدادات الكاملة؟', 'Advanced']],
    quiz: [['ليه متستخدمش 1.1.1.1 كـ virtual IP؟', ['ده DNS عام', 'private', 'multicast'], ''], ['Auto-RF بيعمل؟', ['يختار القناة والقوة', 'يشفر', 'يوزع IP'], '']],
  },
  {
    id: 'w-08', title: 'الدرس 36: مقدمة أمان الـ Wireless', secs: [
      ['why', 'المشكلة', P('على الكابل بتشوف ترافيكك (والـ broadcast) بس. في الهوا **أي حد قريب يلقط كل حاجة** ومن غير ما تحس.') +
        T([['محتاجين', 'بيحل إيه'], ['`Authentication`', 'مين مسموح يدخل، والـ AP ده حقيقي ولا لأ'], ['`Encryption`', 'محدش غيرنا يقرا'], ['`Integrity`', 'محدش غيّر الرسالة في الطريق']])],
      ['auth', 'Authentication', L(['الافتراضي `open`: أي حد يدخل.', '`Pre-shared key` (`PSK`): باسورد واحد للكل. لو جهاز اتسرق لازم تغيره على **كل** الأجهزة.', 'يوزر وباسورد لكل شخص: أقوى، وتقفل الحساب المسروق بس.', 'للضيوف: `SSID` تاني على VLAN محدودة.']) +
        P('وكمان **الجهاز لازم يتأكد من الـ AP**. ممكن حد يعمل `rogue AP` بنفس الاسم، فتتوصل بيه ويقرا كل حاجة (`man in the middle`).')],
      ['enc', 'Encryption', L(['لكل `client` مفتاح خاص، فواحد ميقراش ترافيك التاني.', 'الـ `broadcast` والـ `multicast` ليهم `group key` مشترك.', 'كل `SSID` ليه طريقة auth وتشفير **واحدة**. عايز غيرها؟ اعمل SSID تاني.'])],
      ['mic', 'MIC', P('`Message Integrity Check`: المرسل يعمل "ختم" من البيانات ويحطه جوه الفريم المشفر. المستقبل يحسبه تاني، ولو مختلف يبقى الرسالة اتعبث فيها.') +
        FIG(flow(['Data + MIC', 'Encrypt', 'Air', 'Decrypt', 'Recalculate MIC and compare']), 'كشف التعديل')],
    ],
    cards: [['3 أركان الأمان؟', 'authentication, encryption, integrity'], ['rogue AP؟', 'AP مزيف بنفس الـ SSID'], ['MIC؟', 'ختم يكشف التعديل'], ['group key؟', 'للـ broadcast والـ multicast']],
    quiz: [['تمنع التصنت بـ؟', ['encryption', 'MIC', 'SSID مخفي'], ''], ['تكشف تعديل الرسالة بـ؟', ['MIC', 'PSK', 'BSSID'], ''], ['عيب PSK الأساسي؟', ['مفتاح واحد للكل', 'بطيء', 'محتاج RADIUS'], '']],
  },
  {
    id: 'w-09', title: 'الدرس 37: طرق الـ Authentication', secs: [
      ['open', 'Open', P('الـ AP يقبل أي طلب. ممكن يبقى فوقه **web page** تطلب بيانات (مطار، فندق)، وكل الترافيك مقفول لحد ما تدخلها.')],
      ['wep', 'WEP', P('`Wired Equivalent Privacy`: بيشفر بـ `RC4`. **مكسور ومتقاعد من 2004**.') +
        L(['`Open`: من غير إثبات، والمفتاح للتشفير بس.', '`Shared key`: الـ AP يبعت `challenge`، والجهاز يشفره بالمفتاح ويرجعه.', 'المفتاح 64 أو 128 bit (10 أو 26 رقم hex)، منهم 24 bit اسمهم `IV` بيتبعتوا مكشوفين.'])],
      ['x', '802.1X / EAP', P('`EAP` إطار عام لطرق authentication، و `802.1X` بيقفل المنفذ لحد ما تنجح.') +
        FIG(flow(['Supplicant (client)', 'Authenticator (AP / WLC)', 'Authentication Server (RADIUS)']), 'التلات أدوار') +
        P('الجهاز يعمل `open auth` و `associate`، والـ authenticator يمنع كل حاجة إلا رسايل الـ authentication لحد ما الـ RADIUS يوافق.')],
      ['eap', 'أنواع EAP', T([['النوع', 'بيعتمد على', 'شهادات', 'ملاحظة'], ['`LEAP` (Cisco)', 'يوزر وباسورد، مفاتيح WEP متغيرة', 'لأ', 'ضعيف، متستخدموش'], ['`EAP-FAST` (Cisco)', '`PAC` ثم `TLS tunnel`', 'لأ', 'محتاج ISE أو ACS'], ['`PEAP`', 'شهادة على السيرفر، وباسورد (`MS-CHAPv2` أو `GTC`) جوه النفق', 'على **السيرفر** بس', 'الأكثر انتشارًا'], ['`EAP-TLS`', 'شهادات من الطرفين', 'السيرفر **والأجهزة**', 'الأقوى والأصعب (محتاج `PKI`)']]) +
        L(['`EAP-FAST` مراحل: `0` توزيع الـ PAC، `1` بناء النفق، `2` authentication المستخدم جواه.', 'في `PEAP` اظبط الأجهزة تثق في شهادات معينة بس، ومتسيبش القرار للمستخدم.'])],
    ],
    cards: [['802.1X أدوار؟', 'supplicant, authenticator, authentication server'], ['السيرفر غالبًا؟', 'RADIUS'], ['EAP-TLS محتاج؟', 'شهادة على السيرفر والأجهزة'], ['PEAP محتاج شهادة فين؟', 'السيرفر بس']],
    quiz: [['الأقوى؟', ['EAP-TLS', 'PEAP', 'LEAP'], ''], ['الـ authenticator في wireless؟', ['AP أو WLC', 'اللابتوب', 'RADIUS'], ''], ['PAC تبع؟', ['EAP-FAST', 'PEAP', 'WEP'], '']],
  },
  {
    id: 'w-10', title: 'الدرس 38: التشفير والسلامة', secs: [
      ['sum', 'الصورة الكاملة', T([['البروتوكول', 'التشفير', 'السلامة', 'تبع'], ['`WEP`', '`RC4`', 'ضعيفة', 'الأصلي'], ['`TKIP`', '`RC4`', '`Michael` MIC', '`WPA`'], ['`CCMP`', '`AES` counter mode', '`CBC-MAC`', '`WPA2`'], ['`GCMP`', '`AES` counter mode', '`GMAC`', '`WPA3`']])],
      ['tkip', 'TKIP', P('حل **مؤقت** عشان الأجهزة القديمة اللي الـ hardware بتاعها `RC4` بس.') +
        L(['`MIC` اسمها `Michael`.', '`sequence counter` و `timestamp` ضد `replay attack` (إعادة إرسال فريم قديم).', 'مفتاح مختلف لكل فريم (`key mixing`).', '`IV` بقى 48 bit بدل 24.', 'الـ MIC فيها MAC المرسل.']) +
        TIP('`TKIP` دلوقتي ضعيف ومتقاعد من `802.11-2012`.')],
      ['ccmp', 'CCMP', P('`AES` أقوى تشفير منتشر. `CCMP` = `AES` counter mode للتشفير + `CBC-MAC` للسلامة. محتاج hardware يدعم `AES`.')],
      ['gcmp', 'GCMP', P('أسرع من `CCMP` لأنه بيشتغل بالتوازي. ظهر مع سرعات `802.11ad`. بيدعم `AES` 128 أو 256.')],
    ],
    cards: [['TKIP بيستخدم؟', 'RC4'], ['CCMP بيستخدم؟', 'AES + CBC-MAC'], ['GCMP السلامة؟', 'GMAC'], ['replay attack؟', 'إعادة إرسال فريم قديم']],
    quiz: [['WPA2 بيستخدم؟', ['CCMP', 'TKIP بس', 'WEP'], ''], ['أنهي مبني على RC4؟', ['TKIP', 'CCMP', 'GCMP'], '']],
  },
  {
    id: 'w-11', title: 'الدرس 39: WPA و WPA2 و WPA3', secs: [
      ['modes', 'Personal و Enterprise', P('`WPA` شهادة من `Wi-Fi Alliance`. ليها وضعين:') +
        T([['`Personal`', '`Enterprise`'], ['`PSK`', '`802.1X` + `RADIUS`'], ['المفتاح مبيتبعتش، بيتعمل منه مفاتيح بـ `4-way handshake`', 'أي `EAP` method']])],
      ['ver', 'الإصدارات', T([['', '`WPA` (2003)', '`WPA2` (2004)', '`WPA3` (2018)'], ['التشفير', '`TKIP` (RC4)', '`AES-CCMP`', '`AES` (CCMP / GCMP)'], ['`PMF`', 'لأ', 'اختياري', '**إجباري**']]) +
        L(['`WPA` اتعمل كإسعاف سريع لـ `WEP` من غير تغيير الـ hardware.', '`WPA2` مبني على `802.11i`. ممكن `TKIP` كـ fallback للقديم.', '`WPS` (زرار أو PIN) فيه ثغرة من 2011 تكشف المفتاح: **اقفله**.', '`PMF` (`Protected Management Frames`) بيحمي رسايل الإدارة من التزوير.'])],
      ['wpa3', 'الجديد في WPA3', T([['الميزة', 'بتعمل إيه'], ['`SAE`', 'بدل الـ handshake القديمة، يقاوم الـ `offline dictionary attack`'], ['`Forward secrecy`', 'لو الباسورد اتعرف بعدين، الترافيك القديم مبيتفكش'], ['`OWE` (Enhanced Open)', 'تشفير للشبكات المفتوحة، من غير authentication'], ['`DPP` (Easy Connect)', 'بديل `WPS`: توصيل أجهزة IoT بـ `QR` أو `NFC`']]) +
        TIP('للامتحان: `WPA3` = `GCMP`. في الواقع `WPA3-Personal` لسه بيستخدم `AES-128 CCMP` أساسي، و`192-bit` وضع في `Enterprise`.')],
      ['choose', 'تختار إيه', P('أعلى إصدار تدعمه كل أجهزتك. ومع `PSK` خلي الباسورد طويل ومش كلمة في القاموس.')],
    ],
    cards: [['WPA2 التشفير؟', 'AES-CCMP'], ['WPA3 بدل 4-way handshake للتحقق؟', 'SAE'], ['PMF في WPA3؟', 'إجباري'], ['OWE؟', 'تشفير للشبكة المفتوحة']],
    quiz: [['يقاوم offline attack؟', ['SAE', 'PSK مع WPA2', 'WPS'], ''], ['Enterprise mode بيستخدم؟', ['802.1X', 'PSK', 'MAC filter'], ''], ['WPS المفروض؟', ['يتقفل', 'يتفتح', 'يتفتح للضيوف'], '']],
  },
  {
    id: 'w-12', title: 'الدرس 40: WPA2-PSK على الـ WLC', secs: [
      ['plan', 'المعطيات', T([['الجهاز', 'VLAN', 'IP'], ['`WLC1`', '10', '`192.168.10.100`'], ['`SW1`', '10', '`192.168.10.254`'], ['`WLC1`', '20', '`192.168.20.100`'], ['`SW1`', '20', '`192.168.20.254`']]) +
        P('نفس إعداد الدرس 35. الشبكة الجديدة اسمها `VLAN20`.')],
      ['if', '1) Dynamic interface', OL(['ادخل الـ GUI واضغط `Advanced`.', '`Controller > Interfaces > New`.', 'الاسم `VLAN20` والـ VLAN `20`، ثم `Apply`.', '`Port Number` = `1`.', 'IP `192.168.20.100`، mask `255.255.255.0`، gateway `192.168.20.254`.', '`DHCP server` = `192.168.20.254`، ثم `Apply`.']) +
        P('الـ `management interface` للدخول على الـ WLC، والـ `dynamic interface` بيوصل الـ WLAN بالـ VLAN.')],
      ['wlan', '2) الـ WLAN', OL(['`WLANs > Create New > Go`.', '`Profile Name` و `SSID` = `VLAN20`، ثم `Apply`.', '`General`: علّم `Status: Enabled`، واختار `Interface: VLAN20`.', '`Security > Layer 2`: سيب `WPA2` و `AES`.', 'في `Authentication Key Management`: شيل `802.1X` وعلّم `PSK`، واكتب المفتاح `ASCII` (8 حروف على الأقل).', '`Apply`.'])],
      ['ver', '3) التأكد', P('وصّل لابتوب بالشبكة بالمفتاح، وبعدين:') +
        CODE('C:\\> ipconfig\nWireless LAN adapter Wi-Fi:\n   IPv4 Address . . . : 192.168.20.1\n   Default Gateway  . : 192.168.20.254\n\nSW1# show ip dhcp binding | include 192.168.20.\n192.168.20.1   017c.dd90.9eec.54   Automatic') +
        P('وعلى الـ WLC: `Monitor > Clients`، اضغط على الجهاز تشوف الـ IP والـ VLAN والـ AP.') +
        TIP('✅ **الواجب صح** لو الجهاز خد IP من `192.168.20.0/24`. لو خد من `.10` يبقى الـ WLAN مربوط بـ interface الإدارة.')],
    ],
    cards: [['يربط WLAN بـ VLAN؟', 'dynamic interface'], ['مكان اختيار PSK؟', 'Security > Layer 2 > Authentication Key Management'], ['الافتراضي للـ WLAN الجديد؟', 'WPA2 AES مع 802.1X'], ['تتأكد من الـ client على WLC؟', 'Monitor > Clients']],
    quiz: [['نسيت تعلّم Status Enabled؟', ['الـ SSID مش هيظهر', 'هيظهر من غير باسورد', 'مفيش فرق'], ''], ['الـ client لازم ياخد IP من؟', ['192.168.20.0/24', '192.168.10.0/24', '192.0.2.0/24'], '']],
  },
];
