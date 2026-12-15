// Units 9-11: Network Design, Automation and Programmability, Cloud Computing. Twelve lessons.
module.exports = ({ P, TIP, L, OL, T, FIG, flow, CODE }) => {
  const DRILL = (question, answer) => P(`✏️ **جرّب:** ${question}`) + `<details><summary>الحل</summary>${P(answer)}</details>`;

  return [
    {
      id: 'o-01', title: 'الدرس 131: تصميم شبكة الـ Campus', secs: [
        ['why', 'الفكرة', P('الشبكة الكبيرة (مبنى أو جامعة) بتتقسم لطبقات، كل واحدة ليها دور. ده بيسهّل التوسّع وحل الأعطال.')],
        ['three', 'تلات طبقات', FIG(flow(['Core: نقل سريع بين المباني', 'Distribution: routing وسياسات وتجميع', 'Access: المستخدمين والـ AP والتليفونات']), '') +
          T([['الطبقة', 'بتعمل إيه'], ['`Access`', 'بتوصّل الأجهزة، `PoE`، `port security`، VLANs'], ['`Distribution`', 'بتجمّع الـ access، `Layer 3`، ACLs، QoS'], ['`Core`', 'أسرع نقل ممكن، من غير سياسات تقيّله']])],
        ['two', 'Collapsed Core (طبقتين)', P('في الشبكات الصغيرة بيتدمج الـ core مع الـ distribution في طبقة واحدة. ده `2-tier` أو `collapsed core`.') +
          T([['', '3-tier', '2-tier'], ['الاستخدام', 'مبانٍ كتير', 'مبنى واحد أو صغير'], ['التكلفة', 'أعلى', 'أقل']])],
        ['red', 'الـ Redundancy', L(['كل طبقة جهازين على الأقل، وكل access بيتوصل بالـ distribution بلينكين.', 'الـ `STP` أو الـ `EtherChannel` أو الـ routing بيمنعوا الـ loops.', 'الـ `HSRP` للـ gateway.']) +
          DRILL('مكتب صغير فيه 50 جهاز. تصميم 2-tier ولا 3-tier؟', '`2-tier`: مفيش داعي لطبقة core منفصلة.')],
      ],
      cards: [['الطبقات؟', 'Access, Distribution, Core'], ['الـ core بيعمل؟', 'نقل سريع بس'], ['Collapsed core؟', 'core و distribution مع بعض'], ['PoE بتكون في؟', 'الـ access']],
      quiz: [['الـ routing والـ ACLs في؟', ['الـ distribution', 'الـ access', 'الـ core'], 'نقطة التجميع.'], ['شبكة صغيرة؟', ['2-tier', '3-tier', 'من غير طبقات'], 'collapsed core.'], ['الـ core لازم؟', ['سريع من غير سياسات', 'فيه ACLs كتير', 'يوصّل المستخدمين'], 'تتعمل في الـ distribution.']],
    },
    {
      id: 'o-02', title: 'الدرس 132: Spine and Leaf', secs: [
        ['why', 'المشكلة', P('الـ data centers فيها traffic كتير **بين السيرفرات** (`east-west`) أكتر من الخارج للداخل (`north-south`). التصميم التقليدي 3-tier بيعمل bottleneck.')],
        ['design', 'التصميم', FIG(flow(['Spine 1 و Spine 2', 'كل Leaf متوصل بكل Spine', 'Leaf 1 ... Leaf N', 'السيرفرات']), '') +
          L(['كل `leaf` متوصل بـ**كل** `spine`.', 'مفيش leaf لـ leaf ولا spine لـ spine.', 'السيرفرات بتتوصّل بالـ leaf بس.'])],
        ['why2', 'المميزات', T([['الميزة', 'ليه'], ['`Predictable`', 'أي سيرفر لأي سيرفر: leaf → spine → leaf (2 hops)'], ['`Scalable`', 'محتاج سعة؟ زوّد spine. محتاج بورتات؟ زوّد leaf'], ['`No STP`', 'بيستخدم routing و `ECMP` يوزّع على كل الطرق'], ['`Low latency`', 'عدد hops ثابت']]) +
          DRILL('لو عايز بورتات أكتر للسيرفرات، تزوّد إيه؟', '`leaf` جديد وتوصّله بكل الـ spines.')],
      ],
      cards: [['east-west؟', 'traffic بين السيرفرات'], ['كل leaf متوصل بـ؟', 'كل spine'], ['السيرفر بيتوصل بـ؟', 'leaf'], ['عدد الـ hops؟', 'ثابت']],
      quiz: [['السيرفرات بتتوصل بـ؟', ['leaf', 'spine', 'الاتنين'], 'الـ spine للـ leaf بس.'], ['spine لـ spine؟', ['مفيش', 'موجود', 'اختياري'], 'مفيش وصلات بين نفس الطبقة.'], ['السعة؟', ['زوّد spine', 'زوّد server', 'زوّد VLAN'], 'scalable.']],
    },
    {
      id: 'o-03', title: 'الدرس 133: مقدمة في SDN', secs: [
        ['planes', 'التلات Planes', T([['الـ plane', 'بيعمل إيه', 'مثال'], ['`Data plane`', 'يبعت الـ packets فعليًا', 'الـ forwarding'], ['`Control plane`', 'يقرر الطريق', 'OSPF، STP'], ['`Management plane`', 'إدارة الجهاز', 'SSH، SNMP']]) +
          P('في الشبكة التقليدية كل جهاز عنده الـ control plane بتاعه.')],
        ['sdn', 'SDN', P('في `SDN` (`Software-Defined Networking`) الـ control plane بيتنقل لـ **controller مركزي**. الأجهزة تفضل تعمل forwarding بس.') +
          FIG(flow(['Applications', 'SDN Controller (Control plane)', 'Switches و Routers (Data plane)']), '')],
        ['api', 'الـ APIs', T([['الاتجاه', 'بين مين ومين', 'أمثلة'], ['`Northbound`', 'Applications ↔ Controller', 'REST API'], ['`Southbound`', 'Controller ↔ الأجهزة', 'OpenFlow، NETCONF، SNMP، CLI']]) +
          TIP('تفتكرها: الـ controller **فوقه** الـ applications (north)، وتحته **الأجهزة** (south).')],
        ['why', 'ليه SDN', L(['إدارة مركزية: غيّر السياسة مرة واحدة.', 'أتمتة بدل الـ CLI على كل جهاز.', 'رؤية كاملة للشبكة.']) +
          DRILL('الـ REST API بين الـ app والـ controller: northbound ولا southbound؟', '`northbound`.')],
      ],
      cards: [['SDN؟', 'control plane مركزي'], ['Northbound؟', 'applications للـ controller'], ['Southbound؟', 'controller للأجهزة'], ['Data plane؟', 'forwarding']],
      quiz: [['الـ controller بيمثّل؟', ['control plane', 'data plane', 'management plane'], 'القرار مركزي.'], ['OpenFlow؟', ['southbound', 'northbound', 'eastbound'], 'للأجهزة.'], ['REST API غالبًا؟', ['northbound', 'southbound', 'OSPF'], 'للتطبيقات.']],
    },
    {
      id: 'o-04', title: 'الدرس 134: OpenDaylight والـ Controllers', secs: [
        ['odl', 'OpenDaylight', P('`OpenDaylight` controller **مفتوح المصدر** من `Linux Foundation`. معماري، بيدعم بروتوكولات كتير (`OpenFlow`، `NETCONF`، `BGP`...) ومعاه `northbound REST API`.')],
        ['cisco', 'Controllers تانية', T([['الاسم', 'الاستخدام'], ['`Cisco DNA Center`', 'الـ campus: إدارة وأتمتة (SD-Access)'], ['`Cisco APIC`', 'الـ data center (ACI)'], ['`OpenDaylight`', 'مفتوح المصدر، قاعدة لحلول تانية']])],
        ['model', 'نموذج العمل', OL(['الـ app يطلب (بـ REST) مثلًا: «افتح traffic بين A و B».', 'الـ controller يحوّل الطلب لإعدادات.', 'يرسلها للأجهزة بـ southbound.']) +
          TIP('الـ OpenDaylight مش هو اللي بتشتغل عليه في CCNA غالبًا: المهم تفهم دور الـ controller.') +
          DRILL('مين controller الـ campus من Cisco؟', '`DNA Center`.')],
      ],
      cards: [['OpenDaylight؟', 'controller مفتوح المصدر'], ['DNA Center؟', 'controller الـ campus'], ['APIC؟', 'controller الـ data center']],
      quiz: [['OpenDaylight؟', ['open source', 'Cisco فقط', 'بروتوكول'], 'Linux Foundation.'], ['الـ campus Controller؟', ['DNA Center', 'APIC', 'NTP'], 'Cisco.'], ['الـ controller يرسل بـ؟', ['southbound API', 'northbound API', 'HTTP فقط'], 'للأجهزة.']],
    },
    {
      id: 'o-05', title: 'الدرس 135: Cisco SD-Access', secs: [
        ['what', 'الفكرة', P('`SD-Access` حل من Cisco للـ campus. بتحدد **سياسة** (مين يوصل لإيه) من مكان واحد، والشبكة تنفّذها أوتوماتيك. المركز هو `DNA Center`.')],
        ['fabric', 'الـ Fabric', T([['الجزء', 'ده إيه'], ['`Underlay`', 'الشبكة الفعلية (راوترات وسويتشات بـ IP)'], ['`Overlay`', 'شبكة افتراضية فوقها بـ `VXLAN`'], ['`Fabric edge`', 'سويتش الـ access'], ['`Control plane node`', 'يعرف مكان كل جهاز (`LISP`)'], ['`Border node`', 'بوابة للخارج']])],
        ['policy', 'السياسة', P('بدل ACLs معقّدة بالـ IP، الأجهزة بتتقسّم لـ **groups** (`SGT` من `TrustSec`) والسياسة بتقول «مجموعة A تكلّم B». لو الجهاز اتحرك، السياسة بتتبعه.') +
          TIP('الـ `intent-based networking`: تقول الهدف («الضيوف ما يوصلوش للسيرفرات») والنظام يترجمه لإعدادات.')],
      ],
      cards: [['SD-Access؟', 'حل campus من Cisco'], ['الـ controller؟', 'DNA Center'], ['Overlay بـ؟', 'VXLAN'], ['السياسة بتتبع؟', 'الـ group (SGT)']],
      quiz: [['Overlay بيستخدم؟', ['VXLAN', 'OSPF', 'STP'], 'نفق فوق الـ underlay.'], ['الـ controller؟', ['DNA Center', 'OpenDaylight', 'WLC'], 'Cisco.'], ['Underlay؟', ['الشبكة الفعلية', 'الشبكة الافتراضية', 'الـ cloud'], 'بالـ IP.']],
    },
    {
      id: 'o-06', title: 'الدرس 136: Data Models و Data Structures', secs: [
        ['why', 'ليه', P('عشان البرامج تتكلم مع الأجهزة لازم نتفق على **شكل الداتا**. الـ APIs بتتبادل داتا بصيغ ثابتة.')],
        ['formats', 'التلات صيغ', CODE('JSON:  {"name": "R1", "ports": ["g0/0", "g0/1"], "up": true}\n\nXML:   <device><name>R1</name><up>true</up></device>\n\nYAML:  name: R1\n       ports:\n         - g0/0\n         - g0/1') +
          T([['الصيغة', 'ملاحظة'], ['`JSON`', 'الأشهر في الـ REST، بسيط'], ['`XML`', 'tags، بيستخدمها `NETCONF`'], ['`YAML`', 'مقروء، بتستخدمه `Ansible`']])],
        ['json', 'مكونات JSON', T([['النوع', 'مثال'], ['`Key-value`', '`"name": "R1"`'], ['`Object`', '`{ ... }` مجموعة key-value'], ['`Array`', '`[ ... ]` قايمة'], ['القيم', 'string، number، `true/false`، `null`']]) +
          TIP('الـ string جوّا `"` والـ key كمان. والـ array بـ `[ ]` والـ object بـ `{ }`.')],
        ['yang', 'YANG', P('`YANG` لغة تصف **هيكل** الداتا (إيه اللي ممكن أضبطه على الجهاز وأنواعه). الـ data model ده زي «النموذج»، والداتا الفعلية بصيغة JSON أو XML.') +
          DRILL('`{"vlan": 10, "name": "Sales"}` ده object ولا array؟', '`object`: بين `{ }` وفيه key-value.')],
      ],
      cards: [['JSON؟', 'key-value بين { }'], ['array؟', '[ ]'], ['YAML؟', 'للـ Ansible'], ['YANG؟', 'يصف هيكل الداتا']],
      quiz: [['الـ array في JSON؟', ['[ ]', '{ }', '< >'], 'قايمة.'], ['NETCONF بيستخدم؟', ['XML', 'YAML', 'CSV'], 'بالـ YANG.'], ['YANG؟', ['data model', 'بروتوكول', 'OS'], 'يصف الهيكل.']],
    },
    {
      id: 'o-07', title: 'الدرس 137: مقدمة في REST API', secs: [
        ['what', 'الفكرة', P('الـ `REST API` بيخلّي برنامج يكلّم نظام (controller أو جهاز) عبر `HTTP`، وبيتبادلوا داتا بصيغة JSON.')],
        ['methods', 'الـ HTTP Methods', T([['الـ method', 'CRUD', 'بيعمل إيه'], ['`GET`', 'Read', 'اقرا'], ['`POST`', 'Create', 'اعمل جديد'], ['`PUT`', 'Update', 'استبدل كامل'], ['`PATCH`', 'Update', 'عدّل جزء'], ['`DELETE`', 'Delete', 'امسح']])],
        ['codes', 'أكواد الرد', T([['الكود', 'معناه'], ['`200`', 'تمام'], ['`201`', 'اتعمل'], ['`204`', 'تمام من غير محتوى'], ['`400`', 'طلب غلط'], ['`401`', 'مش مسجّل دخول'], ['`403`', 'مفيش صلاحية'], ['`404`', 'مش موجود'], ['`500`', 'عطل في السيرفر']]) +
          TIP('`2xx` نجاح، `4xx` غلطتك، `5xx` غلطة السيرفر.')],
        ['ex', 'مثال', CODE('GET https://controller/api/v1/devices\nAuthorization: Bearer <token>\n\n200 OK\n{ "devices": [ {"name": "R1"}, {"name": "R2"} ] }') +
          P('بيستخدم `URI` يحدد المورد، و **stateless**: كل طلب مستقل.') +
          DRILL('عايز تمسح VLAN: أنهي method؟', '`DELETE`.')],
      ],
      cards: [['CRUD؟', 'Create, Read, Update, Delete'], ['GET؟', 'اقرا'], ['POST؟', 'اعمل'], ['404؟', 'مش موجود']],
      quiz: [['إنشاء شيء جديد؟', ['POST', 'GET', 'DELETE'], 'Create.'], ['401؟', ['مش مسجّل', 'مش موجود', 'عطل سيرفر'], 'authentication.'], ['REST بيعتمد على؟', ['HTTP', 'SSH', 'SNMP'], 'JSON غالبًا.']],
    },
    {
      id: 'o-08', title: 'الدرس 138: Device Programmability', secs: [
        ['why', 'المشكلة', P('الـ CLI يدوي ويتكرر: نفس الأمر على 100 جهاز. الحل: نبرمج الأجهزة بـ APIs بدل ما نكتب CLI.')],
        ['proto', 'بروتوكولات الإدارة', T([['البروتوكول', 'بيشتغل على', 'الداتا'], ['`NETCONF`', 'SSH بورت 830', 'XML'], ['`RESTCONF`', 'HTTPS', 'JSON أو XML'], ['`gNMI`', 'gRPC', 'protobuf']]) +
          P('الاتنين بيستخدموا `YANG` models: وفيه عمليات `get` و `edit-config`.')],
        ['py', 'Python', CODE('import requests\nr = requests.get("https://r1/restconf/data/interfaces",\n                 headers={"Accept": "application/yang-data+json"},\n                 auth=("admin", "pass"), verify=False)\nprint(r.json())') +
          P('سكريبت بسيط يقرا الـ interfaces. نفس الفكرة بتتكرر على أي عدد من الأجهزة.')],
        ['tele', 'Telemetry', P('بدل ما تسأل الجهاز كل شوية (`SNMP polling`)، الجهاز **يدفع** البيانات للسيرفر باستمرار (`streaming telemetry`): أسرع وأدق.') +
          DRILL('الفرق بين NETCONF و RESTCONF؟', '`NETCONF` على SSH بـ XML. `RESTCONF` على HTTP بـ JSON أو XML.')],
      ],
      cards: [['NETCONF؟', 'SSH 830 و XML'], ['RESTCONF؟', 'HTTP و JSON/XML'], ['الاتنين بيستخدموا؟', 'YANG'], ['telemetry؟', 'الجهاز يدفع البيانات']],
      quiz: [['NETCONF بيستخدم؟', ['XML', 'JSON فقط', 'CSV'], 'على SSH.'], ['RESTCONF على؟', ['HTTPS', 'SSH', 'SNMP'], 'زي REST.'], ['streaming telemetry؟', ['الجهاز يبعت', 'السيرفر يسأل', 'يدوي'], 'push.']],
    },
    {
      id: 'o-09', title: 'الدرس 139: أدوات Configuration Management و Version Control', secs: [
        ['why', 'الفكرة', P('بدل ما تضبط كل جهاز بإيدك، تكتب الإعداد المطلوب في ملف والأداة تطبّقه على الكل: نتيجة **ثابتة ومتكررة**.')],
        ['tools', 'الأدوات', T([['الأداة', 'الأسلوب', 'اللغة', 'agent؟'], ['`Ansible`', 'Push', 'YAML (playbooks)', 'لأ (بيستخدم SSH)'], ['`Puppet`', 'Pull', 'manifests (DSL)', 'أيوه'], ['`Chef`', 'Pull', 'Ruby (recipes)', 'أيوه']]) +
          TIP('`Ansible` أبسط وأشهر في الشبكات، لأن الأجهزة مفيهاش مكان تثبّت عليه agent.')],
        ['git', 'Git', P('`Git` نظام **version control**: بيحفظ تاريخ كل تغيير في الملفات، فتقدر ترجع لأي نسخة وتشتغل مع فريق.') +
          T([['الأمر', 'بيعمل إيه'], ['`git init`', 'ابدأ repo جديد'], ['`git add`', 'جهّز التغيير'], ['`git commit`', 'احفظ نسخة'], ['`git branch`', 'فرع مستقل'], ['`git merge`', 'ادمج فرع'], ['`git push / pull`', 'ارفع / نزّل من السيرفر (GitHub)']]) +
          DRILL('ليه نخزّن الإعدادات في Git؟', 'عشان نعرف مين غيّر إيه وإمتى، ونقدر نرجع لنسخة قديمة لو حصل عطل.')],
      ],
      cards: [['Ansible؟', 'Push، YAML، من غير agent'], ['Puppet و Chef؟', 'Pull، بـ agent'], ['Git؟', 'version control'], ['commit؟', 'حفظ نسخة']],
      quiz: [['Ansible بيحتاج agent؟', ['لأ', 'أيوه', 'أحيانًا'], 'بيستخدم SSH.'], ['Pull معناها؟', ['الجهاز بيسحب الإعداد', 'السيرفر يدفع', 'يدوي'], 'Puppet و Chef.'], ['git commit؟', ['يحفظ نسخة', 'يرفع', 'يمسح'], 'محليًا.']],
    },
    {
      id: 'o-10', title: 'الدرس 140: مقدمة في Cloud Computing', secs: [
        ['what', 'الفكرة', P('الـ `cloud` يعني تستأجر موارد (سيرفرات وتخزين وشبكة) من مزوّد على الإنترنت وتدفع على قد استخدامك، بدل ما تشتري أجهزة.')],
        ['nist', 'الخمس خصائص (NIST)', L(['`On-demand self-service`: تطلب بنفسك فورًا.', '`Broad network access`: من أي مكان وأي جهاز.', '`Resource pooling`: موارد مشتركة بين العملاء.', '`Rapid elasticity`: تكبّر وتصغّر بسرعة.', '`Measured service`: تدفع حسب الاستخدام.'])],
        ['models', 'نماذج الخدمة', T([['النموذج', 'إنت بتدير', 'المزوّد بيدير', 'مثال'], ['`IaaS`', 'OS والتطبيقات', 'الأجهزة والـ virtualization', 'سيرفر افتراضي'], ['`PaaS`', 'التطبيق', 'كل اللي تحته', 'منصة تشغيل'], ['`SaaS`', 'ولا حاجة', 'كل حاجة', 'Gmail، Office 365']])],
        ['deploy', 'أنواع النشر', T([['النوع', 'الفكرة'], ['`Public`', 'مزوّد بيشاركها بين عملاء'], ['`Private`', 'لمنظمة واحدة'], ['`Hybrid`', 'مزيج public و private'], ['`Community`', 'مشتركة بين منظمات لها نفس الاحتياج']]) +
          DRILL('شركة تستخدم Gmail. ده IaaS ولا PaaS ولا SaaS؟', '`SaaS`: تطبيق جاهز.')],
      ],
      cards: [['IaaS؟', 'بنيّة (سيرفر افتراضي)'], ['PaaS؟', 'منصة'], ['SaaS؟', 'تطبيق جاهز'], ['Hybrid؟', 'public + private']],
      quiz: [['Gmail؟', ['SaaS', 'IaaS', 'PaaS'], 'تطبيق جاهز.'], ['Rapid elasticity؟', ['تكبّر وتصغّر بسرعة', 'تدفع بالاستخدام', 'من أي مكان'], 'مرونة الموارد.'], ['public cloud؟', ['مشتركة بين عملاء', 'لمنظمة واحدة', 'مزيج'], 'مزوّد.']],
    },
    {
      id: 'o-11', title: 'الدرس 141: Compute Virtualization: VMs و Containers', secs: [
        ['hyp', 'الـ Virtualization', P('بدل جهاز فعلي لكل سيرفر، جهاز واحد يشغّل **سيرفرات افتراضية** كتير. البرنامج اللي بيعمل ده اسمه `hypervisor`.') +
          T([['النوع', 'بيشتغل', 'مثال'], ['`Type 1`', 'مباشرة على الجهاز (bare metal)', 'ESXi، Hyper-V'], ['`Type 2`', 'فوق نظام تشغيل', 'VirtualBox، VMware Workstation']])],
        ['vm', 'VM', P('كل `VM` عندها `OS` كامل خاص بيها. معزولة جدًا، لكن تقيلة وبتاخد وقت تشغيل.')],
        ['cont', 'Containers', P('الـ `container` بيشارك **kernel** نظام التشغيل مع غيره، فهو خفيف وبيشتغل في ثواني. بيحزم التطبيق مع اللي يحتاجه بس. الأشهر: `Docker`، وللإدارة `Kubernetes`.') +
          T([['', 'VM', 'Container'], ['`OS`', 'كامل لكل VM', 'يشارك الـ kernel'], ['الحجم', 'GBs', 'MBs'], ['الإقلاع', 'دقايق', 'ثواني'], ['العزل', 'أقوى', 'أخف']])],
        ['lab', 'تمرين', DRILL('محتاج تشغّل 50 نسخة صغيرة من نفس التطبيق بسرعة. VM ولا container؟', '`container`: أخف وأسرع في الإقلاع.')],
      ],
      cards: [['hypervisor؟', 'يشغّل VMs'], ['Type 1؟', 'على الهاردوير مباشرة'], ['container بيشارك؟', 'الـ kernel'], ['Docker؟', 'containers']],
      quiz: [['الأخف؟', ['container', 'VM', 'الاتنين'], 'بيشارك الـ kernel.'], ['ESXi؟', ['Type 1', 'Type 2', 'container'], 'bare metal.'], ['VM ليها؟', ['OS كامل', 'kernel مشترك', 'مفيش OS'], 'معزولة.']],
    },
    {
      id: 'o-12', title: 'الدرس 142: الاتصال بالـ Cloud', secs: [
        ['why', 'المشكلة', P('الشركة محتاجة توصّل شبكتها بالـ cloud. فيه أكتر من طريقة، والاختيار على حسب الأمان والسرعة والتكلفة.')],
        ['ways', 'الطرق', T([['الطريقة', 'مميزات', 'عيوب'], ['`Internet` (عادي)', 'رخيص وسهل', 'مش مضمون ولا آمن'], ['`Internet VPN` (IPsec)', 'مشفّر ورخيص', 'سرعة الإنترنت متغيرة'], ['`Private WAN` (MPLS/Metro)', 'جودة مضمونة', 'غالي'], ['`Direct connection`', 'خط خاص للمزوّد: سرعة ثابتة وlatency قليل', 'الأغلى']]) +
          TIP('أمثلة الخط المباشر: `AWS Direct Connect` و `Azure ExpressRoute`.')],
        ['sdwan', 'SD-WAN', P('بيدير الفروع والـ cloud بسياسة مركزية، ويختار أحسن لينك (إنترنت أو MPLS) لكل تطبيق أوتوماتيك. فبيوفّر فلوس ويسرّع الوصول للـ cloud.')],
        ['sec', 'الأمان', L(['شفّر الـ traffic (IPsec).', 'الأمان في الـ cloud مسؤولية مشتركة بينك وبين المزوّد.', 'اتحكم في مين يوصل لأيه.']) +
          DRILL('عايز اتصال ثابت السرعة وlatency قليل بالـ cloud ومعاك ميزانية. الأنسب؟', '`Direct connection` (زي Direct Connect أو ExpressRoute).')],
      ],
      cards: [['Direct connection؟', 'خط خاص للـ cloud'], ['Internet VPN؟', 'IPsec فوق الإنترنت'], ['SD-WAN؟', 'يختار أحسن لينك'], ['الأمان؟', 'مسؤولية مشتركة']],
      quiz: [['الأرخص؟', ['Internet VPN', 'Direct connection', 'MPLS'], 'فوق الإنترنت.'], ['ExpressRoute؟', ['Direct connection', 'VPN', 'SD-WAN'], 'Azure.'], ['SD-WAN بيعمل؟', ['يختار أحسن لينك', 'يشفّر فقط', 'يعمل switch'], 'بسياسة مركزية.']],
    },
  ];
};
