// Unit 4: IP Connectivity, part 3 (OSPF). Eleven lessons.
module.exports = ({ P, TIP, L, OL, T, FIG, flow, CODE }) => {
  const DRILL = (question, answer) => P(`✏️ **جرّب:** ${question}`) + `<details><summary>الحل</summary>${P(answer)}</details>`;

  return [
    {
      id: 'i-01', title: 'الدرس 63: مقدمة في OSPF', secs: [
        ['what', 'يعني إيه OSPF', P('`OSPF` (`Open Shortest Path First`) بروتوكول `link-state`. كل راوتر بيرسم **خريطة كاملة** للشبكة، وبعدين يحسب أقصر طريق لكل هدف، زي الـ GPS بالظبط.') +
          T([['', 'RIP (distance vector)', 'OSPF (link-state)'], ['الراوتر يعرف', 'الجيران وبس', 'الخريطة كلها'], ['الحساب', 'خفيف', 'أتقل على الـ CPU'], ['الـ loops', 'ممكن', 'صعب جدًا'], ['الـ AD', '120', '110']])],
        ['lsa', 'الـ LSA والـ LSDB', P('كل راوتر بيبعت معلومات عن لينكاته اسمها `LSA` (`Link-State Advertisement`). كل راوتر بيجمع الـ LSA كلها في قاعدة اسمها `LSDB`. لما الـ LSDB تتطابق عند الكل، كل راوتر يشغّل خوارزمية `SPF` ويحط **أحسن** طريق في الـ routing table.') +
          FIG(flow(['الجيران يبقوا neighbors (Hello)', 'تبادل الـ LSA', 'كل راوتر يبني LSDB', 'SPF يحسب أقصر طريق', 'الـ routing table']), 'خطوات OSPF')],
        ['area', 'الـ Area', P('الشبكة الكبيرة بتتقسم لـ `areas` عشان الـ LSDB متكبرش. `area 0` هو الـ **backbone**، وكل area لازم تتوصل بيه.') +
          L(['`ABR`: راوتر بين area و area 0.', '`ASBR`: راوتر بيوصّل OSPF بشبكة تانية (زي الإنترنت).', 'أي رحلة من area 1 لـ area 2 لازم تعدّي على area 0.'])],
        ['cost', 'الـ Cost والـ Load balancing', P('الـ metric في OSPF اسمه `cost`:') + CODE('cost = reference bandwidth / interface bandwidth\nreference bandwidth الافتراضي = 100 Mbps') +
          P('الطريق الأقل في مجموع الـ cost يكسب. لو طريقين نفس الـ cost، الراوتر يستخدم الاتنين (`load balancing`)، لحد 4 افتراضيًا.') +
          TIP('الـ OSPF بيدعم authentication: `clear text` أو `MD5`.')],
      ],
      cards: [['OSPF نوعه إيه؟', 'link-state'], ['الـ AD؟', '110'], ['الـ metric؟', 'cost'], ['area 0؟', 'الـ backbone'], ['ABR؟', 'راوتر بين areas'], ['LSDB؟', 'قاعدة كل الـ LSA']],
      quiz: [['OSPF بيحسب الطريق بإيه؟', ['SPF', 'Hop count', 'Bellman-Ford'], 'كل راوتر عنده خريطة كاملة ويشغّل SPF.'], ['كل area لازم تتوصل بـ؟', ['area 0', 'area 1', 'ISP'], 'الـ backbone هو نقطة الوصل.'], ['طريقين نفس الـ cost يحصل؟', ['load balancing', 'الراوتر يرمي واحد', 'خطأ'], 'الاتنين يتحطوا في الـ table.']],
    },
    {
      id: 'i-02', title: 'الدرس 64: إعداد OSPF الأساسي', secs: [
        ['cmd', 'الأوامر', P('الإعداد خطوتين: ادخل الـ process، وبعدين قول أنهي شبكات تشترك.') +
          CODE('R2(config)# router ospf 1\nR2(config-router)# network 192.168.23.0 0.0.0.255 area 0') +
          T([['الجزء', 'معناه'], ['`ospf 1`', 'رقم الـ process. محلي، مش لازم يتطابق مع الجيران.'], ['`192.168.23.0`', 'الشبكة'], ['`0.0.0.255`', 'الـ `wildcard mask` (عكس الـ subnet mask)'], ['`area 0`', 'رقم الـ area']]) +
          TIP('الـ `network` بيعمل حاجتين: يشغّل OSPF على أي interface داخل المدى ده، وبيعلن الشبكة.')],
        ['verify', 'التأكد', CODE('R3# show ip ospf neighbor\nNeighbor ID  Pri  State     Dead Time  Address        Interface\n192.168.23.2   1  FULL/BDR  00:00:36   192.168.23.2   Fa0/0\n\nR2# show ip route ospf\nO  192.168.13.0/24 [110/2] via 192.168.23.3, Fa1/0') +
          P('`FULL` يعني الراوتر خلّص تبادل المعلومات. الـ `O` يعني اتعلّم من OSPF، و `110` الـ AD، و `2` الـ cost.') +
          L(['`show ip ospf neighbor`', '`show ip protocols`', '`show ip ospf interface`'])],
        ['cost', 'الـ Cost بيتحسب إزاي', P('`FastEthernet` الـ cost بتاعه `1`، و `Ethernet` `10`. الراوتر يجمع الـ cost كل الـ interfaces في الطريق.') +
          T([['الطريق', 'الحساب', 'المجموع'], ['من R2 عبر R3', '1 + 1', '2'], ['من R2 عبر R1', '10 + 1', '11']]) +
          P('لو عايز تغيّر الطريق من غير ما تقفل لينك:') + CODE('R2(config)# interface fa1/0\nR2(config-if)# ip ospf cost 50')],
        ['lab', 'تمرين', DRILL('راوتر عنده `10.1.1.0/24` على `Gi0/0` وعايز يعلنها في area 0. اكتب الأمر.', '`router ospf 1` وبعدين `network 10.1.1.0 0.0.0.255 area 0`.')],
      ],
      cards: [['أمر تشغيل OSPF؟', 'router ospf <id>'], ['الـ wildcard لـ /24؟', '0.0.0.255'], ['الحالة المطلوبة؟', 'FULL'], ['تغيير الـ cost؟', 'ip ospf cost'], ['رمز OSPF في الجدول؟', 'O']],
      quiz: [['الـ process id لازم يتطابق مع الجيران؟', ['لأ', 'أيوه', 'في الـ area 0 بس'], 'ده رقم محلي.'], ['الـ network 10.0.0.0 0.0.0.255 معناه؟', ['wildcard', 'subnet mask', 'AD'], '0.0.0.255 هو عكس 255.255.255.0.'], ['الـ AD بتاع OSPF؟', ['110', '90', '120'], 'ومنه O [110/cost].']],
    },
    {
      id: 'i-03', title: 'الدرس 65: الـ OSPF Router ID', secs: [
        ['what', 'الـ Router ID', P('كل راوتر OSPF محتاج `router ID` فريد، شكله زي عنوان IPv4. بيتعرف بيه في الـ `LSA` وفي `show ip ospf neighbor`.')],
        ['order', 'الراوتر بيختاره إزاي', OL(['الـ `router-id` المكتوب بإيدك.', 'أعلى IP على أي `loopback` شغّال.', 'أعلى IP على أي interface فعلي شغّال.']) +
          TIP('الـ loopback بيتحسب قبل أي interface حقيقي حتى لو IP بتاعه أصغر، لأنه ما بيقعش أبدًا.')],
        ['cfg', 'الإعداد', CODE('R3(config)# router ospf 1\nR3(config-router)# router-id 3.3.3.3\n\nR3# clear ip ospf process\nReset ALL OSPF processes? [no]: yes\n\nR3# show ip protocols') +
          P('تغيير الـ ID مش بيشتغل غير بعد `clear ip ospf process` أو إعادة التشغيل.')],
        ['dup', 'لو اتكرر', P('راوترين بنفس الـ router ID مش هيبقوا neighbors كويس والـ routes هتبوظ. ده سبب شائع للمشاكل، ولازم تتأكد إن كل ID فريد.') +
          DRILL('راوتر عنده `Gi0/0 = 10.1.1.1` و `Loopback0 = 1.1.1.1` و `Gi0/1 = 192.168.1.1`. الـ router ID؟', '`1.1.1.1`. الـ loopback بيكسب حتى لو أصغر.')],
      ],
      cards: [['ترتيب اختيار الـ ID؟', 'يدوي، loopback، interface'], ['لتفعيل ID جديد؟', 'clear ip ospf process'], ['الـ ID شكله؟', 'زي IPv4'], ['ID مكرر؟', 'مشاكل adjacency']],
      quiz: [['loopback 1.1.1.1 و interface 192.168.1.1: الـ ID؟', ['1.1.1.1', '192.168.1.1', 'مفيش'], 'الـ loopback قبل الـ interface.'], ['الـ ID الأولوية فيه لـ؟', ['الـ router-id اليدوي', 'الـ loopback', 'أعلى interface'], 'اللي كتبته بإيدك أقوى.'], ['بعد تغيير الـ ID؟', ['clear ip ospf process', 'مفيش حاجة', 'shutdown'], 'عشان يتفعّل.']],
    },
    {
      id: 'i-04', title: 'الدرس 66: Hello و Dead Interval', secs: [
        ['hello', 'الـ Hello', P('كل راوتر OSPF بيبعت `Hello` بشكل دوري على multicast `224.0.0.5` عشان يقول «أنا هنا». الـ `Dead interval` هو الوقت اللي لو معداش فيه Hello من الجار، الراوتر يعتبره مات.') +
          T([['نوع الشبكة', 'Hello', 'Dead'], ['Ethernet / point-to-point', '10 ثانية', '40 ثانية'], ['NBMA (زي Frame Relay)', '30 ثانية', '120 ثانية']]) +
          TIP('الـ Dead بيبقى افتراضيًا **4 أضعاف** الـ Hello.')],
        ['match', 'لازم يتطابقوا', P('الراوترين مش هيبقوا neighbors لو الـ `hello` أو الـ `dead` مختلف بينهم. الـ timers دول على الـ interface نفسه:') +
          CODE('R2(config-if)# ip ospf hello-interval 5\nR2(config-if)# ip ospf dead-interval 15\n\nR2# show ip ospf interface fa1/0')],
        ['why', 'ليه نغيّرهم', P('عشان تلاقي العطل أسرع: Hello قصير = الراوتر يكتشف الجار الميت أسرع. الثمن: traffic أكتر وحمل على الـ CPU.') +
          DRILL('R1 hello 10 و dead 40، و R2 hello 5 و dead 15. هيبقوا neighbors؟', 'لأ. الـ timers لازم يتطابقوا على الطرفين.')],
      ],
      cards: [['الـ Hello الافتراضي؟', '10 ثواني'], ['الـ Dead الافتراضي؟', '40 ثانية'], ['multicast الـ OSPF؟', '224.0.0.5'], ['الـ timers مختلفة؟', 'مفيش neighbor']],
      quiz: [['الـ Dead interval الافتراضي؟', ['4× الـ Hello', '2× الـ Hello', 'مساوي الـ Hello'], '10 × 4 = 40.'], ['hello مختلف بين راوترين؟', ['مفيش adjacency', 'تنجح عادي', 'تنجح بس بدون routes'], 'لازم يتطابقوا.'], ['الـ Hello بيروح لـ؟', ['224.0.0.5', '224.0.0.6', '255.255.255.255'], 'كل راوترات OSPF.']],
    },
    {
      id: 'i-05', title: 'الدرس 67: الـ OSPF Packets والـ Neighbors', secs: [
        ['types', 'خمس أنواع Packets', T([['النوع', 'الاسم', 'بيعمل إيه'], ['1', '`Hello`', 'يكتشف الجيران ويحافظ عليهم'], ['2', '`DBD`', 'ملخص بمحتوى الـ LSDB'], ['3', '`LSR`', 'يطلب LSA ناقصة'], ['4', '`LSU`', 'يبعت الـ LSA الكاملة'], ['5', '`LSAck`', 'تأكيد الاستلام']])],
        ['states', 'مراحل الـ Neighbor', FIG(flow(['Down', 'Init: وصلني Hello منه', '2-Way: شفت نفسي في الـ Hello بتاعه', 'ExStart: نحدد مين Master', 'Exchange: تبادل DBD', 'Loading: LSR و LSU', 'Full: LSDB متطابقة']), '') +
          TIP('على شبكة Ethernet، الـ DROther routers بيفضلوا في `2-Way` مع بعض، وده **طبيعي**.')],
        ['must', 'لازم يتطابق في الـ Hello', L(['الـ `area ID`', 'الـ `hello` و `dead`', 'الـ `subnet` والـ `mask`', 'الـ `authentication`', 'الـ `router ID` يكون مختلف', 'نوع الـ area (stub flag)'])],
        ['stuck', 'لو علّق', T([['الحالة', 'غالبًا السبب'], ['`Init`', 'الجار بيسمعني بس أنا ما بسمعوش: ACL أو filter'], ['`ExStart`/`Exchange`', 'الـ `MTU` مختلف'], ['`2-Way` على p2p', 'مشكلة في الـ network type']])],
      ],
      cards: [['Packets OSPF؟', 'Hello, DBD, LSR, LSU, LSAck'], ['الحالة النهائية؟', 'Full'], ['Init معناها؟', 'استقبلت Hello بس'], ['MTU مختلف؟', 'يعلّق في ExStart']],
      quiz: [['أي packet بيبعت الـ LSA الكاملة؟', ['LSU', 'LSR', 'DBD'], 'الـ LSU يحمل التفاصيل.'], ['2-Way بين DROthers؟', ['طبيعي', 'عطل', 'محتاج reboot'], 'الـ Full بس مع DR و BDR.'], ['ExStart علّق، الشك الأول؟', ['MTU', 'الـ hello', 'الـ AD'], 'الـ MTU بيبوظ تبادل DBD.']],
    },
    {
      id: 'i-06', title: 'الدرس 68: انتخاب DR و BDR', secs: [
        ['why', 'ليه DR', P('على شبكة Ethernet فيها 8 راوترات، لو كل واحد عمل adjacency مع كل واحد هيبقى زحمة. الحل: راوتر واحد `DR` (`Designated Router`) يستلم من الكل ويوزّع، وواحد احتياطي `BDR`. الباقي `DROther` بيعمل `Full` مع الاتنين بس.') +
          P('الـ multicast: `224.0.0.6` للكلام مع DR و BDR، و `224.0.0.5` للكل.')],
        ['elect', 'الانتخاب', OL(['أعلى `priority` على الـ interface (الافتراضي `1`).', 'لو اتساووا: أعلى `router ID`.']) +
          P('الـ priority = `0` يعني الراوتر **لا يشترك** في الانتخاب خالص.') +
          CODE('R1(config-if)# ip ospf priority 100\n\nR1# show ip ospf neighbor\n2.2.2.2  1  FULL/DR   ...\n3.3.3.3  1  FULL/BDR  ...')],
        ['nopre', 'مفيش preempt', TIP('الـ DR **ما بيتغيرش** لو جه راوتر بـ priority أعلى بعد الانتخاب. التغيير يحصل لما الـ DR يقع، أو لما تعمل `clear ip ospf process`.') +
          P('والانتخاب بيحصل بس على الـ `multi-access` زي Ethernet. على `point-to-point` مفيش DR.')],
        ['lab', 'تمرين', DRILL('R1 priority 1 و ID `1.1.1.1`، R2 priority 1 و ID `2.2.2.2`، R3 priority 0. مين DR ومين BDR؟', 'R2 الـ DR (أعلى ID)، R1 الـ BDR. R3 مبيشتركش.')],
      ],
      cards: [['DR بيتختار بإيه؟', 'أعلى priority ثم router ID'], ['priority 0؟', 'يطلع من الانتخاب'], ['DR multicast؟', '224.0.0.6'], ['preempt؟', 'لأ']],
      quiz: [['الـ priority الافتراضي؟', ['1', '0', '100'], 'ولو صفر الراوتر ما بيشتركش.'], ['راوتر بـ priority أعلى جه بعد الانتخاب؟', ['يفضل DR القديم', 'يبقى DR فورًا', 'الشبكة تقع'], 'مفيش preemption.'], ['الانتخاب على؟', ['Ethernet', 'point-to-point', 'loopback'], 'multi-access بس.']],
    },
    {
      id: 'i-07', title: 'الدرس 69: Passive Interface', secs: [
        ['why', 'المشكلة', P('الـ interface اللي رايح لـ LAN فيه PCs بس، مفيش فيه راوترات. لو OSPF بعت Hello عليه: بتضيع بنده، وده **ثغرة أمان** لأن حد ممكن يوصّل راوتر ويبقى neighbor.')],
        ['cmd', 'الحل', CODE('R1(config)# router ospf 1\nR1(config-router)# passive-interface gigabitEthernet 0/0') +
          P('الـ interface ده بيفضل **معلن** في OSPF (الـ LAN متشافة عند الباقي)، لكن مش بيبعت ولا بيستقبل Hello، فمفيش neighbors عليه.')],
        ['default', 'الطريقة الأسلم', CODE('R1(config-router)# passive-interface default\nR1(config-router)# no passive-interface gigabitEthernet 0/1') +
          P('كل الـ interfaces passive، وتفتح بس اللي رايح لراوتر تاني.') +
          TIP('لو ما فتحتش الـ uplink، الـ neighbor هيختفي وكل حاجة هتقع.')],
        ['lab', 'تمرين', DRILL('ليه الـ passive-interface بيمنع الـ neighbors لكن الـ LAN لسه واصل؟', 'لأنه بيوقف الـ Hello بس، والشبكة نفسها لسه متعلنة بالـ `network` command.')],
      ],
      cards: [['passive-interface بيعمل؟', 'يوقف Hello على الـ interface'], ['الشبكة لسه معلنة؟', 'أيوه'], ['الكل passive؟', 'passive-interface default'], ['يفتح interface؟', 'no passive-interface']],
      quiz: [['الـ passive بيوقف؟', ['الـ Hello', 'الإعلان عن الشبكة', 'الـ routing table'], 'الشبكة بتفضل معلنة.'], ['LAN فيها PCs بس: الأنسب؟', ['passive', 'hello 1', 'priority 255'], 'مفيش جيران هناك.'], ['اتعمل passive على الـ uplink بالغلط؟', ['الـ neighbor يقع', 'مفيش تغيير', 'الـ cost يزيد'], 'مفيش Hello يعني مفيش adjacency.']],
    },
    {
      id: 'i-08', title: 'الدرس 70: الـ Reference Bandwidth', secs: [
        ['prob', 'المشكلة', P('الـ cost = `100 Mbps / سرعة الـ interface`. فـ `FastEthernet` = 1. لكن `GigabitEthernet` و `10G` كمان = 1 (أقل قيمة 1). الراوتر مش هيعرف يفرّق بينهم.') +
          T([['السرعة', 'Cost (100M ref)', 'Cost (10000M ref)'], ['10 Mbps', '10', '1000'], ['100 Mbps', '1', '100'], ['1 Gbps', '1', '10'], ['10 Gbps', '1', '1']])],
        ['fix', 'الحل', CODE('R1(config)# router ospf 1\nR1(config-router)# auto-cost reference-bandwidth 10000') +
          P('القيمة بالـ Mbps. ولازم تتطابق على **كل** الراوترات، وإلا الحسابات هتتضارب.')],
        ['other', 'تغيير الـ cost بدون تغيير الـ reference', L(['`ip ospf cost 50` على الـ interface: يحدد القيمة مباشرة.', '`bandwidth 1000` (Kbps) على الـ interface: يغيّر الحساب، ولا يغيّر السرعة الحقيقية.']) +
          DRILL('reference 10000 و interface بسرعة 1 Gbps. الـ cost؟', '10000 ÷ 1000 = 10.')],
      ],
      cards: [['الـ reference الافتراضي؟', '100 Mbps'], ['أمر تغييره؟', 'auto-cost reference-bandwidth'], ['Gigabit بالافتراضي؟', 'cost 1'], ['لازم يتطابق؟', 'على كل الراوترات']],
      quiz: [['Gigabit و FastEthernet بالـ ref الافتراضي؟', ['cost 1 للاتنين', 'Gig أقل', 'Fast أقل'], 'الأقل 1.'], ['القيمة في reference-bandwidth بتتكتب بـ؟', ['Mbps', 'Kbps', 'Gbps'], 'مثلًا 10000.'], ['ref مختلف بين الراوترات؟', ['حسابات متضاربة', 'مفيش مشكلة', 'الـ neighbor يقع'], 'اضبطه على الكل.']],
    },
    {
      id: 'i-09', title: 'الدرس 71: الـ Default Route في OSPF', secs: [
        ['why', 'الفكرة', P('الراوتر اللي متوصل بالإنترنت (`ISP`) عنده default route. بدل ما تكتبه على كل راوتر، خلّي OSPF يوزّعه.') +
          FIG(flow(['راوتر الإنترنت (ASBR) عنده static default', 'يعلنه في OSPF', 'باقي الراوترات تتعلمه']), '')],
        ['cfg', 'الإعداد', CODE('R2(config)# ip route 0.0.0.0 0.0.0.0 203.0.113.1\nR2(config)# router ospf 1\nR2(config-router)# default-information originate') +
          P('لو مفيش default route عندك أصلًا، زوّد `always` عشان يعلنه برضه:') + CODE('R2(config-router)# default-information originate always')],
        ['see', 'بيظهر إزاي', CODE('R1# show ip route ospf\nO*E2  0.0.0.0/0 [110/1] via 192.168.13.3') +
          T([['الجزء', 'معناه'], ['`O`', 'اتعلّم من OSPF'], ['`*`', 'candidate default'], ['`E2`', '`external type 2`: جاي من برة OSPF']]),
          ],
        ['lab', 'تمرين', DRILL('راوتر مفيش عنده default route وعايز يعلن واحد. إيه الفرق في الأمر؟', 'ضيف `always`: `default-information originate always`.')],
      ],
      cards: [['أمر نشر الـ default؟', 'default-information originate'], ['لو مفيش default عندي؟', 'always'], ['الرمز؟', 'O*E2'], ['E2؟', 'external type 2']],
      quiz: [['إيه بيخلّي OSPF ينشر default؟', ['default-information originate', 'passive-interface', 'network 0.0.0.0'], 'ده الأمر.'], ['من غير default route محلي؟', ['لازم always', 'مفيش مشكلة', 'مش هينفع'], 'always بيجبره.'], ['O*E2 معناها؟', ['default خارجي', 'route داخل area', 'static'], 'جاي من خارج OSPF.']],
    },
    {
      id: 'i-10', title: 'الدرس 72: OSPF Multi-Area', secs: [
        ['why', 'ليه areas', P('مع شبكة كبيرة، كل راوتر بيحمل LSDB ضخمة وكل تغيير بيشغّل SPF عند الكل. بتقسيم الشبكة لـ areas: كل راوتر يعرف تفاصيل منطقته بس، وملخص عن الباقي.') +
          FIG(flow(['Area 1', 'ABR', 'Area 0 (backbone)', 'ABR', 'Area 2']), 'كل الـ areas لازم تعدّي على area 0')],
        ['roles', 'الأدوار', T([['الراوتر', 'هو إيه'], ['`Internal`', 'كل interfaces في area واحدة'], ['`Backbone`', 'عنده interface في area 0'], ['`ABR`', 'interfaces في أكتر من area'], ['`ASBR`', 'بيوصل OSPF بشبكة خارجية']])],
        ['cfg', 'الإعداد', CODE('R1(config)# router ospf 1\nR1(config-router)# network 192.168.12.0 0.0.0.255 area 0\nR1(config-router)# network 192.168.13.0 0.0.0.255 area 1') +
          P('الـ `network` الأولى لـ area 0، والتانية لـ area 1. فالراوتر ده `ABR`.') +
          CODE('R3# show ip route ospf\nO IA  192.168.12.0/24 [110/2] via ...') +
          P('الـ `O IA` معناها `inter-area`: route من area تانية.')],
        ['lsa', 'الـ LSA types للـ CCNA', T([['النوع', 'مين بيعمله', 'بيعمل إيه'], ['1', 'كل راوتر', 'بيوصف لينكاته داخل الـ area'], ['2', 'الـ DR', 'بيوصف الـ multi-access segment'], ['3', 'الـ ABR', 'بيلخّص routes الـ area للـ areas التانية'], ['5', 'الـ ASBR', 'routes من خارج OSPF']])],
      ],
      cards: [['area 0؟', 'backbone'], ['ABR؟', 'يربط areas'], ['O IA؟', 'route من area تانية'], ['LSA 3؟', 'ملخص من الـ ABR']],
      quiz: [['area 1 تكلم area 2؟', ['عن طريق area 0', 'مباشرة', 'عن طريق ISP'], 'كلها بتعدّي على الـ backbone.'], ['الـ ABR هو؟', ['راوتر في أكتر من area', 'راوتر فيه DR', 'راوتر بدون area'], 'ده الحد بين areas.'], ['IA في الجدول؟', ['inter-area', 'internal area', 'IPv4 area'], 'route من منطقة تانية.']],
    },
    {
      id: 'i-11', title: 'الدرس 73: حل مشاكل OSPF Neighbors', secs: [
        ['tools', 'ابدأ بإيه', CODE('show ip ospf neighbor\nshow ip ospf interface brief\nshow ip protocols\nshow ip ospf interface gi0/0') +
          P('لو الـ neighbor مش ظاهر خالص، المشكلة قبل `Init`. لو ظاهر بس مش `Full`، شوف الحالة العالقة.')],
        ['checklist', 'القائمة الجاهزة', T([['افحص', 'العرض'], ['الـ IP والـ subnet mask على الطرفين', 'لازم نفس الشبكة'], ['الـ `area` على الـ interface', 'نفس الرقم'], ['الـ `hello` و `dead`', 'متطابقين'], ['الـ `authentication`', 'نفس النوع والـ key'], ['الـ `router ID`', 'فريد'], ['الـ `passive-interface`', 'مش على الـ link'], ['الـ `ACL`', 'مش مانع Hello (`224.0.0.5`)'], ['الـ `MTU`', 'متطابق'], ['الـ network type', 'متطابق']])],
        ['debug', 'تتبع بالـ debug', CODE('R1# debug ip ospf adj\nR1# debug ip ospf hello\nR1# undebug all') +
          P('الـ debug بيقولك السبب بالظبط: `mismatched hello parameters` أو `mismatched area` أو `mismatch in authentication`.') +
          TIP('اقفل الـ debug بعد ما تخلص: بيحمّل الراوتر.')],
        ['lab', 'تمرين', DRILL('R1 و R2 على نفس الـ link، الحالة `Init` عند R1 بس. الشك؟', 'R1 بيسمع الـ Hello من R2 لكن R2 مش بيسمع R1. غالبًا ACL أو مشكلة في اتجاه واحد.')],
      ],
      cards: [['أمر الجيران؟', 'show ip ospf neighbor'], ['mismatched area؟', 'الـ area مختلفة'], ['ExStart علّق؟', 'MTU'], ['أمر debug؟', 'debug ip ospf adj']],
      quiz: [['أول أمر عند عدم ظهور neighbor؟', ['show ip ospf neighbor', 'reload', 'shutdown'], 'تشوف الحالة.'], ['Init ثابتة؟', ['الجار مش بيسمعني', 'الـ MTU', 'الـ cost'], 'الـ Hello بيروح في اتجاه واحد.'], ['ID مكرر؟', ['adjacency مبوظة', 'مفيش مشكلة', 'الـ cost يزيد'], 'لازم كل router ID فريد.']],
    },
  ];
};
