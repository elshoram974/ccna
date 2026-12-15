// Unit 8: Network Management. Ten lessons.
module.exports = ({ P, TIP, L, OL, T, FIG, flow, CODE }) => {
  const DRILL = (question, answer) => P(`✏️ **جرّب:** ${question}`) + `<details><summary>الحل</summary>${P(answer)}</details>`;

  return [
    {
      id: 'n-01', title: 'الدرس 121: الـ CDP', secs: [
        ['what', 'يعني إيه CDP', P('`CDP` (`Cisco Discovery Protocol`) بروتوكول Cisco على **Layer 2**: كل جهاز بيعلن عن نفسه لجيرانه المباشرين، فتعرف مين متوصل بمين من غير ما تلف على الكابلات.') +
          L(['شغّال افتراضيًا على أجهزة Cisco.', 'بيبعت كل `60` ثانية، والـ hold `180`.', 'بيشتغل على Layer 2، فمش محتاج IP.'])],
        ['show', 'الأوامر', CODE('SW1# show cdp neighbors\nDevice ID  Local Intrfce  Holdtme  Capability  Platform   Port ID\nR1         Gig 0/1        150      R S I       ISR4331    Gig 0/0\n\nSW1# show cdp neighbors detail') +
          T([['العمود', 'معناه'], ['`Device ID`', 'اسم الجار'], ['`Local Intrfce`', 'البورت عندي'], ['`Port ID`', 'البورت عند الجار'], ['`Capability`', 'نوعه: R راوتر، S سويتش'], ['`Platform`', 'الموديل']]) +
          P('الـ `detail` بيظهر كمان الـ IP والـ IOS version.')],
        ['sec', 'الأمان', CODE('SW1(config)# no cdp run                 ! يقفل CDP على الجهاز كله\nSW1(config-if)# no cdp enable          ! على interface واحد') +
          TIP('CDP بيكشف معلومات عن الجهاز. اقفله على البورتات اللي ناحية الإنترنت أو المستخدمين.') +
          DRILL('عايز تعرف مين متوصل بالبورت `Gi0/1` وإيه الـ IP بتاعه.', '`show cdp neighbors detail`')],
      ],
      cards: [['CDP؟', 'اكتشاف الجيران، Cisco'], ['الطبقة؟', 'Layer 2'], ['الـ timers؟', '60 و 180'], ['إيقافه؟', 'no cdp run']],
      quiz: [['CDP بيشتغل على؟', ['Layer 2', 'Layer 3', 'Layer 4'], 'فمحتاجش IP.'], ['الـ IP للجار؟', ['show cdp neighbors detail', 'show cdp neighbors', 'show ip cdp'], 'detail.'], ['لإيقافه على interface؟', ['no cdp enable', 'no cdp run', 'cdp off'], 'run للجهاز كله.']],
    },
    {
      id: 'n-02', title: 'الدرس 122: الـ LLDP', secs: [
        ['what', 'الفكرة', P('`LLDP` (`Link Layer Discovery Protocol`) زي CDP لكن **معياري** (`IEEE 802.1AB`)، فبيشتغل مع أجهزة أي شركة.')],
        ['cmp', 'مقارنة', T([['', 'CDP', 'LLDP'], ['المصدر', 'Cisco', 'IEEE (معياري)'], ['الافتراضي على Cisco', 'شغّال', 'مقفول'], ['Hello', '60 ثانية', '30 ثانية'], ['Hold', '180', '120']])],
        ['cfg', 'الإعداد', CODE('SW1(config)# lldp run\nSW1(config)# interface g0/1\nSW1(config-if)# lldp transmit\nSW1(config-if)# lldp receive\n\nSW1# show lldp neighbors\nSW1# show lldp neighbors detail') +
          TIP('لازم تفتح LLDP على الطرفين، وإلا ما يظهرش. وتقدر تتحكم في الإرسال والاستقبال لكل interface.') +
          DRILL('عندك سويتش Cisco وسويتش HP. أنهي بروتوكول تستخدم؟', '`LLDP`، لأن CDP خاص بـ Cisco.')],
      ],
      cards: [['LLDP؟', 'اكتشاف جيران معياري'], ['الـ timers؟', '30 و 120'], ['تشغيله؟', 'lldp run'], ['عرض الجيران؟', 'show lldp neighbors']],
      quiz: [['LLDP مقابل CDP؟', ['LLDP معياري', 'LLDP Cisco', 'سواء'], 'IEEE 802.1AB.'], ['الافتراضي على Cisco؟', ['LLDP مقفول', 'LLDP شغّال', 'الاتنين مقفولين'], 'تفتحه بـ lldp run.'], ['مع جهاز HP؟', ['LLDP', 'CDP', 'VTP'], 'معياري.']],
    },
    {
      id: 'n-03', title: 'الدرس 123: الـ NTP', secs: [
        ['why', 'ليه الوقت مهم', P('الـ logs لازم تكون بوقت **صح ومتطابق** بين الأجهزة، وإلا مستحيل تربط الأحداث ببعض. وبعض الأمان (certificates و time-based ACL) بيعتمد على الساعة.')],
        ['strat', 'الـ Stratum', P('الـ `NTP` بيشتغل بمستويات:') + T([['Stratum', 'المصدر'], ['`0`', 'ساعة ذرية أو GPS'], ['`1`', 'سيرفر متوصل بـ stratum 0 مباشرة'], ['`2`', 'بياخد من stratum 1'], ['كل ما الرقم يزيد', 'الدقة تقل']]) +
          P('الـ NTP بيستخدم `UDP 123`.')],
        ['cfg', 'الإعداد', CODE('R1(config)# ntp server 192.168.1.10\nR1(config)# clock timezone EET 2\n\nR1# show ntp status\nR1# show ntp associations\nR1# show clock') +
          L(['`ntp server`: اسحب الوقت من السيرفر ده.', '`ntp master 3`: خلي الراوتر نفسه مصدر الوقت (لو مفيش سيرفر).', '`show ntp status`: `synchronized` يعني تمام.']) +
          TIP('لو الساعة غلط، الـ NTP ممكن ياخد وقت قبل ما يتزامن.')],
      ],
      cards: [['NTP بورت؟', 'UDP 123'], ['stratum 0؟', 'ساعة ذرية/GPS'], ['أمر السيرفر؟', 'ntp server'], ['التأكد؟', 'show ntp status']],
      quiz: [['الـ stratum الأقل؟', ['الأدق', 'الأقل دقة', 'مفيش فرق'], '0 هو المصدر.'], ['NTP بورت؟', ['UDP 123', 'TCP 123', 'UDP 161'], '123.'], ['ليه النتائج لازم متطابقة؟', ['ربط الـ logs', 'السرعة', 'الأمان بس'], 'تحقيق الأحداث.']],
    },
    {
      id: 'n-04', title: 'الدرس 124: Syslog', secs: [
        ['what', 'الفكرة', P('الجهاز بيطلّع رسائل عن اللي بيحصل: interface وقع، حد دخل. الـ `syslog` بيجمعهم ويبعتهم لسيرفر مركزي.')],
        ['levels', 'مستويات الخطورة (0-7)', T([['الرقم', 'الاسم', 'مثال'], ['0', 'Emergency', 'النظام مش شغّال'], ['1', 'Alert', 'لازم تتصرف فورًا'], ['2', 'Critical', 'حالة حرجة'], ['3', 'Error', 'خطأ'], ['4', 'Warning', 'تحذير'], ['5', 'Notification', 'حدث عادي مهم (interface up/down)'], ['6', 'Informational', 'معلومة'], ['7', 'Debugging', 'تفاصيل الـ debug']]) +
          TIP('تفتكرها: **E**very **A**wesome **C**isco **E**ngineer **W**ill **N**eed **I**ce cream **D**aily. وأقل رقم = أخطر.')],
        ['format', 'شكل الرسالة', CODE('%LINK-3-UPDOWN: Interface GigabitEthernet0/1, changed state to down\n  |    |    |\nfacility severity mnemonic') +
          P('الـ `%FACILITY-SEVERITY-MNEMONIC` ثم النص.')],
        ['cfg', 'الإعداد', CODE('R1(config)# service timestamps log datetime msec\nR1(config)# logging host 192.168.1.50\nR1(config)# logging trap warnings\nR1(config)# logging buffered 8192\n\nR1# show logging') +
          L(['`logging host`: سيرفر الـ syslog (`UDP 514`).', '`logging trap warnings`: ابعت من مستوى 4 وأقل (أخطر).', '`logging buffered`: احتفظ بنسخة في الـ RAM.', 'الـ console و vty (`terminal monitor`) هما كمان أماكن.']) +
          DRILL('`logging trap 3`: أنهي رسائل هتتبعت؟', 'مستوى 0 لـ 3: Emergency و Alert و Critical و Error.')],
      ],
      cards: [['مستويات syslog؟', '0 (الأخطر) لـ 7'], ['syslog بورت؟', 'UDP 514'], ['logging trap warnings؟', 'مستوى 4 وأقل'], ['شكل الرسالة؟', '%FACILITY-SEVERITY-MNEMONIC']],
      quiz: [['أخطر مستوى؟', ['0', '7', '4'], 'Emergency.'], ['logging trap 4 بيبعت؟', ['0 لـ 4', '4 لـ 7', '4 بس'], 'الأخطر منه كمان.'], ['بورت syslog؟', ['UDP 514', 'TCP 514', 'UDP 123'], '514.']],
    },
    {
      id: 'n-05', title: 'الدرس 125: Telnet', secs: [
        ['what', 'الفكرة', P('`Telnet` بيخليك تدخل على جهاز بعيد وتشغّل أوامر عليه. بيشتغل على `TCP 23`، و**كل حاجة بتتبعت بنص عادي** حتى الباسورد.') +
          TIP('بسبب كده في الواقع بنستخدم `SSH` بدله. Telnet للـ labs بس.')],
        ['server', 'تشغيل الـ Telnet Server', CODE('R1(config)# line vty 0 4\nR1(config-line)# password cisco\nR1(config-line)# login\nR1(config-line)# transport input telnet') +
          P('بدون `password` و `login` الجهاز يرفض الاتصال.')],
        ['client', 'الـ Client وإدارة الجلسات', CODE('R1# telnet 192.168.1.2\n(Ctrl+Shift+6 ثم x للرجوع من غير ما تقفل الجلسة)\nR1# show sessions\nR1# resume 1\nR1# disconnect 1') +
          T([['الأمر', 'بيعمل إيه'], ['`show sessions`', 'الجلسات المفتوحة'], ['`resume`', 'ارجع لجلسة'], ['`disconnect`', 'اقفل جلسة']]) +
          DRILL('إزاي تخرج من جلسة Telnet من غير ما تقفلها؟', '`Ctrl+Shift+6` وبعدين `x`.')],
      ],
      cards: [['Telnet بورت؟', 'TCP 23'], ['مشكلته؟', 'نص عادي من غير تشفير'], ['البديل؟', 'SSH'], ['تعليق جلسة؟', 'Ctrl+Shift+6 ثم x']],
      quiz: [['Telnet بيشفّر؟', ['لأ', 'أيوه', 'الباسورد بس'], 'نص عادي.'], ['بورت Telnet؟', ['TCP 23', 'TCP 22', 'UDP 23'], '23.'], ['لقفل جلسة؟', ['disconnect', 'resume', 'exit session'], 'بالرقم.']],
    },
    {
      id: 'n-06', title: 'الدرس 126: إعداد SSH', secs: [
        ['what', 'الفكرة', P('`SSH` بديل Telnet **مشفّر**، بيشتغل على `TCP 22`. محتاج الجهاز يكون عنده اسم ودومين ومفتاح RSA.')],
        ['cfg', 'الإعداد', CODE('R1(config)# hostname R1\nR1(config)# ip domain-name example.com\nR1(config)# crypto key generate rsa modulus 2048\nR1(config)# ip ssh version 2\nR1(config)# username admin secret MyPass1\nR1(config)# line vty 0 4\nR1(config-line)# login local\nR1(config-line)# transport input ssh') +
          OL(['اضبط `hostname` و `ip domain-name` (من غيرهم المفتاح مش هيتعمل).', 'اعمل المفتاح: `crypto key generate rsa`، و`2048` bit.', 'فعّل `version 2`.', 'اعمل user محلي.', 'على الـ vty: `login local` و `transport input ssh`.'])],
        ['verify', 'التأكد', CODE('R1# show ip ssh\nR1# show ssh') +
          TIP('الـ `transport input ssh` بيقفل Telnet على الـ vty، فمفيش اتصال غير مشفّر.') +
          DRILL('ليه لازم `ip domain-name` قبل الـ `crypto key`؟', 'اسم المفتاح بيتكوّن من الـ hostname والـ domain، فمن غير الدومين مش هيتولّد.')],
      ],
      cards: [['SSH بورت؟', 'TCP 22'], ['إزاي تعمل المفتاح؟', 'crypto key generate rsa'], ['تقفل Telnet؟', 'transport input ssh'], ['إصدار؟', 'ssh version 2']],
      quiz: [['قبل المفتاح؟', ['hostname و domain-name', 'ip route', 'ospf'], 'عشان اسمه.'], ['login local معناها؟', ['استخدم users المحلية', 'من غير باسورد', 'RADIUS'], 'username.'], ['transport input ssh؟', ['SSH بس', 'Telnet بس', 'الاتنين'], 'يقفل Telnet.']],
    },
    {
      id: 'n-07', title: 'الدرس 127: نظام ملفات Cisco IOS', secs: [
        ['mem', 'أنواع الذاكرة', T([['الذاكرة', 'فيها إيه', 'بتتمسح بعد الريستارت؟'], ['`RAM`', '`running-config` والـ tables', 'أيوه'], ['`NVRAM`', '`startup-config`', 'لأ'], ['`Flash`', 'صورة الـ IOS', 'لأ'], ['`ROM`', 'بدء التشغيل (ROMMON)', 'لأ']])],
        ['cmd', 'الأوامر', CODE('R1# show file systems\nR1# dir flash:\nR1# show flash:\nR1# copy running-config startup-config\nR1# copy running-config tftp:\nR1# copy tftp: flash:\nR1# verify /md5 flash:image.bin\nR1# delete flash:old-image.bin') +
          TIP('الأمر `copy source destination`: الأول **من**، التاني **إلى**.')],
        ['save', 'أهم حاجة', P('أي تغيير بتعمله بيتحفظ في `running-config` في الـ RAM. لو الجهاز اتعمله reload ومحفظتش، **كله بيروح**.') + CODE('R1# copy running-config startup-config') +
          DRILL('عايز تحفظ نسخة من الإعداد على سيرفر TFTP.', '`copy running-config tftp:` وبعدين تكتب عنوان السيرفر.')],
      ],
      cards: [['running-config في؟', 'RAM'], ['startup-config في؟', 'NVRAM'], ['IOS في؟', 'Flash'], ['حفظ الإعداد؟', 'copy run start']],
      quiz: [['أين الـ startup-config؟', ['NVRAM', 'RAM', 'Flash'], 'بيفضل بعد restart.'], ['copy tftp: flash: بيعمل؟', ['ينزّل ملف من السيرفر', 'يرفع للسيرفر', 'يمسح'], 'من ← إلى.'], ['verify /md5 بيتأكد من؟', ['سلامة الملف', 'السرعة', 'الـ IP'], 'checksum.']],
    },
    {
      id: 'n-08', title: 'الدرس 128: ترقية صورة IOS', secs: [
        ['plan', 'الخطة', OL(['احفظ نسخة من الإعداد.', 'تأكد إن في flash مساحة كفاية: `show flash:`.', 'انسخ الصورة الجديدة من TFTP لـ flash.', 'تأكد من الـ MD5.', 'قول للراوتر يبدأ منها.', 'اعمل reload وتأكد.'])],
        ['cmd', 'الأوامر', CODE('R1# copy running-config tftp:\nR1# show flash:\nR1# copy tftp: flash:\nAddress or name of remote host? 192.168.1.10\nSource filename? c2900-universalk9-new.bin\nR1# verify /md5 flash:c2900-universalk9-new.bin\nR1(config)# boot system flash:c2900-universalk9-new.bin\nR1# copy running-config startup-config\nR1# reload\nR1# show version')],
        ['safe', 'احتياطات', L(['متحذفش الصورة القديمة قبل ما تتأكد إن الجديدة شغّالة.', 'لو الـ MD5 مختلف، الملف تالف: نزّله تاني.', 'الـ `show version` بيظهر إصدار الـ IOS الشغّال حاليًا.']) +
          DRILL('إيه اللي يحصل لو نسيت `copy running-config startup-config` بعد `boot system`؟', 'بعد الـ reload الراوتر هيرجع للصورة القديمة، لأن الإعداد الجديد ما اتحفظش.')],
      ],
      cards: [['أمر نسخ الصورة؟', 'copy tftp: flash:'], ['اختيار الصورة؟', 'boot system flash:'], ['التأكد؟', 'verify /md5'], ['الإصدار الحالي؟', 'show version']],
      quiz: [['قبل الترقية؟', ['backup للإعداد', 'delete flash', 'reload'], 'احتياط.'], ['ما حفظتش بعد boot system؟', ['يرجع للقديمة', 'يشتغل الجديدة', 'يتجمّد'], 'الإعداد ضاع.'], ['verify /md5 مختلف؟', ['الملف تالف', 'تمام', 'السرعة بطيئة'], 'نزّله تاني.']],
    },
    {
      id: 'n-09', title: 'الدرس 129: الـ Configuration Register', secs: [
        ['what', 'الفكرة', P('الـ `config-register` رقم من 16 bit بيقول للراوتر **يبدأ إزاي**: يحمّل الـ IOS منين، ويستخدم الـ `startup-config` ولا لأ.')],
        ['vals', 'القيم المهمة', T([['القيمة', 'معناها'], ['`0x2102`', 'الطبيعي: يحمّل IOS من flash، ويقرا startup-config'], ['`0x2142`', 'يحمّل IOS لكن **يتجاهل startup-config** (للـ password recovery)'], ['`0x2101`', 'يبدأ من ROM/بدون IOS كامل']])],
        ['cmd', 'الأوامر', CODE('R1# show version\n...\nConfiguration register is 0x2102\n\nR1(config)# config-register 0x2102') +
          TIP('التغيير بيتطبق بعد `reload`. والـ 2102 في الآخر معناها الوضع العادي.') +
          DRILL('الراوتر بيبدأ من غير أي إعدادات بعد restart. أنهي register متوقع؟', '`0x2142`: بيتجاهل الـ startup-config.')],
      ],
      cards: [['الوضع الطبيعي؟', '0x2102'], ['يتجاهل startup؟', '0x2142'], ['أين تشوفه؟', 'show version'], ['بيتطبق؟', 'بعد reload']],
      quiz: [['0x2142 بيعمل؟', ['يتجاهل startup-config', 'يمسح الـ IOS', 'يقفل الراوتر'], 'للـ recovery.'], ['القيمة العادية؟', ['0x2102', '0x2142', '0x0000'], 'ده الافتراضي.'], ['لتغييره؟', ['config-register', 'boot-register', 'ip register'], 'في global config.']],
    },
    {
      id: 'n-10', title: 'الدرس 130: استرجاع باسورد الراوتر', secs: [
        ['idea', 'الفكرة', P('لو نسيت باسورد الـ enable، تقدر ترجعه لو عندك **وصول فعلي** للجهاز (كابل console). ده السبب إن الأجهزة لازم تتأمّن فعليًا.')],
        ['steps', 'الخطوات', OL(['وصّل بالـ console، واعمل reload.', 'أثناء الإقلاع اضغط **Break** عشان تدخل `ROMMON`.', 'اكتب `confreg 0x2142` وبعدين `reset`.', 'الراوتر هيبدأ من غير config، ردّ `no` على الـ setup.', 'اكتب `enable` (من غير باسورد) وبعدين `copy startup-config running-config`.', 'غيّر الباسورد.', 'اضبط `config-register 0x2102` وبعدين `copy run start`.'])],
        ['cmd', 'الأوامر', CODE('rommon 1 > confreg 0x2142\nrommon 2 > reset\n\nRouter> enable\nRouter# copy startup-config running-config\nR1# configure terminal\nR1(config)# enable secret NewPass1\nR1(config)# config-register 0x2102\nR1(config)# end\nR1# copy running-config startup-config') +
          TIP('لازم ترجّع `0x2102`، وإلا الراوتر هيتجاهل الإعداد في كل restart.')],
        ['sec', 'الأمان', P('أي حد عنده وصول فعلي ممكن يعمل كده. فالراوترات بتتحط في **غرف مقفولة**.') +
          DRILL('إيه أول حاجة تعملها بعد ما تدخل `enable` من غير باسورد؟', '`copy startup-config running-config` عشان ترجّع الإعداد قبل ما تغيّر الباسورد.')],
      ],
      cards: [['وضع الـ recovery؟', 'ROMMON'], ['الأمر؟', 'confreg 0x2142'], ['بعد التغيير؟', 'ارجّع 0x2102'], ['شرط؟', 'وصول فعلي']],
      quiz: [['الدخول لـ ROMMON؟', ['Break أثناء الإقلاع', 'reload عادي', 'telnet'], 'من الـ console.'], ['ليه copy startup running؟', ['نرجّع الإعداد', 'نمسحه', 'نحدّث IOS'], 'قبل ما نغيّر الباسورد.'], ['لو ما رجّعنا 0x2102؟', ['يتجاهل الإعداد كل مرة', 'مفيش مشكلة', 'ينهار'], 'بيبدأ فاضي.']],
    },
  ];
};
