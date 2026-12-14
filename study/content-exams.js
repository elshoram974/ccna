// Cumulative exams. Each question: [text, [right, wrong, wrong]]; order is shuffled in the browser.
const q = s => s.trim().split('\n').map(l => { const [t, ...o] = l.split(' | '); return [t, o]; });
module.exports = [
  {
    id: 'exam-1', title: 'امتحان 1: الدروس 1 لـ 3', after: '03-1', q: q(`
OSI فيه كام طبقة؟ | 7 | 4 | 5
الـ Switch في طبقة؟ | 2 | 3 | 1
TCP و UDP في طبقة؟ | 4 | 3 | 7
ترتيب التغليف وإنت بتبعت | Segment, Packet, Frame, Bits | Frame, Packet, Segment, Bits | Packet, Segment, Frame, Bits
PDU طبقة 3 | Packet | Frame | Segment
طبقة التشفير والضغط | Presentation | Session | Transport
طول IPv4 | 32 bit | 48 bit | 128 bit
11000000 بالعشري | 192 | 128 | 224
172 مكتوبة Binary | 10101100 | 11001010 | 10110100
10.200.3.4 من Class | A | B | C
أنهي عنوان Private؟ | 192.168.50.1 | 192.169.1.1 | 172.40.1.1
Broadcast الشبكة 10.0.0.0/8 | 10.255.255.255 | 10.0.0.255 | 255.0.0.0
127.0.0.1 | Loopback | Broadcast | Multicast
أقل طول IPv4 header | 20 byte | 8 byte | 60 byte
TTL وصل 0 | الراوتر يرمي الحزمة ويبعت ICMP | الحزمة ترجع تتبعت | يتجدد
Protocol = 6 | TCP | UDP | ICMP
DF متفعل والحزمة أكبر من MTU | تترمي ويرجع ICMP | تتقسم | تتضغط
أجزاء نفس الحزمة ليها نفس | Identification | TTL | Checksum
اللي بيتغير في كل hop | MAC | IP المصدر | البيانات`),
    task: 'العنوان 192.168.10.77 بـ mask 255.255.255.0: اكتب الـ Class، ونوعه، و Network، و Broadcast، وأول وآخر جهاز، وآخر octet بالـ Binary.',
    answer: 'Class C، Private، Network 192.168.10.0، Broadcast 192.168.10.255، أول 192.168.10.1، آخر 192.168.10.254، 77 = 01001101.',
  },
  {
    id: 'exam-2', title: 'امتحان 2: الدروس 4 لـ 6', after: '06-1', q: q(`
ARP بيحوّل | IP لـ MAC | MAC لـ Port | اسم لـ IP
ARP Request | Broadcast | Unicast | Multicast
ARP Reply Opcode | 2 | 1 | 0
أمر جدول ARP في Windows | arp -a | ipconfig /arp | show arp -w
لو الوجهة برا الشبكة، ARP على | Default gateway | الوجهة نفسها | DNS
ARP بيعدي Router؟ | لأ | أيوه | لو Broadcast
UDP header | 8 byte | 20 byte | 4 byte
أنهي من خصائص UDP | من غير اتصال | ترتيب مضمون | إعادة إرسال
مكالمة صوت | UDP | TCP | ARP
ترتيب الـ handshake | SYN, SYN-ACK, ACK | ACK, SYN, FIN | SYN, ACK, SYN-ACK
SYN برقم 100، الرد ACK | 101 | 100 | 200
بعت 500 byte من SEQ 1000، الـ ACK | 1500 | 1001 | 500
حقل Flow control | Window | TTL | Urgent pointer
إنهاء طبيعي | FIN | RST | PSH
قطع فوري | RST | FIN | URG
أقل TCP header | 20 byte | 8 byte | 32 byte
Sequence number حجمه | 32 bit | 16 bit | 8 bit
Data Offset بيقول | طول الـ header | طول الملف | رقم الـ port
Telnet port | 23 | 22 | 80`),
    task: 'H1 عايز يفتح موقع برا شبكته وجدول ARP فاضي. اكتب بالترتيب أول 5 رسايل تقريبًا (سيب DNS).',
    answer: 'ARP Request للـ gateway (broadcast)، ARP Reply من الراوتر، TCP SYN، SYN-ACK، ACK. وبعدها طلب HTTP.',
  },
  {
    id: 'exam-3', title: 'امتحان 3: الدروس 7 لـ 9', after: '09-3', q: q(`
أقصى window من غير scaling | 65535 | 1460 | 8388480
Slow Start في الأول بيكبر | أسي | خطي | ثابت
بعد الفقد الـ window | ترجع segment واحد | تتضاعف | تبقى صفر للأبد
RED بيرمي | حزم عشوائية بدري | كل الجديد لما الطابور يتملي | حزم UDP بس
المستقبل مش ملاحق خالص | Window = 0 | RST | TTL = 0
ليه UDP ممكن يجوّع TCP | UDP مبيبطأش | UDP أأمن | TCP أقدم
Ping بيستخدم Type | 8 و 0 | 3 و 5 | 11 و 3
Traceroute بيعتمد على | TTL و Time Exceeded | ARP | Window
Host unreachable | Type 3 Code 1 | Type 3 Code 0 | Type 11 Code 1
ACL منعت الترافيك | Type 3 Code 13 | Type 5 Code 1 | Type 8
ICMP Redirect | Type 5 | Type 3 | Type 0
tracert في Windows يبعت | ICMP Echo | TCP SYN | ARP
DNS port | 53 | 80 | 25
الاستعلام العادي | UDP | TCP | ICMP
سجل IPv6 | AAAA | A | MX
IP لاسم | PTR | CNAME | NS
اسم مستعار | CNAME | SOA | TXT
FQDN بينتهي بـ | نقطة | شرطة | com/
يمسح DNS cache | ipconfig /flushdns | ipconfig /release | arp -d`),
    task: 'مستخدم يقول المواقع مش بتفتح. ping 8.8.8.8 ناجح. اكتب المشكلة غالبًا فين وخطوتين للتأكد والحل.',
    answer: 'DNS. جرّب ping google.com أو nslookup، شوف ipconfig /all، اعمل ipconfig /flushdns أو غيّر DNS لـ 8.8.8.8 / 1.1.1.1.',
  },
  {
    id: 'exam-4', title: 'امتحان 4: الدروس 10 و 11', after: '11-3', q: q(`
سرعة الكونسول | 9600 | 115200 دايمًا | 1200
Prompt الـ global config | Switch(config)# | Switch# | Switch>
أمر دخول config | configure terminal | enable | line config
running-config في | RAM | NVRAM | Flash
startup-config في | NVRAM | RAM | ROM
صورة IOS في | Flash | RAM | NVRAM
أمر الحفظ | copy running-config startup-config | copy startup-config running-config | reload
VLANs متخزنة في | vlan.dat | startup-config | ROM
يوقف ping معلق | Ctrl+Shift+6 | Ctrl+A | Ctrl+E
show من جوه config | do show | run show | ! show
باسورد مستخدمين على الكونسول | login local | login | password local
أضعف نوع | Type 7 | Type 8 | Type 9
الأقوى | Type 9 | Type 5 | Type 7
secret و password موجودين | secret يشتغل | password يشتغل | الاتنين مطلوبين
SSH port | 22 | 23 | 443
يمنع Telnet | transport input ssh | no login | service password-encryption
TACACS+ | TCP 49 | UDP 1812 | TCP 23
RADIUS بيشفر | الباسورد بس | الحزمة كلها | ولا حاجة
AAA آخر A | Accounting | Access | Address`),
    task: 'اكتب أوامر switch جديد: hostname SW1، enable secret، مستخدم admin، console بـ login local، VTY بـ SSH بس، واحفظ. جرّبها في Packet Tracer.',
    answer: 'enable > configure terminal > hostname SW1 > enable secret X > username admin secret Y > ip domain-name lab.local > crypto key generate rsa modulus 2048 > ip ssh version 2 > line console 0 > login local > line vty 0 15 > transport input ssh > login local > end > copy running-config startup-config',
  },
];

module.exports.push({
  id: 'exam-5', title: 'امتحان 5: Network Access (LAN)', after: 'u3-08b', q: q(`
أقصى طول UTP | 100 متر | 500 متر | 10 متر
Switch مع Switch من غير auto-MDIX | Crossover | Straight-through | Rollover
معيار PoE الأول | 802.3af | 802.3z | 802.11n
CSMA/CD لازم مع | Half duplex | Full duplex | Fiber بس
طول MAC | 48 bit | 32 bit | 128 bit
أول 24 bit في MAC | OUI | TTL | FCS
Switch بـ 12 جهاز، collision domains | 12 | 1 | 2
مين بيقسم broadcast domain | Router | Hub | Repeater
السويتش بيتعلم من | Source MAC | Destination MAC | Source IP
وجهة unicast مجهولة | Flood | Drop | ARP
aging time الافتراضي | 300 ثانية | 30 ثانية | 4 ساعات
PoE+ من الـ PSE | 30 W | 15.4 W | 99 W
PoE injector نوعه | Midspan | Endspan | SFP
خطوط full mesh لـ 8 | 28 | 56 | 16
down/down يدل على | طبقة 1 | طبقة 3 | DNS
err-disabled بسبب port security، الإرجاع | shutdown ثم no shutdown | reload بس | clear arp
violation mode الافتراضي | shutdown | protect | restrict
late collisions غالبًا | duplex mismatch | IP مكرر | DNS`),
  task: 'شركة: 2 switches متوصلين ببعض، على كل واحد 5 أجهزة، وراوتر متوصل بواحد منهم. من غير VLANs: كام collision domain وكام broadcast domain (اعتبر جنب الراوتر التاني مش متوصل)؟',
  answer: 'Collision: 5 + 5 أجهزة + 1 الخط بين السويتشين + 1 خط الراوتر = 12. Broadcast: 1.',
});

module.exports.push({
  id: 'exam-6', title: 'امتحان 6: VLANs و Trunks', after: 'v-11', q: q(`
VLAN هي | broadcast domain | collision domain | routing protocol
الـ VLANs متخزنة في | vlan.dat | startup-config | ROM
VLAN الافتراضية | 1 | 10 | 4094
VTP client | ميقدرش يعمل VLAN | يعمل VLAN محلي | مبيتزامنش
أخطر حاجة في VTP | revision أعلى يمسح الـ VLANs | يبطّأ الشبكة | يقفل الـ ports
transparent | يمرر الإعلانات ومايتزامنش | يرمي الإعلانات | يمسح VLANs
802.1Q | يضيف tag | يشفر الفريم | يعمل NAT
dynamic auto مع dynamic auto | access | trunk | error
dynamic desirable مع auto | trunk | access | مقفول
يقفل DTP على trunk | switchport nonegotiate | switchport mode trunk | no vtp
native VLAN | من غير tag | مشفرة | للصوت بس
voice VLAN | switchport voice vlan 101 | switchport mode voice | vtp voice
PAgP | خاص بـ Cisco | معيار IEEE | manual
LACP passive مع passive | مفيش channel | channel شغال | trunk
تعديلات الـ channel على | Port-channel | كل port لوحده | VLAN 1
قبل L3 channel | no switchport | switchport mode trunk | vtp off
(SU) معناها | Layer2 وشغال | suspended | Layer3 واقف
trunk شغال و VLAN مش معدية | allowed VLANs | duplex | DNS`),
  task: 'سويتشين. اعمل VLAN 10 و 20، وقسّم ports، واعمل LACP بلينكين بينهم trunk مسموح فيه 10 و 20 بس، و native 99. جرّبها في Packet Tracer.',
  answer: 'vlan 10 > vlan 20 > vlan 99 > interface fa0/1 > switchport mode access > switchport access vlan 10 > interface range gi0/1 - 2 > channel-group 1 mode active > interface port-channel 1 > switchport trunk encapsulation dot1q (لو الموديل محتاجها) > switchport mode trunk > switchport trunk native vlan 99 > switchport trunk allowed vlan 10,20',
});

module.exports.push({
  id: 'exam-7', title: 'امتحان 7: Spanning-Tree', after: 's-09', q: q(`
spanning-tree بيمنع | loops في طبقة 2 | loops في الـ routing | تكرار IP
فريم Ethernet مفيهوش | TTL | Source MAC | FCS
Bridge ID | Priority + MAC | IP + MAC | Port + VLAN
الـ root هو | أقل Bridge ID | أعلى Bridge ID | أكبر سويتش
Priority الافتراضية | 32768 | 4096 | 128
priority VLAN 20 الافتراضية الظاهرة | 32788 | 32768 | 20
مضاعفات الـ priority | 4096 | 1024 | 1000
root primary بيحط غالبًا | 24576 | 28672 | 0
Cost بتاع 100 Mbit | 19 | 4 | 100
Cost بتاع 1 Gbit | 4 | 19 | 1
تكلفة طريق 1G ثم 10M | 104 | 23 | 14
port بيتعلم MAC ومبيعديش بيانات | learning | listening | blocking
من blocking لـ forwarding أقصى وقت | 50 ثانية | 30 ثانية | 15 ثانية
Hello time | 2 ثانية | 15 ثانية | 20 ثانية
PVST معناها | شجرة لكل VLAN | شجرة واحدة للكل | شجرة لكل port
PortFast على | ports الأجهزة | اللينكات بين السويتشات | ports الـ root
RSTP بيجمع blocking و listening في | discarding | learning | disabled
احتياطي الـ root port في RSTP | alternate | backup | designated
أمر RSTP | spanning-tree mode rapid-pvst | spanning-tree rstp enable | vtp mode rapid
BPDU Guard لما يستقبل BPDU | err-disabled | forwarding | listening`),
  task: '3 سويتشات في مثلث بلينكات Gigabit. الـ MAC: SW1 = 00aa، SW2 = 00bb، SW3 = 00cc. اكتب root و port roles من غير تعديل، وبعدين الأوامر اللي تخلي SW3 هو root لـ VLAN 1 و SW2 البديل، وتشغّل RSTP و PortFast مع BPDU Guard.',
  answer: 'من غير تعديل: SW1 root (ports بتاعته designated)، SW2 و SW3 الـ root port ناحية SW1، لينك SW2–SW3: SW2 designated و SW3 alternate. الأوامر: SW3: spanning-tree vlan 1 root primary > SW2: spanning-tree vlan 1 root secondary > على التلاتة: spanning-tree mode rapid-pvst > spanning-tree portfast default > spanning-tree portfast bpduguard default',
});

module.exports.push({
  id: 'exam-8', title: 'امتحان 8: Wireless', after: 'w-12', q: q(`
Wi-Fi بيستخدم | CSMA/CA | CSMA/CD | Token passing
قنوات 2.4 غير المتداخلة | 1 و 6 و 11 | 1 و 2 و 3 | 2 و 7 و 12
أقصى سرعة 802.11b | 11 Mbit | 54 Mbit | 600 Mbit
معيار Wi-Fi من IEEE | 802.11 | 802.3 | 802.1Q
BSSID هو | MAC راديو الـ AP | اسم الشبكة | IP الـ AP
شبكة ad hoc | IBSS | BSS | ESS
كذا AP بنفس SSID | ESS | IBSS | BSA
في split-MAC التشفير في | AP | WLC | RADIUS
CAPWAP control port | UDP 5246 | TCP 443 | UDP 67
lightweight AP يتوصل بـ | access port | trunk port | console
وضع AP لفرع بعيد | FlexConnect | Local | Sniffer
أقصى APs لـ Embedded WLC | 200 | 6000 | 100
الـ supplicant هو | جهاز المستخدم | RADIUS | الـ WLC
شهادة على السيرفر والأجهزة | EAP-TLS | PEAP | LEAP
WPA2 بيشفر بـ | AES-CCMP | RC4 | DES
TKIP مبني على | RC4 | AES | 3DES
WPA3 Personal authentication | SAE | open | WEP shared key
MIC وظيفته | يكشف التعديل | يشفر | يوزع IP
إخفاء SSID | مش حماية حقيقية | أقوى حماية | بيشفر البيانات
dynamic interface على WLC | يربط WLAN بـ VLAN | للدخول بـ SSH | يوصل الـ APs`),
  task: 'شركة عايزة شبكتين: Staff على VLAN 20 و Guest على VLAN 30، وWLC واحد IP 192.168.10.100 على VLAN 10. حدد: نوع port السويتش للـ WLC وللـ AP، وكام SSID وكام dynamic interface، ونوع الأمان المناسب لكل شبكة.',
  answer: 'port الـ WLC: trunk فيه 10 و 20 و 30. port الـ AP: access في VLAN 10 مع portfast. 2 SSID و 2 dynamic interface (20 و 30). Staff: WPA2 أو WPA3 Enterprise (802.1X + RADIUS). Guest: PSK أو open مع web authentication، على VLAN محدودة.',
});

module.exports.push({
  id: 'exam-9', title: 'امتحان 9: Routing و WAN و Subnetting', after: 'g-13', q: q(`
الراوتر بيقرر بـ | destination IP | destination MAC | source MAC
port الراوتر الافتراضي | shutdown | شغال | access
clock rate على | DCE | DTE | السويتش
T1 | 1.544 Mbps | 2.048 Mbps | 64 kbps
E-LAN | full mesh | point-to-point | hub and spoke
11001000 = | 200 | 196 | 208
0x2F = | 47 | 31 | 215
/27 | 255.255.255.224 | 255.255.255.240 | 255.255.255.192
أجهزة /28 | 14 | 16 | 30
شبكة 192.168.5.77/28 | 192.168.5.64 | 192.168.5.72 | 192.168.5.76
broadcast لـ 10.1.1.0/30 | 10.1.1.3 | 10.1.1.4 | 10.1.1.2
شبكة 172.16.45.14/20 | 172.16.32.0 | 172.16.40.0 | 172.16.48.0
100 جهاز أصغر mask | /25 | /26 | /24
أول خطوة في VLSM | أكبر شبكة | أصغر شبكة | لينكات الراوترات
ملخص 10.0.0.0/24 لـ 10.0.3.0/24 | 10.0.0.0/22 | 10.0.0.0/23 | 10.0.0.0/21
wildcard /27 | 0.0.0.31 | 0.0.0.32 | 0.0.0.224
12 subnet من Class A محتاجين | 4 bits | 3 bits | 12 bits
أول جهاز في 192.168.1.128/26 | 192.168.1.129 | 192.168.1.128 | 192.168.1.130`),
  task: 'عندك 192.168.10.0/24. المطلوب بـ VLSM: قسم Sales فيه 60 جهاز، و IT فيه 28، و HR فيه 12، ولينك بين راوترين. اكتب لكل واحدة: network و mask وأول وآخر جهاز و broadcast.',
  answer: 'Sales: 192.168.10.0/26، من .1 لـ .62، bc .63. IT: 192.168.10.64/27، من .65 لـ .94، bc .95. HR: 192.168.10.96/28، من .97 لـ .110، bc .111. اللينك: 192.168.10.112/30، .113 و .114، bc .115.',
});

module.exports.push({
  id: 'exam-10', title: 'امتحان 10: Routing', after: 'h-09', q: q(`
هدف برة الشبكة: الجهاز يعمل ARP لـ | default gateway | الهدف | DNS
أمر static route صح | ip route 10.2.0.0 255.255.0.0 10.1.1.2 | route ip 10.2.0.0 10.1.1.2 | ip route 10.1.1.2 10.2.0.0
default route | 0.0.0.0 0.0.0.0 | 255.255.255.255 0.0.0.0 | 0.0.0.0 255.255.255.255
راوتر من غير route للهدف | يرمي | يعمل flood | يعمل ARP للهدف
أدق route | أطول prefix | أقدم route | أقل رقم IP
AD static | 1 | 0 | 90
AD OSPF | 110 | 90 | 120
AD EIGRP | 90 | 110 | 1
floating static احتياطي لـ OSPF | AD 115 | AD 1 | AD 100
بيتغير في كل hop | MAC addresses | destination IP | source IP
الراوتر بينقص | TTL | FCS | port number
L route | /32 لعنوان الراوتر | شبكة متوصلة | route من LDP
router on a stick محتاج | trunk | access port | routed port على السويتش
أمر sub-interface | encapsulation dot1Q 10 | switchport access vlan 10 | vlan 10 native
تشغيل routing على L3 switch | ip routing | no switchport | router on
routed port | no switchport | switchport mode trunk | interface vlan
SVI up محتاجة | port شغال في الـ VLAN | كابل serial | default route
traceroute بيستخدم | TTL | TOS | checksum
tracert في Windows | ICMP | UDP | TCP
عيب summarization | sub-optimal routing | جدول أكبر | bandwidth أكتر`),
  task: 'R1 و R2 متوصلين بـ 192.168.12.0/24 (R1 = .1 و R2 = .2). ورا R1 شبكة 192.168.1.0/24، وورا R2 شبكة 192.168.2.0/24. اكتب الـ static routes على الراوترين. وبعدين اكتب على R1 طريق احتياطي لـ 192.168.2.0/24 عن طريق 192.168.13.3 بحيث يشتغل بس لو الأساسي وقع.',
  answer: 'على R1: ip route 192.168.2.0 255.255.255.0 192.168.12.2. على R2: ip route 192.168.1.0 255.255.255.0 192.168.12.1. الاحتياطي على R1: ip route 192.168.2.0 255.255.255.0 192.168.13.3 2 (أي AD أكبر من 1، لأن الأساسي static).',
});
