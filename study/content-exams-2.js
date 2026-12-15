// Cumulative exams 11-17, one per new chapter. Same format as content-exams.js.
const q = s => s.trim().split('\n').map(l => { const [t, ...o] = l.split(' | '); return [t, o]; });
module.exports = [
  {
    id: 'exam-11', title: 'امتحان 11: OSPF', after: 'i-11', q: q(`
OSPF نوعه إيه؟ | link-state | distance vector | path vector
الـ AD بتاع OSPF | 110 | 120 | 90
الـ cost بيتحسب من | reference bandwidth ÷ سرعة الـ interface | عدد الـ hops | الـ delay بس
كل الـ areas لازم تتوصل بـ | area 0 | area 1 | area 255
راوتر interfaces في area 0 و area 1 اسمه | ABR | ASBR | DR
الـ router ID بيتختار بالترتيب | يدوي ثم loopback ثم أعلى IP | أقل IP ثم loopback | MAC ثم IP
الـ Hello الافتراضي على Ethernet | 10 ثواني | 30 ثانية | 5 ثواني
الـ Dead interval الافتراضي | 40 ثانية | 20 ثانية | 120 ثانية
الـ DR بيتختار بـ | أعلى priority ثم أعلى router ID | أقل priority | أقدم راوتر
priority = 0 معناها | الراوتر ما يشتركش في الانتخاب | يبقى DR | يبقى BDR
للتأكد إن الـ neighbors في الحالة الصح | show ip ospf neighbor | show ip route static | show cdp
passive-interface بيعمل | يوقف Hello ويفضل يعلن الشبكة | يقفل الـ interface | يحذف الشبكة
default-information originate always | ينشر default حتى لو مفيش عندك | يمسح الـ default | يوقف OSPF
O IA في الجدول معناها | route من area تانية | route خارجي | route static
neighbor عالق في ExStart غالبًا بسبب | MTU مختلف | AD | الـ cost
عشان Gigabit يبقى cost أقل من FastEthernet | auto-cost reference-bandwidth | ip ospf hello-interval | router-id`),
    task: 'R1 و R2 متوصلين بـ 192.168.12.0/24 (R1 = .1 و R2 = .2). ورا R1 شبكة 10.1.1.0/24 على Gi0/1. اضبط OSPF area 0 على الاتنين، وخلّي Gi0/1 على R1 passive، وخلّي R1 هو الـ router ID 1.1.1.1.',
    answer: 'على R1: router ospf 1، router-id 1.1.1.1، network 192.168.12.0 0.0.0.255 area 0، network 10.1.1.0 0.0.0.255 area 0، passive-interface gigabitEthernet 0/1. على R2: router ospf 1، network 192.168.12.0 0.0.0.255 area 0. بعدين show ip ospf neighbor لازم يظهر FULL.',
  },
  {
    id: 'exam-12', title: 'امتحان 12: Gateway Redundancy و DHCP و SNMP', after: 'j-08', q: q(`
البروتوكول المعياري للـ gateway redundancy | VRRP | HSRP | GLBP
الـ priority الافتراضي في HSRP | 100 | 1 | 255
خطوات DHCP بالترتيب | Discover, Offer, Request, Acknowledge | Offer, Discover, Ack, Request | Request, Offer, Discover, Ack
بورتات DHCP | UDP 67 و 68 | TCP 67 و 68 | UDP 53
عنوان APIPA يبدأ بـ | 169.254 | 192.168 | 172.16
لاستبعاد عناوين من التوزيع | ip dhcp excluded-address | ip dhcp pool | default-router
الـ DHCP server في شبكة تانية، الحل | ip helper-address | ip dhcp relay | ip route
راوتر ياخد IP من الـ ISP | ip address dhcp | ip dhcp client | dhcp enable
SNMP trap هي | تنبيه من الجهاز للسيرفر | طلب قراءة | طلب تغيير
بورت الـ SNMP agent | UDP 161 | UDP 162 | TCP 23
الإصدار اللي فيه تشفير | SNMPv3 | SNMPv2c | SNMPv1
community string بـ ro تسمح بـ | القراءة | الكتابة | التشفير
الـ MIB هي | قاعدة بيانات القيم | بروتوكول | نوع كابل`),
    task: 'اضبط R1 كـ DHCP server للشبكة 192.168.10.0/24: استبعد من .1 لـ .10، الـ gateway هو .1، الـ DNS هو 8.8.8.8، واسم الـ pool هو LAN.',
    answer: 'ip dhcp excluded-address 192.168.10.1 192.168.10.10 ثم ip dhcp pool LAN ثم network 192.168.10.0 255.255.255.0 ثم default-router 192.168.10.1 ثم dns-server 8.8.8.8. التأكد: show ip dhcp binding.',
  },
  {
    id: 'exam-13', title: 'امتحان 13: NAT و QoS', after: 'k-13', q: q(`
العنوان الداخلي الحقيقي للجهاز اسمه | inside local | inside global | outside local
النوع اللي بيستخدم عنوان عام واحد للكل | PAT | static NAT | dynamic NAT
الكلمة اللي تعمل PAT | overload | pool | inside
لتعليم الـ interface اللي ناحية الإنترنت | ip nat outside | ip nat inside | ip nat pool
لعرض الترجمات | show ip nat translations | show nat | show ip route
الـ ACL في dynamic NAT بيحدد | مين يترجم | الـ pool | الـ gateway
مقياس بيتغير مع زحمة الشبكة | jitter | bandwidth | MTU
حد الـ delay للصوت في اتجاه واحد | 150 ms | 500 ms | 1 s
قيمة DSCP للصوت | EF (46) | AF41 | 0
علامة QoS في Layer 2 | CoS | DSCP | TTL
الـ policing بيعمل في الزيادة | يحذفها | يخزّنها | يشفّرها
الـ shaping بيطبّق على | output | input | الاتنين
الـ WRED بيحذف الأول | الأولوية الأقل | الأعلى | الصوت
الـ trust boundary بتبدأ من | أقرب سويتش للمصدر | الـ ISP | الـ server`),
    task: 'الشبكة الداخلية 192.168.1.0/24 على Gi0/0 والخارجية Gi0/1 وعنوانها عام. اضبط PAT على R1.',
    answer: 'access-list 1 permit 192.168.1.0 0.0.0.255 ثم ip nat inside source list 1 interface gigabitEthernet 0/1 overload. على Gi0/0: ip nat inside. على Gi0/1: ip nat outside.',
  },
  {
    id: 'exam-14', title: 'امتحان 14: IPv6', after: 'l-12', q: q(`
طول عنوان IPv6 | 128 bit | 64 bit | 32 bit
اختصار 2001:0db8:0000:0000:0000:0000:0000:0001 | 2001:db8::1 | 2001:db8:1 | 2001::db8::1
الـ link-local يبدأ بـ | FE80 | FC00 | 2000
الـ multicast لكل الراوترات | FF02::2 | FF02::1 | FF02::5
الـ loopback في IPv6 | ::1 | ::0 | FE80::1
لتفعيل routing على الراوتر | ipv6 unicast-routing | ip routing | ipv6 enable
الـ prefix للـ LAN عادة | /64 | /48 | /128
الـ EUI-64 بيحط في نص الـ MAC | FFFE | FE80 | 0000
الـ solicited-node multicast بيبدأ بـ | FF02::1:FF | FF02::2 | FE80
بديل ARP في IPv6 | NDP | DHCPv6 | ICMP echo
الراوتر بيعلن الـ prefix بـ | RA | NS | NA
SLAAC بيحتاج | راوتر بيبعت RA | DHCP server | DNS
4 شبكات /64 متتالية بتتلخص | /62 | /60 | /63
الـ default route في IPv6 | ::/0 | 0.0.0.0/0 | ::1/128`),
    task: 'اضبط على R1 الـ interface Gi0/0 بعنوان 2001:db8:acad:1::1/64، وفعّل IPv6 routing، واكتب default route لـ 2001:db8:acad:12::2.',
    answer: 'ipv6 unicast-routing. interface g0/0، ipv6 address 2001:db8:acad:1::1/64، no shutdown. ثم ipv6 route ::/0 2001:db8:acad:12::2.',
  },
  {
    id: 'exam-15', title: 'امتحان 15: Security Fundamentals', after: 'm-14', q: q(`
الـ wildcard لـ /24 | 0.0.0.255 | 255.255.255.0 | 0.0.0.0
آخر قاعدة خفية في أي ACL | deny any | permit any | log
الـ standard ACL بيتحط | قريب من الـ destination | قريب من الـ source | في الـ core
لتطبيق ACL على interface | ip access-group | access-class | ip acl
لحماية الـ vty بـ ACL | access-class | ip access-group | access-list
الـ violation الافتراضي في port-security | shutdown | restrict | protect
فتح بورت err-disabled | shutdown ثم no shutdown | reload | clear mac
في DHCP snooping البورت اللي ناحية السيرفر الحقيقي | trusted | untrusted | down
الـ DAI بيقارن الـ ARP مع | DHCP snooping binding table | MAC table | routing table
البروتوكول اللي بيشفّر الـ packet كله | TACACS+ | RADIUS | LDAP
الـ Authenticator في 802.1X | السويتش | الـ PC | السيرفر
الـ stateful firewall بيسمح بـ | الرد على الطلب الخارج | كل حاجة | مفيش
IPS مقابل IDS | IPS بيمنع | IDS بيمنع | سواء
VPN بين فرعين | site-to-site | remote access | GRE بدون IPsec`),
    task: 'اكتب extended ACL اسمه WEB يسمح لشبكة 192.168.1.0/24 بالدخول على 10.0.0.5 بورت 80 و 443 بس، ويمنع الباقي مع log، وطبّقه in على Gi0/0.',
    answer: 'ip access-list extended WEB، permit tcp 192.168.1.0 0.0.0.255 host 10.0.0.5 eq 80، permit tcp 192.168.1.0 0.0.0.255 host 10.0.0.5 eq 443، deny ip any any log. interface g0/0 ثم ip access-group WEB in.',
  },
  {
    id: 'exam-16', title: 'امتحان 16: Network Management', after: 'n-10', q: q(`
CDP بيشتغل على | Layer 2 | Layer 3 | Layer 4
الـ LLDP معياري | IEEE 802.1AB | Cisco | IETF RFC 1
لإيقاف CDP على الجهاز كله | no cdp run | no cdp enable | cdp off
بورت NTP | UDP 123 | TCP 123 | UDP 161
أخطر مستوى syslog | 0 | 7 | 4
logging trap warnings بيبعت | مستوى 0 لـ 4 | 4 لـ 7 | 4 بس
بورت syslog | UDP 514 | TCP 514 | UDP 123
Telnet بيبعت الباسورد | بنص عادي | مشفّر | بـ hash
قبل crypto key generate rsa لازم | hostname و ip domain-name | ip route | ospf
لمنع Telnet على الـ vty | transport input ssh | no telnet | login local
الـ startup-config موجود في | NVRAM | RAM | Flash
الـ IOS image موجودة في | Flash | NVRAM | RAM
القيمة الطبيعية للـ config-register | 0x2102 | 0x2142 | 0x0000
0x2142 بيخلي الراوتر | يتجاهل startup-config | يمسح الـ IOS | يقفل`),
    task: 'فعّل SSH على R1: الدومين example.com، مفتاح 2048، يوزر admin بباسورد secret، ومنع Telnet على الـ vty.',
    answer: 'ip domain-name example.com، crypto key generate rsa modulus 2048، ip ssh version 2، username admin secret <password>. line vty 0 4، login local، transport input ssh.',
  },
  {
    id: 'exam-17', title: 'امتحان 17: Network Design و Automation و Cloud', after: 'o-12', q: q(`
الـ Access layer بيعمل | يوصّل المستخدمين | routing أساسي | نقل سريع بين المباني
الـ collapsed core يعني | core و distribution في طبقة | access و core | بدون access
في spine-leaf السيرفر بيتوصل بـ | leaf | spine | الاتنين
الـ control plane في SDN بيبقى | في controller مركزي | في كل جهاز | في الـ ISP
الـ REST API بين التطبيق والـ controller | northbound | southbound | eastbound
الـ controller للـ campus من Cisco | DNA Center | APIC | OpenDaylight
الـ array في JSON | [ ] | { } | < >
الـ NETCONF بيستخدم | XML على SSH | JSON على HTTP | YAML على TCP
لإنشاء مورد جديد بـ REST | POST | GET | DELETE
كود 404 معناه | مش موجود | نجاح | مفيش صلاحية
الأداة اللي مش بتحتاج agent | Ansible | Puppet | Chef
الـ Gmail نوع | SaaS | IaaS | PaaS
الأخف في الـ virtualization | container | VM | hypervisor
خط مباشر للـ cloud مثل | Direct Connect | Internet VPN | Telnet`),
    task: 'اشرح بجملتين الفرق بين الـ VM والـ container، وبعدين قول إمتى تستخدم Ansible بدل Puppet. (سؤال مفتوح: جاوب بكلامك).',
    answer: 'الـ VM ليها OS كامل وثقيلة ومعزولة، والـ container بيشارك الـ kernel وخفيف وسريع. Ansible لما الأجهزة مفيهاش agent وعايز push بـ SSH.',
  },
];
