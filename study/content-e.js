// Unit 3: Network Access, part 3 (Spanning-Tree). Nine lessons.
module.exports = ({ P, TIP, L, OL, T, FIG, flow, CODE }) => {
  // switches and links: nodes {name: [x, y]}, links [from, to, label, blocked]
  const net = (h, nodes, links) => `<svg viewBox="0 0 360 ${h}" width="360" role="img">` +
    links.map(([a, b, label, off]) => {
      const [x1, y1] = nodes[a], [x2, y2] = nodes[b], mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${off ? '#d64545' : '#2954d8'}" stroke-width="3"${off ? ' stroke-dasharray="7 6"' : ''}/>` +
        (label ? `<rect x="${mx - 33}" y="${my - 11}" width="66" height="22" rx="6" fill="#fff"/><text x="${mx}" y="${my + 5}" text-anchor="middle" direction="ltr">${label}</text>` : '');
    }).join('') +
    Object.entries(nodes).map(([n, [x, y]]) => `<rect x="${x - 36}" y="${y - 18}" width="72" height="36" rx="8" fill="#dbe6ff"/><text x="${x}" y="${y + 5}" text-anchor="middle" direction="ltr">${n}</text>`).join('') + '</svg>';

  const tri = { SW1: [180, 30], SW2: [60, 190], SW3: [300, 190] };

  return [
    {
      id: 's-01a', title: 'الدرس 20 — حصة 1: الـ Loop وحله بـ Spanning-Tree', secs: [
        ['why', 'المشكلة', P('سويتشين بكابل واحد: لو الكابل اتقطع، الشبكة تقف (`single point of failure`). فبنحط كابل تاني عشان الاحتياط (`redundancy`). بس الاحتياط ده بيعمل **loop**.') +
          OL(['`H1` بيدور على `MAC` بتاع `H2` فيبعت `ARP request`، وده **broadcast**.', '`SW1` يبعته من كل الـ ports ما عدا اللي جه منه، يعني على الكابلين.', '`SW2` يستلم نسختين، ويرجع كل نسخة على الكابل التاني.', 'الفريمات تفضل تلف وتتكاثر.']) +
          P('فريم الـ `Ethernet` **مفيهوش TTL**، فمحدش بيوقفه. النتيجة: السويتشات تتغرق، ومش هتقف إلا لو فصلت كابل. ده بيحصل مع الـ `broadcast` ومع الـ `unknown unicast` كمان.') +
          TIP('الخلاصة: عايزين كابلات احتياطي **من غير** loop. ده شغل `STP` (`Spanning-Tree Protocol`).')],
        ['bpdu', 'BPDU و Bridge ID', P('السويتشات بتبعت لبعض رسايل اسمها `BPDU` (`Bridge Protocol Data Unit`). أهم حاجة جواها الـ `Bridge ID`:') +
          T([['جزء', 'القيمة'], ['`Priority`', '`32768` افتراضيًا، ونقدر نغيرها'], ['`MAC address`', 'عنوان السويتش نفسه']]) +
          P('**الأقل هو الأحسن.** بنقارن الـ `Priority` الأول، ولو متساوية نقارن الـ `MAC`.')],
        ['steps', 'الخطوات التلاتة', P('عندنا 3 سويتشات في مثلث: `SW1` عنوانه `AAA`، و `SW2` عنوانه `BBB`، و `SW3` عنوانه `CCC`. الـ priority واحدة.') +
          OL(['**انتخاب الـ Root Bridge:** أقل `Bridge ID`. هنا `SW1`. كل الـ ports بتاعته `designated` (شغالة).', '**كل سويتش تاني يختار Root Port:** أقرب طريق للـ root. واحد بس في كل سويتش.', '**كل لينك لازم له Designated Port واحد.** اللينك بين `SW2` و `SW3`: `SW2` أحسن (`BBB` أقل)، فالـ port بتاع `SW3` يبقى `alternate` ويتقفل.']) +
          FIG(net(230, tri, [['SW1', 'SW2', 'D … R'], ['SW1', 'SW3', 'D … R'], ['SW2', 'SW3', 'D … A', true]]), 'SW1 هو الـ root. الخط المتقطع مقفول من ناحية SW3') +
          T([['الاسم', 'معناه', 'شغال؟'], ['`Root port` (R)', 'طريقي للـ root', 'أيوه'], ['`Designated` (D)', 'المسؤول عن اللينك ده', 'أيوه'], ['`Alternate` (A) أو `Non-designated`', 'الاحتياطي', 'لأ، `blocking`']])],
        ['old', 'ليه نغير الـ Priority', P('لو الـ priority افتراضية، الـ `MAC` هو اللي بيحكم. السويتش **القديم** غالبًا عنوانه أقل، فيبقى هو الـ root وكل الترافيك يعدي عليه. عشان كده إحنا اللي بنختار الـ root بالـ priority (الدرس 23).')],
      ],
      cards: [['ليه الـ loop خطير في Ethernet؟', 'مفيش TTL، الفريم يلف للأبد'], ['BPDU؟', 'رسايل السويتشات في spanning-tree'], ['Bridge ID مكون من؟', 'Priority + MAC'], ['مين يبقى root؟', 'أقل Bridge ID'], ['Priority الافتراضية؟', '32768'], ['Alternate port؟', 'احتياطي ومقفول']],
      quiz: [['الـ priority متساوية، مين يبقى root؟', ['أقل MAC', 'أعلى MAC', 'أسرع سويتش'], 'الأقل هو الأحسن.'], ['الـ ports على الـ root bridge؟', ['designated', 'root', 'alternate'], 'الـ root معندوش root port.'], ['كام root port في السويتش العادي؟', ['واحد', 'اتنين', 'بعدد اللينكات'], 'أحسن طريق واحد بس.']],
    },
    {
      id: 's-01b', title: 'الدرس 20 — حصة 2: show spanning-tree', secs: [
        ['cmd', 'أهم أمر', P('`spanning-tree` شغال لوحده على سويتشات Cisco. شوفه بالأمر ده (على `SW1`):') +
          CODE('SW1# show spanning-tree\nVLAN0001\n  Spanning tree enabled protocol ieee\n  Root ID    Priority    32769\n             Address     000f.34ca.1000\n             Cost        19\n             Port        19 (FastEthernet0/17)\n             Hello Time 2 sec  Max Age 20 sec  Forward Delay 15 sec\n  Bridge ID  Priority    32769  (priority 32768 sys-id-ext 1)\n             Address     0011.bb0b.3600\n\nInterface  Role Sts Cost  Prio.Nbr Type\nFa0/14     Desg FWD 19    128.16   P2p\nFa0/17     Root FWD 19    128.19   P2p')],
        ['read', 'اقراه إزاي', T([['الجزء', 'بيقولك'], ['`Root ID`', 'مين الـ root، وتكلفة الوصول له، ومن أنهي port'], ['`Bridge ID`', 'السويتش اللي إنت قاعد عليه'], ['`sys-id-ext 1`', 'رقم الـ VLAN، بيتجمع على الـ priority: 32768 + 1 = `32769`'], ['`Desg` / `Root` / `Altn`', 'دور الـ port'], ['`FWD` / `BLK`', 'حالته'], ['`Prio.Nbr`', 'port priority ورقم الـ port']]) +
          TIP('لو مكتوب `This bridge is the root` يبقى إنت على الـ root.')],
        ['timers', 'المؤقتات', T([['المؤقت', 'القيمة', 'معناه'], ['`Hello`', '2 ثانية', 'BPDU كل قد إيه'], ['`Max Age`', '20 ثانية', 'لو الـ BPDU وقفت المدة دي، نعيد الحساب'], ['`Forward Delay`', '15 ثانية', 'مدة كل من listening و learning']])],
        ['ex', 'مثال محلول', P('تلات سويتشات بنفس الـ priority:') +
          T([['السويتش', 'MAC'], ['`SW1`', '`0011.bb0b.3600`'], ['`SW2`', '`0019.569d.5700`'], ['`SW3`', '`000f.34ca.1000`']]) +
          OL(['أقل MAC هو `000f...`، يبقى **SW3 هو الـ root**.', '`SW1` و `SW2` الـ root port بتاعهم هو اللينك المباشر لـ `SW3`.', 'اللينك بين `SW1` و `SW2`: الـ MAC بتاع `SW1` أقل، فهو `designated`، و `SW2` يقفل (`Altn BLK`).'])],
      ],
      cards: [['أمر يعرض spanning-tree؟', 'show spanning-tree'], ['32769 جت منين؟', '32768 + رقم الـ VLAN 1'], ['Hello / Max Age / Forward Delay؟', '2 / 20 / 15 ثانية'], ['Altn BLK؟', 'alternate port مقفول']],
      quiz: [['priority الظاهرة في VLAN 10 من غير تعديل؟', ['32778', '32768', '10'], '32768 + 10.'], ['This bridge is the root بتظهر فين؟', ['على الـ root نفسه', 'على كل السويتشات', 'على المقفول بس'], '']],
    },
    {
      id: 's-02', title: 'الدرس 21: PVST (شجرة لكل VLAN)', secs: [
        ['what', 'CST و PVST', P('الـ loop ممكن يكون موجود في VLAN ومش موجود في تانية. لو `VLAN 10` على لينك واحد بين `SW1` و `SW2`، و `VLAN 20` على المثلث كله، يبقى الـ loop في `VLAN 20` بس.') +
          T([['', '`CST` (802.1D)', '`PVST` (Cisco)'], ['عدد الأشجار', 'واحدة لكل الـ VLANs', 'واحدة **لكل VLAN**'], ['root bridge', 'واحد', 'ممكن واحد مختلف لكل VLAN']]) +
          P('`PVST` هو الافتراضي على سويتشات Cisco. ومن `IOS 15.2(4)E` الافتراضي بقى `Rapid PVST+`.')],
        ['load', 'ليه root مختلف لكل VLAN', P('لو سويتش واحد root للكل، في لينك هيتقفل في **كل** الـ VLANs ويقعد من غير شغل. لو قسمنا الـ roots، كل لينك يشتغل لـ VLAN. ده اسمه `load balancing`.') +
          FIG(net(230, tri, [['SW1', 'SW2', ''], ['SW1', 'SW3', ''], ['SW2', 'SW3', '', true]]), 'VLAN 10 والـ root هو SW1: لينك SW2–SW3 مقفول') +
          FIG(net(230, tri, [['SW1', 'SW2', ''], ['SW1', 'SW3', '', true], ['SW2', 'SW3', '']]), 'VLAN 20 والـ root هو SW2: لينك SW1–SW3 مقفول')],
      ],
      cards: [['CST؟', 'شجرة واحدة لكل الـ VLANs'], ['PVST؟', 'شجرة لكل VLAN'], ['فايدة root مختلف لكل VLAN؟', 'load balancing']],
      quiz: [['معيار CST؟', ['802.1D', '802.1Q', '802.3'], '802.1Q ده بتاع الـ trunk.'], ['اللينك المقفول في VLAN 10؟', ['ممكن يكون شغال في VLAN 20', 'مقفول في كل الـ VLANs دايمًا', 'بيتمسح'], 'كل VLAN ليها شجرتها.']],
    },
    {
      id: 's-03', title: 'الدرس 22: حالات الـ Port', secs: [
        ['states', 'الحالات', P('ليه لمبة السويتش بتبقى برتقالي شوية بعد ما توصل الكابل؟ `spanning-tree` بيتأكد إن مفيش loop قبل ما يعدي بيانات.') +
          FIG(flow(['Blocking (up to 20s)', 'Listening (15s)', 'Learning (15s)', 'Forwarding']), 'طريق الـ port لحد ما يشتغل') +
          T([['الحالة', 'يعدي بيانات؟', 'يتعلم MAC؟', 'المدة'], ['`Blocking`', 'لأ', 'لأ', '20 ثانية (`Max Age`)'], ['`Listening`', 'لأ', 'لأ', '15 ثانية'], ['`Learning`', 'لأ', '**أيوه**', '15 ثانية'], ['`Forwarding`', '**أيوه**', 'أيوه', 'مستمرة']]) +
          L(['**root** أو **designated** بس هو اللي يطلع لـ `listening`.', 'الـ `non-designated` يفضل `blocking`.', 'في كل الحالات السويتش لسه بيستقبل `BPDU`.'])],
        ['time', 'الحساب', T([['الموقف', 'الوقت'], ['port لسه متوصل', '15 + 15 = **30 ثانية**'], ['port كان مقفول والـ topology اتغيرت', '20 + 15 + 15 = **50 ثانية**']]) +
          TIP('30 ثانية كتير: الجهاز ممكن يبوت ويطلب `DHCP` قبل ما الـ port يشتغل. الحل `PortFast` (الدرس 25).')],
        ['see', 'شوفها بنفسك', CODE('SW1# debug spanning-tree events\n00:14:57: STP: VLAN0001 Fa0/1 -> listening\n00:15:12: STP: VLAN0001 Fa0/1 -> learning\n00:15:27: STP: VLAN0001 Fa0/1 -> forwarding\nSW1# undebug all') +
          P('وبـ `show spanning-tree vlan 1` هتشوف `LIS` وبعدين `LRN` وبعدين `FWD`.')],
      ],
      cards: [['ترتيب الحالات؟', 'blocking, listening, learning, forwarding'], ['مين يتعلم MAC من غير ما يعدي بيانات؟', 'learning'], ['من listening لـ forwarding؟', '30 ثانية'], ['من blocking لـ forwarding؟', '50 ثانية']],
      quiz: [['في learning السويتش؟', ['يتعلم MAC بس', 'يعدي بيانات', 'مبيستقبلش BPDU'], ''], ['مدة forward delay؟', ['15 ثانية', '2 ثانية', '20 ثانية'], '']],
    },
    {
      id: 's-04', title: 'الدرس 23: اختيار الـ Root Bridge', secs: [
        ['check', 'مين الـ root دلوقتي', CODE('SW1# show spanning-tree bridge detail\nVLAN0010\n  Bridge ID  Priority 32778  (priority 32768 sys-id-ext 10)\n             Address  5254.001a.935a') +
          P('لو محدش غيّر حاجة، أقل `MAC` يكسب في **كل** الـ VLANs. المثال: 3 سويتشات، `VLAN 10, 20, 30`، واللينكات `trunk`، و `SW2` (`5254.0015.bc74`) طلع root للكل. إحنا عايزين: `SW1` للـ 10، و `SW2` للـ 20، و `SW3` للـ 30.')],
        ['root', 'الطريقة 1: root primary', CODE('SW1(config)# spanning-tree vlan 10 root primary\nSW2(config)# spanning-tree vlan 10 root secondary') +
          T([['الأمر', 'الـ priority الناتجة'], ['`root primary`', '`24576` (ولو الـ root الحالي أقل من كده، بينزل تحته بـ 4096)'], ['`root secondary`', '`28672`']]) +
          P('مفيش حاجة اسمها "secondary root" في البروتوكول. هي مجرد priority أقل من العادي، فيبقى التاني في الترتيب.') +
          CODE('SW1# show running-config | include priority\nspanning-tree vlan 10 priority 24576') +
          TIP('`root primary` بيحسب **مرة واحدة** وقت ما تكتبه. لو دخل سويتش بـ priority أقل بعدين، هياخد الـ root.')],
        ['prio', 'الطريقة 2: priority بإيدك', CODE('SW2(config)# spanning-tree vlan 20 priority 0\nSW3(config)# spanning-tree vlan 30 priority 0') +
          L(['من `0` لـ `61440`.', 'لازم مضاعفات **4096**.', '`priority 0` في VLAN 20 هتظهر `20`، عشان بيتجمع عليها رقم الـ VLAN.', 'تقدر تكتب range: `spanning-tree vlan 10-30 priority 4096`.'])],
      ],
      cards: [['root primary بيحط؟', '24576 غالبًا'], ['root secondary؟', '28672'], ['priority مضاعفات؟', '4096'], ['أقل وأعلى priority؟', '0 و 61440']],
      quiz: [['قيمة priority صح؟', ['8192', '5000', '65535'], 'مضاعفات 4096.'], ['priority 0 على VLAN 30 تظهر؟', ['30', '0', '32798'], '0 + 30.'], ['تخلي SW1 root لـ VLAN 10؟', ['spanning-tree vlan 10 root primary', 'spanning-tree root vlan 10', 'vlan 10 root SW1'], '']],
    },
    {
      id: 's-05', title: 'الدرس 24: حساب الـ Cost', secs: [
        ['cost', 'التكلفة', P('الطريق للـ root بيتقاس بالـ `cost`: كل ما السرعة أقل، التكلفة أعلى.') +
          T([['السرعة', '`Cost`'], ['10 Mbit', '100'], ['100 Mbit', '19'], ['1 Gbit', '4'], ['10 Gbit', '2']]) +
          P('الـ `BPDU` فيها حقل `root path cost`. الـ root بيبعت `0`، وكل سويتش **بيجمع تكلفة الـ port اللي استقبل عليه**. السويتش ميعرفش شكل الشبكة، بيقرر من الـ BPDUs اللي واصلاه بس (عكس `OSPF` اللي عنده خريطة كاملة).')],
        ['ex', 'مثال كبير', FIG(net(330, { SW1: [180, 30], SW2: [60, 130], SW3: [300, 130], SW4: [60, 240], SW5: [300, 290] },
          [['SW1', 'SW2', '100M'], ['SW1', 'SW3', '10M', true], ['SW2', 'SW4', '100M'], ['SW4', 'SW3', '1G'], ['SW4', 'SW5', '100M'], ['SW3', 'SW5', '10M', true]]), 'SW1 هو الـ root. المتقطع مقفول') +
          T([['`SW`', 'الطرق', 'Cost'], ['`SW2`', 'مباشر `19`', '**19**'], ['`SW4`', 'عن SW2: `19+19=38`', '**38**'], ['`SW3`', 'مباشر `100`<br>عن SW4: `38+4=42`', '**42**'], ['`SW5`', 'عن SW4: `38+19=57`<br>عن SW3: `42+100=142`', '**57**']]) +
          TIP('المباشر مش دايمًا الأحسن: `SW3` لف من 3 لينكات عشان تكلفتهم 42 أقل من 100.')],
        ['tie', 'لو التكلفة متساوية', P('الترتيب ده **احفظه**:') +
          OL(['أقل `root Bridge ID` (مين الـ root أصلًا).', 'أقل `cost` للـ root.', 'أقل `Bridge ID` للسويتش اللي **بعت** الـ BPDU.', 'أقل `port ID` للسويتش اللي **بعت** (`port priority` وبعدين رقم الـ port).']) +
          P('مثال: لينكين بين `SW1` (root) و `SW2`. التكلفة والسويتش المرسل واحد، فالقرار عند الـ port priority (الافتراضي `128`) ثم رقم الـ port **ناحية SW1**. فلو `SW1` موصل من `Fa0/1` و `Fa0/2`، اللينك اللي على `Fa0/1` يكسب، و `SW2` يقفل التاني.') +
          CODE('SW1(config)# interface fa0/2\nSW1(config-if)# spanning-tree vlan 1 port-priority 64') +
          P('كده `SW2` هيختار اللينك اللي على `Fa0/2`.')],
      ],
      cards: [['Cost: 10M / 100M / 1G / 10G؟', '100 / 19 / 4 / 2'], ['ترتيب كسر التعادل؟', 'root ID, cost, sender bridge ID, sender port ID'], ['port priority الافتراضية؟', '128'], ['الـ root بيبعت cost كام؟', '0']],
      quiz: [['طريق: 100M ثم 1G. التكلفة؟', ['23', '119', '1100'], '19 + 4.'], ['أنهي أحسن للـ root: مباشر 10M ولا لينكين 100M؟', ['لينكين 100M (38)', 'المباشر (100)', 'الاتنين زي بعض'], '38 أقل من 100.'], ['نغير port priority فين عشان SW2 يغير الـ root port؟', ['على الـ port بتاع السويتش اللي فوق', 'على SW2 نفسه', 'على أي سويتش'], 'بيتقارن port ID بتاع المرسل.']],
    },
    {
      id: 's-06', title: 'الدرس 25: PortFast', secs: [
        ['what', 'بيعمل إيه', P('`PortFast` للـ ports اللي عليها **أجهزة** (PC، سيرفر، طابعة) مش سويتشات. بيعمل حاجتين:') +
          OL(['الـ port يروح `forwarding` على طول، من غير `listening` و `learning`.', 'لما يطلع أو يقع، السويتش **مبيبعتش** `TCN`.']) +
          P('`TCN` (`Topology Change Notification`) رسالة معناها "الشبكة اتغيرت". بعدها السويتشات بتمسح الـ `MAC table` بسرعة (`aging` ينزل من 300 لـ 15 ثانية)، فيحصل `flooding`. جهاز بيتقفل ويتفتح مش سبب كفاية لده.')],
        ['cfg', 'الإعداد', CODE('SW1(config)# interface fa0/1\nSW1(config-if)# spanning-tree portfast\n%Warning: portfast should only be enabled on ports connected to a single host...\n%Portfast has been configured on FastEthernet0/1 but will only\n have effect when the interface is in a non-trunking mode.') +
          P('أو لكل ports الـ access مرة واحدة:') + CODE('SW1(config)# spanning-tree portfast default') +
          P('في IOS الأحدث ممكن تلاقيه مكتوب `spanning-tree portfast edge`.') +
          TIP('⚠️ متشغلوش على port رايح لسويتش أو hub: ممكن يعمل loop.')],
        ['ver', 'الفرق', T([['من غير PortFast', 'بيه'], ['`Fa0/1 -> listening -> learning -> forwarding`', '`Fa0/1 ->jump to forwarding from blocking`'], ['30 ثانية', 'فورًا'], ['كل فصل = `TCN`', 'مفيش `TCN`']]) +
          CODE('SW1# show spanning-tree detail | include changes\n  Number of topology changes 6 last change occurred 00:01:12 ago')],
      ],
      cards: [['PortFast على أنهي ports؟', 'اللي عليها أجهزة'], ['فايدتين PortFast؟', 'forwarding فورًا، ومفيش TCN'], ['أمر تشغيله للكل؟', 'spanning-tree portfast default'], ['TCN؟', 'إشعار إن الـ topology اتغيرت']],
      quiz: [['ينفع PortFast على لينك بين سويتشين؟', ['لأ، ممكن loop', 'أيوه', 'أيوه لو Gigabit'], ''], ['portfast default بيأثر على؟', ['access ports', 'trunk ports', 'كل الـ ports'], '']],
    },
    {
      id: 's-07a', title: 'الدرس 26 — حصة 1: Rapid Spanning-Tree', secs: [
        ['why', 'ليه', P('بروتوكولات الـ routing بتتعامل مع العطل بسرعة، و `STP` القديم بياخد 30 لـ 50 ثانية. `RSTP` (`Rapid Spanning-Tree`) **تطوير** للقديم مش اختراع جديد: نفس فكرة الـ root والـ cost، بس أسرع.')],
        ['states', '3 حالات بس', T([['Classic', 'Rapid', 'يعدي بيانات؟', 'يتعلم MAC؟'], ['Blocking', '`Discarding`', 'لأ', 'لأ'], ['Listening', '`Discarding`', 'لأ', 'لأ'], ['Learning', '`Learning`', 'لأ', 'أيوه'], ['Forwarding', '`Forwarding`', 'أيوه', 'أيوه']])],
        ['roles', 'الأدوار', T([['الدور', 'معناه'], ['`Root`', 'أحسن طريق للـ root (زي القديم)'], ['`Designated`', 'المسؤول عن اللينك (زي القديم)'], ['`Alternate`', 'طريق احتياطي للـ root عن طريق **سويتش تاني**'], ['`Backup`', 'احتياطي لـ designated port **على نفس السويتش** ونفس الـ segment']]) +
          P('`Backup` نادر: محتاج `hub`. السويتش بيسمع الـ BPDU بتاعته راجعاله على port تاني، فيفهم إن الاتنين على نفس الـ segment.')],
        ['bpdu', 'الـ BPDU', L(['اسمها `version 2`، وكل الـ flags مستخدمة (فيها دور الـ port).', '**كل** السويتشات بتبعتها كل `Hello` (2 ثانية)، مش الـ root بس.', 'بقت زي `keepalive`: لو **3 ورا بعض** ضاعوا من الجار (6 ثواني)، يعتبره وقع ويمسح الـ MAC.', 'بيقبل الـ `inferior BPDU` (الأسوأ) ويتصرف على طول، بدل ما يستنى `Max Age`.'])],
      ],
      cards: [['حالات RSTP؟', 'discarding, learning, forwarding'], ['discarding بتجمع؟', 'blocking و listening'], ['Alternate و Backup؟', 'احتياطي لـ root port / احتياطي لـ designated'], ['الجار يعتبر وقع بعد؟', '3 BPDUs ضايعة']],
      quiz: [['كام port state في RSTP؟', ['3', '4', '5'], ''], ['مين بيبعت BPDU في RSTP؟', ['كل السويتشات', 'الـ root بس', 'الـ edge ports بس'], '']],
    },
    {
      id: 's-07b', title: 'الدرس 26 — حصة 2: السرعة جاية منين', secs: [
        ['links', 'نوع اللينك', T([['النوع', 'إمتى', 'سريع؟'], ['`Edge`', 'port عليه `portfast` (جهاز)', 'forwarding فورًا'], ['`Point-to-point` (`P2p`)', 'full duplex بين سويتشين', 'بالـ sync'], ['`Shared` (`Shr`)', 'half duplex (hub)', 'لأ، زي القديم']])],
        ['sync', 'آلية الـ Sync', P('بدل ما نستنى مؤقتات، السويتشين **بيتفاهموا**:') +
          FIG(flow(['SW1 sends a Proposal', 'SW2 blocks its non-edge ports', 'SW2 sends an Agreement', 'SW1 and SW2 link: Forwarding', 'SW2 repeats it with SW3 and SW4']), 'المصافحة بتتنقل من الـ root لتحت') +
          P('السويتش بيقفل اللي تحته **مؤقتًا** عشان يضمن إن مفيش loop، وبعدين يفتح اللينك اللي فوق فورًا.')],
        ['fail', 'لو لينك وقع', P('لو الـ `root port` وقع وعندك `alternate`، بيبقى root port **على طول**. في القديم كنت محتاج تشغّل `UplinkFast` بإيدك، هنا جاهز.')],
        ['tc', 'تغيير الـ Topology', L(['يعتبر تغيير **بس** لما port مش edge يدخل `forwarding`. وقوع لينك لوحده مش تغيير.', 'السويتش يشغّل مؤقت `TC While` (ضعف الـ hello)، ويمسح الـ MAC المتعلمة على الـ ports دي.', 'يبعت BPDU فيها `TC bit`، والجيران يمسحوا ويمرروها.', 'الخبر ينتشر في الشبكة على طول، مش لازم يطلع للـ root الأول زي القديم.'])],
        ['compat', 'مع القديم', P('`RSTP` و `STP` القديم بيشتغلوا مع بعض، بس على اللينك ده بيرجعوا للبطء (listening و learning).')],
      ],
      cards: [['رسالتين الـ sync؟', 'Proposal و Agreement'], ['P2p معناه؟', 'full duplex'], ['Shr معناه؟', 'half duplex'], ['Edge port؟', 'port عليه portfast']],
      quiz: [['RSTP بيسرّع بإيه؟', ['تفاهم proposal و agreement', 'مؤقتات أقصر', 'يلغي الـ root'], ''], ['لينك half duplex يعتبر؟', ['Shared', 'Point-to-point', 'Edge'], '']],
    },
    {
      id: 's-08', title: 'الدرس 27: إعداد Rapid PVST', secs: [
        ['cfg', 'الإعداد', CODE('SW1(config)# spanning-tree mode rapid-pvst\nSW2(config)# spanning-tree mode rapid-pvst\nSW3(config)# spanning-tree mode rapid-pvst') +
          P('أمر واحد. `rapid-pvst` يعني شجرة `rapid` لكل VLAN.')],
        ['debug', 'شوف الـ sync', P('اقفل الـ ports على `SW1`، شغّل `debug spanning-tree events` على التلاتة، وافتح port:') +
          CODE('SW1# RSTP(1): Fa0/14 is now designated\nSW1# RSTP(1): transmitting a proposal on Fa0/14\nSW2# RSTP(1): updt roles, received superior bpdu on Fa0/14\nSW2# RSTP(1): Fa0/14 is now root port\nSW2# RSTP(1): transmitting an agreement on Fa0/14\nSW1# RSTP(1): received an agreement on Fa0/14\nSW2# RSTP(1): transmitting a proposal on Fa0/16\nSW3# RSTP(1): transmitting an agreement on Fa0/16') +
          TIP('`debug spanning-tree bpdu` يوريك الـ BPDUs. لو عايز تقرا محتواها استخدم `Wireshark`. وبعد ما تخلص: `undebug all`.')],
        ['ver', 'التأكد', CODE('SW3# show spanning-tree\nVLAN0001\n  Spanning tree enabled protocol rstp\n  Root ID    Priority 4097\n             Address  0011.bb0b.3600\n             Cost     19\n\nInterface  Role Sts Cost  Prio.Nbr Type\nFa0/14     Root FWD 19    128.14   P2p\nFa0/16     Altn BLK 19    128.16   P2p') +
          P('`protocol rstp` (القديم كان `ieee`). و `show` لسه بيكتب `BLK` للـ port المقفول.')],
        ['cases', 'تجارب', T([['التجربة', 'اللي هتشوفه'], ['`hub` بين SW2 و SW3 ولينكين', 'على SW2 port `Desg` والتاني `Back BLK`، والنوع `Shr` والـ cost `100`'], ['تقفل الـ root port بتاع SW3', 'الـ alternate يبقى root port فورًا'], ['تقفل اللينك بين SW1 و SW2', 'SW2 يفتكر نفسه root لحظة، لحد ما ييجيله BPDU أحسن من SW3'], ['SW2 يرجع `mode pvst`', 'جيرانه يكتبوا `P2p Peer(STP)`، واللينك يعدي على listening و learning']])],
        ['edge', 'الـ Edge port', P('port عليه جهاز من غير `portfast` هيفضل يبعت `proposal` للجهاز ومحدش يرد، وبعد المؤقتات يبقى forwarding. الحل:') +
          CODE('SW2(config)# interface fa0/2\nSW2(config-if)# spanning-tree portfast\nSW2# show spanning-tree | begin Interface\nFa0/2   Desg FWD 19   128.4   P2p Edge') +
          TIP('لو `edge port` استقبل `BPDU`، بيفقد صفة الـ edge ويتعامل عادي.')],
      ],
      cards: [['أمر تشغيل RSTP؟', 'spanning-tree mode rapid-pvst'], ['Peer(STP)؟', 'الجار شغال بالقديم'], ['Back BLK؟', 'backup port مقفول'], ['من غير portfast في RSTP؟', 'الـ port يتأخر لحد ما المؤقت يخلص']],
      quiz: [['show spanning-tree في rapid-pvst يكتب protocol؟', ['rstp', 'ieee', 'pvst'], ''], ['علامة إن فيه hub؟', ['النوع Shr', 'النوع P2p Edge', 'Peer(STP)'], 'half duplex.']],
    },
    {
      id: 's-09', title: 'الدرس 28: BPDU Guard', secs: [
        ['why', 'الخطر', P('السويتش بيستقبل `BPDU` من أي port. شخص على port جهاز ممكن يشغّل أداة تبعت BPDU بـ `Bridge ID` أحسن، فيبقى هو الـ **root**. لو موصل بسويتشين، الترافيك يعدي من عنده ويقراه (`man in the middle`).') +
          FIG(flow(['Attacker PC sends a better BPDU', 'BPDU Guard on the port', 'Port goes err-disabled']), 'الـ port بيتقفل أول ما يستقبل BPDU')],
        ['cfg', 'الإعداد', P('على port واحد:') + CODE('SW2(config)# interface fa0/2\nSW2(config-if)# spanning-tree bpduguard enable') +
          P('أو على كل ports الـ `PortFast` (الأفضل):') + CODE('SW2(config)# spanning-tree portfast default\nSW2(config)# spanning-tree portfast bpduguard default') +
          TIP('حطه على ports الأجهزة بس، **مش** اللينكات بين السويتشات.')],
        ['err', 'لما يشتغل', CODE('%SPANTREE-2-BLOCK_BPDUGUARD: Received BPDU on port Fa0/16 with BPDU Guard enabled. Disabling port.\n%PM-4-ERR_DISABLE: bpduguard error detected on Fa0/16, putting Fa0/16 in err-disable state') +
          P('عشان ترجّعه: **شيل السبب الأول** (الجهاز أو السويتش اللي بيبعت BPDU)، وبعدين:') +
          CODE('SW2(config)# interface fa0/16\nSW2(config-if)# shutdown\nSW2(config-if)# no shutdown') +
          P('لو عايزه يرجع لوحده بعد مدة: `errdisable recovery cause bpduguard`.')],
        ['ver', 'التأكد', CODE('SW2# show spanning-tree summary\nSwitch is in pvst mode\nPortfast Default             is enabled\nPortFast BPDU Guard Default  is enabled')],
      ],
      cards: [['BPDU Guard بيعمل إيه؟', 'يقفل الـ port لو استقبل BPDU'], ['الحالة بعدها؟', 'err-disabled'], ['ترجيع الـ port؟', 'شيل السبب ثم shutdown و no shutdown'], ['تشغيله على كل PortFast ports؟', 'spanning-tree portfast bpduguard default']],
      quiz: [['port عليه BPDU Guard استقبل BPDU؟', ['err-disabled', 'blocking بس', 'يبقى root port'], ''], ['يتحط فين؟', ['ports الأجهزة', 'trunks بين السويتشات', 'ports الـ root'], '']],
    },
  ];
};
