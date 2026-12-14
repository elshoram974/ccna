// Unit 3: Network Access, part 2 (VLANs and Trunks). Eleven lessons.
module.exports = ({ P, TIP, L, OL, T, FIG, flow, CODE }) => [
  {
    id: 'v-01', title: 'الدرس 9: مقدمة الـ VLANs', secs: [
      ['problem', 'المشكلة', P('شركة كل قسم فيها على سويتش. المشاكل:') +
        L(['أي `broadcast` أو `unknown unicast` بيلف **الشبكة كلها**.', 'لو سويتش في النص وقع، اللي وراه يتعزلوا.', 'الكل بيعدي على نفس الطريق: أداء أقل.', 'الأمان ضعيف، والـ `MAC` سهل يتزور.'])],
      ['vlan', 'الحل', P('`VLAN` = سويتش افتراضي جوه السويتش. **كل VLAN = broadcast domain لوحده**.') +
        T([['Physical topology', 'Logical topology'], ['الكابلات متوصلة إزاي', 'إحنا قسمناها إزاي']]) +
        L(['الـ broadcast يفضل جوه الـ VLAN.', 'أجهزة VLANs مختلفة **مبتتكلمش إلا بـ router**.', 'أعضاء الـ VLAN ممكن يبقوا في أدوار مختلفة.']) +
        FIG(flow(['VLAN 10 Research', 'Router (needed between VLANs)', 'VLAN 20 Sales']), 'بين VLAN و VLAN لازم routing')],
    ],
    cards: [['VLAN؟', 'broadcast domain منطقي على السويتش'], ['VLAN 10 تكلم VLAN 20 بإيه؟', 'Router']],
    quiz: [['3 VLANs = كام broadcast domain؟', ['3', '1', 'بعدد الأجهزة'], '']],
  },
  {
    id: 'v-02', title: 'الدرس 10: إعداد VLAN على السويتش', secs: [
      ['def', 'الوضع الافتراضي', CODE('SW1# show vlan\n1    default              active     Fa0/1, Fa0/2, ... Gi0/2\n1002 fddi-default         act/unsup\n1003 token-ring-default   act/unsup\n1004 fddinet-default      act/unsup\n1005 trnet-default        act/unsup') +
        P('كل الـ ports في `VLAN 1`. معلومات الـ VLANs متخزنة في `vlan.dat` على الـ flash، مش في startup-config.')],
      ['make', 'إنشاء وتعيين', CODE('SW1(config)# vlan 50\nSW1(config-vlan)# name Computers\nSW1(config-vlan)# exit\nSW1(config)# interface fa0/1\nSW1(config-if)# switchport mode access\nSW1(config-if)# switchport access vlan 50') +
        P('`name` اختياري. كرر لـ `fa0/2`، وبعدين `ping` بين الجهازين.')],
      ['ver', 'التأكد', CODE('SW1# show vlan\n50   Computers  active  Fa0/1, Fa0/2\n\nSW1# show interfaces fa0/1 switchport\nAdministrative Mode: static access\nOperational Mode: static access\nNegotiation of Trunking: Off\nAccess Mode VLAN: 50 (Computers)') +
        TIP('`Administrative` = اللي إنت ضبطته. `Operational` = اللي شغال فعلًا.')],
    ],
    cards: [['VLANs متخزنة فين؟', 'vlan.dat'], ['أمر وضع port في VLAN 50؟', 'switchport access vlan 50'], ['يعرض الـ ports لكل VLAN؟', 'show vlan']],
    quiz: [['VLAN الافتراضية؟', ['1', '0', '1002'], ''], ['يمسح كل الـ VLANs؟', ['delete flash:vlan.dat', 'write erase', 'no vlan 1'], '']],
  },
  {
    id: 'v-03a', title: 'الدرس 11 — حصة 1: VTP', secs: [
      ['what', 'ليه VTP', P('20 سويتش و 50 VLAN؟ `VTP` (`VLAN Trunking Protocol`) تعمل الـ VLAN على سويتش واحد والباقي يتزامن.') +
        OL(['تعدّل VLAN على `server`.', 'رقم `revision` يزيد.', 'إعلان يتبعت على الـ trunks.', 'اللي عنده رقم أقل يتزامن.'])],
      ['modes', 'الأوضاع', T([['', 'Server', 'Client', 'Transparent'], ['يعمل ويمسح VLANs', 'أيوه', 'لأ', 'محليًا بس'], ['يتزامن', 'أيوه', 'أيوه', 'لأ'], ['يمرر الإعلانات', 'أيوه', 'أيوه', 'أيوه']]) +
        P('الافتراضي `server`. الـ `transparent` بيخزن الـ VLANs في `running-config`، والباقي في `vlan.dat`.')],
      ['risk', '⚠️ الخطر', P('أي سويتش برقم revision **أعلى** يكسب، حتى لو `client`.') +
        OL(['تاخد سويتش المعمل وتلعب فيه، الرقم يعلى.', 'تمسح الـ VLANs منه.', 'توصّله بشبكة الشغل.', 'كل الـ VLANs في الشركة **تتمسح**، والـ ports تفضل معلقة (مش بترجع VLAN 1).'])],
      ['prune', 'VTP Pruning', P('broadcast بتاع VLAN 10 بيعدي كل الـ trunks حتى لو السويتش اللي هناك معندوش أجهزة VLAN 10. الـ `pruning` يمنع ده.')],
    ],
    cards: [['VTP بيعمل إيه؟', 'يزامن الـ VLANs'], ['مين يكسب؟', 'أعلى revision'], ['Transparent؟', 'يمرر ومايتزامنش'], ['Pruning؟', 'يمنع broadcast على trunk مش محتاجه']],
    quiz: [['Client يقدر يعمل VLAN؟', ['لأ', 'أيوه', 'محليًا بس'], ''], ['الوضع الافتراضي؟', ['server', 'client', 'transparent'], '']],
  },
  {
    id: 'v-03b', title: 'الدرس 11 — حصة 2: تجربة VTP', secs: [
      ['cfg', 'الإعداد', CODE('SW1# show vtp status\nConfiguration Revision : 0\nVTP Operating Mode     : Server\nVTP Domain Name        :\n\nSW1(config)# vlan 10\nSW1(config-vlan)# name Printers\nSW1(config)# vtp domain NETWORKLESSONS') +
        P('من غير **domain name** مفيش تزامن. سويتش الـ domain بتاعه فاضي بياخد أول اسم يسمعه. للمتابعة: `debug sw-vlan vtp events`، وبعدها `no debug all`.')],
      ['modes', 'تغيير الأوضاع', CODE('SW2(config)# vtp mode client\nSW2(config)# vlan 50\n%VTP VLAN configuration not allowed when device is in CLIENT mode.\n\nSW2(config)# vtp mode transparent') +
        T([['SW2 وضعه', 'VLAN اتعملت على SW1', 'النتيجة'], ['client', '40', 'SW2 يتعلمها ويمررها لـ SW3'], ['transparent', '50', 'SW2 **متظهرش** عنده، بس تظهر على SW3'], ['transparent', '60 على SW2', 'تفضل محلية، SW1 و SW3 ميشوفوهاش']]) +
        TIP('كل تعديل VLAN = revision + 1.')],
    ],
    cards: [['شرط التزامن؟', 'نفس domain name و trunk'], ['يعرض رقم الـ revision؟', 'show vtp status']],
    quiz: [['Transparent في النص، VLAN جديدة على الـ server؟', ['توصل للي بعده', 'تقف عنده', 'تتضاف عنده'], '']],
  },
  {
    id: 'v-04', title: 'الدرس 12: تغليف 802.1Q', secs: [
      ['why', 'المشكلة', P('الفريم العادي **مفيهوش** حقل يقول هو من أنهي VLAN. عشان نعدي كذا VLAN على كابل واحد محتاجين `Trunk` وبروتوكول يعلّم الفريمات.') +
        T([['`802.1Q`', '`ISL`'], ['معيار مفتوح، الأشهر', 'خاص بـ Cisco، قديم ومش كل السويتشات تدعمه']])],
      ['tag', 'الـ Tag', T([['Dest', 'Source', '**802.1Q tag** (4 byte)', 'Type', 'Data', 'FCS']]) +
        L(['`VLAN ID` (12 bit): الفريم تبع أنهي VLAN.', '`Priority` (3 bit): أولوية، مفيدة للصوت `VoIP`.'])],
    ],
    cards: [['Trunk؟', 'لينك يشيل كذا VLAN'], ['802.1Q بيضيف؟', 'tag فيه VLAN ID و Priority'], ['ISL؟', 'بتاع Cisco القديم']],
    quiz: [['المعيار المفتوح؟', ['802.1Q', 'ISL', 'VTP'], '']],
  },
  {
    id: 'v-05', title: 'الدرس 13: إعداد Trunk', secs: [
      ['cfg', 'الخطوات', CODE('SW1(config)# interface fa0/14\nSW1(config-if)# switchport mode trunk\nCommand rejected: An interface whose trunk encapsulation is "Auto" can not be configured to "trunk" mode.\n\nSW1(config-if)# switchport trunk encapsulation dot1q\nSW1(config-if)# switchport mode trunk') + P('على الطرفين. بعض الموديلات مش محتاجة سطر الـ encapsulation.')],
      ['ver', 'التأكد', CODE('SW2# show interfaces fa0/14 trunk\nMode: on   Encapsulation: 802.1q   Status: trunking   Native vlan: 1\nVlans allowed on trunk: 1-4094\nVlans allowed and active: 1,50\nForwarding and not pruned: 50') + TIP('`show vlan` **مبيعرضش** ports الـ trunk، بس الـ access.')],
      ['modes', 'النتيجة حسب الطرفين', T([['', 'trunk', 'access', 'dynamic auto', 'dynamic desirable'], ['**trunk**', 'Trunk', '⚠️ غلط', 'Trunk', 'Trunk'], ['**access**', '⚠️ غلط', 'Access', 'Access', 'Access'], ['**dynamic auto**', 'Trunk', 'Access', '**Access**', 'Trunk'], ['**dynamic desirable**', 'Trunk', 'Access', 'Trunk', 'Trunk']]) +
        L(['`auto`: مستني التاني يطلب.', '`desirable`: هو اللي بيطلب.', 'طرف access وطرف trunk: اتصال محدود، ورسايل spanning-tree وممكن يقفل.'])],
    ],
    cards: [['auto مع auto؟', 'access'], ['desirable مع auto؟', 'trunk'], ['يعرض الـ trunks؟', 'show interfaces trunk']],
    quiz: [['dynamic auto من الناحيتين؟', ['Access', 'Trunk', 'err-disabled'], ''], ['قبل mode trunk على بعض السويتشات؟', ['switchport trunk encapsulation dot1q', 'no shutdown', 'vtp domain'], '']],
  },
  {
    id: 'v-06', title: 'الدرس 14: DTP', secs: [
      ['what', 'DTP', P('`Dynamic Trunking Protocol` (Cisco) بيتفاوض: الـ port يبقى access ولا trunk. شغال افتراضيًا (`dynamic auto` أو `desirable` حسب الموديل).') + CODE('SW1# show interfaces fa0/24 switchport\nAdministrative Mode: dynamic auto\nNegotiation of Trunking: On')],
      ['off', 'تقفله إزاي', T([['الإعداد', 'DTP'], ['`switchport mode access`', 'اتقفل'], ['`switchport mode trunk`', '**لسه شغال**'], ['`switchport nonegotiate` على trunk', 'اتقفل']]) +
        CODE('SW1(config-if)# switchport trunk encapsulation dot1q\nSW1(config-if)# switchport mode trunk\nSW1(config-if)# switchport nonegotiate\nSW1# show interfaces fa0/24 switchport | include Negotiation\nNegotiation of Trunking: Off') +
        TIP('أمان: اقفل DTP، وإلا جهاز غريب ممكن يعمل trunk ويشوف كل الـ VLANs.')],
    ],
    cards: [['يقفل DTP على trunk؟', 'switchport nonegotiate'], ['mode trunk يقفل DTP؟', 'لأ']],
    quiz: [['يقفل DTP على port فيه PC؟', ['switchport mode access', 'switchport mode trunk', 'vtp mode off'], '']],
  },
  {
    id: 'v-07', title: 'الدرس 15: Native VLAN', secs: [
      ['what', 'يعني إيه', P('الـ `Native VLAN` على trunk `802.1Q` بتتبعت **من غير tag**. ولو فريم وصل من غير tag، السويتش يحسبه منها. الافتراضي `VLAN 1`، ولازم **تتطابق على الطرفين**.') + P('بروتوكولات إدارة زي `CDP` بتعدي عليها.')],
      ['cfg', 'تغييرها', P('للأمان غيّرها من 1:') + CODE('SW1(config)# interface fa0/24\nSW1(config-if)# switchport trunk native vlan 10\nSW1# show interfaces fa0/24 trunk\n... Native vlan 10') + P('ولو عايزها هي كمان تتعلّم بـ tag:') + CODE('SW1(config)# vlan dot1q tag native')],
    ],
    cards: [['Native VLAN؟', 'من غير tag'], ['الافتراضية؟', '1'], ['يغيرها؟', 'switchport trunk native vlan 10']],
    quiz: [['فريم من غير tag وصل على trunk؟', ['يتحسب على native VLAN', 'يترمي دايمًا', 'يتحسب VLAN 1002'], '']],
  },
  {
    id: 'v-08', title: 'الدرس 16: Voice VLAN', secs: [
      ['phone', 'التليفون والكمبيوتر', P('كابلين = port وكابل زيادة. الحل: `IP phone` جواه **سويتش 3 ports** (للسويتش، للكمبيوتر، وداخلي للتليفون).') +
        FIG(flow(['PC', 'IP Phone (3-port switch)', 'Switch Gi0/1']), 'كابل واحد للسويتش') +
        L(['ترافيك الكمبيوتر: **من غير tag** (data VLAN).', 'ترافيك التليفون: **tagged** (voice VLAN، اسمها كمان `AUX VLAN`).', 'المسموح بس الاتنين دول.'])],
      ['cfg', 'الإعداد', CODE('SW1(config)# vlan 100\nSW1(config-vlan)# name COMPUTER\nSW1(config)# vlan 101\nSW1(config-vlan)# name VOIP\nSW1(config)# interface gi0/1\nSW1(config-if)# switchport mode access\nSW1(config-if)# switchport access vlan 100\nSW1(config-if)# switchport voice vlan 101') +
        P('التليفون يعرف رقم الـ VLAN من `CDP` (أو `LLDP`).')],
      ['ver', 'التأكد', CODE('SW1# show interfaces gi0/1 switchport\nAccess Mode VLAN: 100 (COMPUTER)\nVoice VLAN: 101 (VOIP)\nSW1# show interfaces gi0/1 trunk\nStatus: not-trunking   Vlans allowed: 100-101') + TIP('مكتوب `not-trunking` بس عمليًا هو trunk صغير.')],
    ],
    cards: [['أمر الـ voice VLAN؟', 'switchport voice vlan 101'], ['التليفون يعرف الـ VLAN من؟', 'CDP أو LLDP'], ['ترافيك الـ PC؟', 'untagged']],
    quiz: [['port فيه تليفون و PC يتضبط؟', ['access + voice vlan', 'trunk + nonegotiate', 'dynamic desirable'], '']],
  },
  {
    id: 'v-09', title: 'الدرس 17: حل مشاكل VLANs و Trunks', secs: [
      ['order', 'رتّب فحصك', OL(['الـ interfaces: `show ip int brief`.', 'الـ VLAN: `show vlan`.', 'الوضع: `show interfaces fa0/3 switchport`.', 'الأمان: `show port-security`.', 'فلتر: `show vlan filter`.', 'الـ trunks: encapsulation و allowed VLANs.'])],
      ['p1', '1: VLAN غلط', P('H1 في VLAN 1 و H2 في VLAN 2.') + CODE('SW1(config)# interface fa0/3\nSW1(config-if)# switchport access vlan 1')],
      ['p2', '2: وضع غلط', P('`fa0/3` مش ظاهر في `show vlan` وهو `up/up`: غالبًا **trunk**.') + CODE('SW1(config-if)# switchport mode access\nSW1(config-if)# switchport access vlan 10')],
      ['p3', '3: VACL', P('كل حاجة سليمة و ping فاشل؟ ممكن `VLAN access-map` بيرمي جوه الـ VLAN.') + CODE('SW1# show vlan filter\nVLAN Map BLOCKSTUFF is filtering VLANs: 10\nSW1# show vlan access-map\n  10: match ip address 1, action drop\n  20: action forward\nSW1# show access-lists\n  10 permit 192.168.1.0 0.0.0.255\n\nSW1(config)# vlan access-map BLOCKSTUFF 10\nSW1(config-access-map)# action forward') +
        TIP('`permit` هنا معناها «طابق»، والـ map هو اللي قرر يرمي.')],
      ['p4', '4: Encapsulation', P('SW1 على `isl` و SW2 على `dot1q`.') + CODE('SW1(config)# interface fa0/15\nSW1(config-if)# switchport trunk encapsulation dot1q')],
      ['p5', '5: Allowed VLANs', CODE('SW1# show interfaces fa0/15 trunk\nVlans allowed on trunk: 20\n\nSW1(config-if)# switchport trunk allowed vlan all') + TIP('الـ trunk شغال **مش معناه** إن VLAN بتاعتك مسموحة. ولإضافة VLAN استخدم `allowed vlan add 10`، مش `allowed vlan 10` اللي بتمسح الباقي.')],
    ],
    cards: [['port up ومش في show vlan؟', 'trunk'], ['VACL يتعرض بـ؟', 'show vlan filter'], ['يضيف VLAN للـ trunk؟', 'switchport trunk allowed vlan add']],
    quiz: [['trunk شغال و VLAN 10 مش معدية؟', ['allowed vlan', 'speed', 'DNS'], '']],
  },
  {
    id: 'v-10a', title: 'الدرس 18 — حصة 1: EtherChannel', secs: [
      ['why', 'الفكرة', P('لينك 1G بين سويتشين وإنت محتاج 1.4G. لو حطيت لينكين عاديين، `spanning-tree` هيقفل واحد. `EtherChannel` يدمجهم في **لينك منطقي واحد** (`Port-channel`).') +
        L(['load balancing واحتياط.', 'الـ flow الواحد مبيعديش سرعة لينك واحد (حارات زيادة، مش سرعة أعلى).', 'لحد 16 port في المجموعة (`LACP`)، 8 شغالين.']) +
        P('**لازم يتطابقوا:** speed، duplex، وضع (access/trunk)، native و allowed VLANs.')],
      ['modes', '3 طرق', T([['البروتوكول', 'الأوضاع', 'يتكوّن لو'], ['`PAgP` (Cisco)', 'desirable / auto', 'واحد على الأقل desirable'], ['`LACP` (IEEE)', 'active / passive', 'واحد على الأقل active'], ['Manual', 'on', 'on مع on']])],
      ['cfg', 'الإعداد', CODE('! PAgP\nSW1(config)# interface range gi0/1 - 2\nSW1(config-if-range)# channel-group 1 mode desirable\nSW2(config-if-range)# channel-group 1 mode auto\n\n! LACP\nSW1(config-if-range)# channel-group 1 mode active\nSW2(config-if-range)# channel-group 1 mode passive\n\n! Manual\nSW1(config-if-range)# channel-group 1 mode on') +
        P('أي إعداد بعد كده على الـ `Port-channel`، وهو ينزل على الأعضاء:') + CODE('SW1(config)# interface port-channel 1\nSW1(config-if)# switchport trunk encapsulation dot1q\nSW1(config-if)# switchport mode trunk')],
    ],
    cards: [['passive مع passive؟', 'مفيش channel'], ['auto مع auto؟', 'مفيش channel'], ['المعيار المفتوح؟', 'LACP'], ['تعدّل فين؟', 'Port-channel']],
    quiz: [['سويتش Cisco مع سويتش شركة تانية؟', ['LACP', 'PAgP', 'DTP'], ''], ['STP بيشوف الـ channel؟', ['لينك واحد', 'لينكين', 'مش بيشوفه'], '']],
  },
  {
    id: 'v-10b', title: 'الدرس 18 — حصة 2: التأكد و Load Balancing', secs: [
      ['ver', 'التأكد', CODE('SW1# show etherchannel summary\nFlags: P - bundled, S - Layer2, R - Layer3, U - in use\nGroup  Port-channel  Protocol    Ports\n1      Po1(SU)       LACP        Gi0/1(P) Gi0/2(P)\n\nSW1# show etherchannel 1 port-channel\nSW1# show interfaces gi0/1 etherchannel\nSW1# show interfaces port-channel 1') + P('`Po1(SU)` = Layer 2 وشغال. `(P)` = العضو داخل. لو manual، عمود البروتوكول `-`.')],
      ['lb', 'Load Balancing', CODE('SW1# show etherchannel load-balance\n  src-mac\n\nSW2(config)# port-channel load-balance ?\n  src-mac dst-mac src-dst-mac src-ip dst-ip src-dst-ip') +
        P('بـ `src-mac`، كل ترافيك نفس المصدر على لينك واحد. SW2 وراه **راوتر واحد** (MAC واحد): لينك هيفضل فاضي. الحل:') + CODE('SW2(config)# port-channel load-balance dst-mac')],
    ],
    cards: [['(P) و (SU)؟', 'bundled / Layer2 شغال'], ['راوتر واحد ورا السويتش؟', 'dst-mac']],
    quiz: [['الافتراضي في المثال؟', ['src-mac', 'dst-ip', 'round robin'], '']],
  },
  {
    id: 'v-11', title: 'الدرس 19: Layer 3 EtherChannel', secs: [
      ['what', 'الفرق', P('الـ `Port-channel` يبقى زي interface راوتر: بيعمل **routing** مش switching، وياخد IP.')],
      ['cfg', 'الإعداد', CODE('SW1(config)# interface range fa0/1 - 2\nSW1(config-if-range)# no switchport\nSW1(config-if-range)# channel-group 12 mode on\nSW1(config)# interface port-channel 12\nSW1(config-if)# ip address 192.168.12.1 255.255.255.0\n! SW2: same, with 192.168.12.2') +
        TIP('لو نسيت `no switchport` **قبل** `channel-group`، هيطلع Layer 2.')],
      ['ver', 'التأكد', CODE('SW1# show etherchannel 12 summary\n12  Po12(RU)  -  Fa0/1(P) Fa0/2(P)\nSW1# ping 192.168.12.2\n!!!!!\nSW1# show ip route connected\nC 192.168.12.0/24 is directly connected, Port-channel12') + P('`(RU)` = Layer 3 وشغال. الجدول محتاج `ip routing` متفعل.')],
    ],
    cards: [['L3 channel محتاج؟', 'no switchport'], ['(RU)؟', 'Routed و in use']],
    quiz: [['الـ IP يتحط على؟', ['Port-channel', 'كل port', 'VLAN 1'], '']],
  },
];
