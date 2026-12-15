// English text for content-exams-2.js (exams 11-17).
module.exports = () => ({
  'exam-11': {
    title: 'Exam 11: OSPF',
    q: `
What type of protocol is OSPF? | link-state | distance vector | path vector
The AD of OSPF | 110 | 120 | 90
The cost is calculated from | reference bandwidth / interface speed | the hop count | the delay only
Every area must connect to | area 0 | area 1 | area 255
A router with interfaces in area 0 and area 1 is called | ABR | ASBR | DR
The router ID is chosen in this order | manual, loopback, highest IP | lowest IP, loopback | MAC, then IP
The default Hello on Ethernet | 10 seconds | 30 seconds | 5 seconds
The default Dead interval | 40 seconds | 20 seconds | 120 seconds
The DR is chosen by | highest priority then highest router ID | lowest priority | the oldest router
priority = 0 means | the router does not take part in the election | it becomes DR | it becomes BDR
To check the neighbor state | show ip ospf neighbor | show ip route static | show cdp
passive-interface | stops Hellos but still advertises the network | shuts the interface | removes the network
default-information originate always | advertises a default even if you have none | deletes the default | stops OSPF
O IA in the table means | a route from another area | an external route | a static route
A neighbor stuck in ExStart is usually due to | a different MTU | the AD | the cost
To make Gigabit cost less than FastEthernet | auto-cost reference-bandwidth | ip ospf hello-interval | router-id`,
    task: 'R1 and R2 connect over 192.168.12.0/24 (R1 = .1, R2 = .2). Behind R1 is 10.1.1.0/24 on Gi0/1. Configure OSPF area 0 on both, make Gi0/1 on R1 passive, and give R1 the router ID 1.1.1.1.',
    answer: 'On R1: router ospf 1, router-id 1.1.1.1, network 192.168.12.0 0.0.0.255 area 0, network 10.1.1.0 0.0.0.255 area 0, passive-interface gigabitEthernet 0/1. On R2: router ospf 1, network 192.168.12.0 0.0.0.255 area 0. Then show ip ospf neighbor must show FULL.',
  },
  'exam-12': {
    title: 'Exam 12: Gateway Redundancy, DHCP and SNMP',
    q: `
The standard gateway redundancy protocol | VRRP | HSRP | GLBP
The default priority in HSRP | 100 | 1 | 255
The DHCP steps in order | Discover, Offer, Request, Acknowledge | Offer, Discover, Ack, Request | Request, Offer, Discover, Ack
DHCP ports | UDP 67 and 68 | TCP 67 and 68 | UDP 53
An APIPA address starts with | 169.254 | 192.168 | 172.16
To exclude addresses from the pool | ip dhcp excluded-address | ip dhcp pool | default-router
The DHCP server is on another network, the fix | ip helper-address | ip dhcp relay | ip route
A router takes its IP from the ISP | ip address dhcp | ip dhcp client | dhcp enable
An SNMP trap is | an alert from the device to the server | a read request | a change request
The SNMP agent port | UDP 161 | UDP 162 | TCP 23
The version with encryption | SNMPv3 | SNMPv2c | SNMPv1
A community string with ro allows | reading | writing | encryption
The MIB is | a database of values | a protocol | a cable type`,
    task: 'Configure R1 as the DHCP server for 192.168.10.0/24: exclude .1 to .10, the gateway is .1, the DNS is 8.8.8.8, and the pool name is LAN.',
    answer: 'ip dhcp excluded-address 192.168.10.1 192.168.10.10, then ip dhcp pool LAN, then network 192.168.10.0 255.255.255.0, then default-router 192.168.10.1, then dns-server 8.8.8.8. Verify with show ip dhcp binding.',
  },
  'exam-13': {
    title: 'Exam 13: NAT and QoS',
    q: `
The real internal address of a device is | inside local | inside global | outside local
The type that uses one public address for everyone | PAT | static NAT | dynamic NAT
The word that makes PAT | overload | pool | inside
To mark the interface facing the Internet | ip nat outside | ip nat inside | ip nat pool
To show the translations | show ip nat translations | show nat | show ip route
The ACL in dynamic NAT decides | who gets translated | the pool | the gateway
A measure that varies with congestion | jitter | bandwidth | MTU
The one-way delay limit for voice | 150 ms | 500 ms | 1 s
The DSCP value for voice | EF (46) | AF41 | 0
A Layer 2 QoS label | CoS | DSCP | TTL
In the excess traffic, policing | drops it | buffers it | encrypts it
Shaping is applied on | output | input | both
WRED drops first | the lower priority | the higher | voice
The trust boundary starts at | the switch closest to the source | the ISP | the server`,
    task: 'The inside network 192.168.1.0/24 is on Gi0/0 and the outside is Gi0/1, which has a public address. Configure PAT on R1.',
    answer: 'access-list 1 permit 192.168.1.0 0.0.0.255, then ip nat inside source list 1 interface gigabitEthernet 0/1 overload. On Gi0/0: ip nat inside. On Gi0/1: ip nat outside.',
  },
  'exam-14': {
    title: 'Exam 14: IPv6',
    q: `
The length of an IPv6 address | 128 bit | 64 bit | 32 bit
The short form of 2001:0db8:0000:0000:0000:0000:0000:0001 | 2001:db8::1 | 2001:db8:1 | 2001::db8::1
A link-local address starts with | FE80 | FC00 | 2000
The multicast for all routers | FF02::2 | FF02::1 | FF02::5
The IPv6 loopback | ::1 | ::0 | FE80::1
To turn on routing on the router | ipv6 unicast-routing | ip routing | ipv6 enable
The usual prefix for a LAN | /64 | /48 | /128
EUI-64 puts in the middle of the MAC | FFFE | FE80 | 0000
The solicited-node multicast starts with | FF02::1:FF | FF02::2 | FE80
The replacement for ARP in IPv6 | NDP | DHCPv6 | ICMP echo
The router announces the prefix with | RA | NS | NA
SLAAC needs | a router sending RA | a DHCP server | DNS
Four consecutive /64 networks summarize to | /62 | /60 | /63
The default route in IPv6 | ::/0 | 0.0.0.0/0 | ::1/128`,
    task: 'On R1 configure interface Gi0/0 with 2001:db8:acad:1::1/64, turn on IPv6 routing, and write a default route to 2001:db8:acad:12::2.',
    answer: 'ipv6 unicast-routing. interface g0/0, ipv6 address 2001:db8:acad:1::1/64, no shutdown. Then ipv6 route ::/0 2001:db8:acad:12::2.',
  },
  'exam-15': {
    title: 'Exam 15: Security Fundamentals',
    q: `
The wildcard for /24 | 0.0.0.255 | 255.255.255.0 | 0.0.0.0
The hidden last rule of any ACL | deny any | permit any | log
A standard ACL is placed | close to the destination | close to the source | in the core
To apply an ACL on an interface | ip access-group | access-class | ip acl
To protect the vty with an ACL | access-class | ip access-group | access-list
The default violation mode in port-security | shutdown | restrict | protect
Reopening an err-disabled port | shutdown then no shutdown | reload | clear mac
In DHCP snooping, the port facing the real server | trusted | untrusted | down
DAI compares ARP with | the DHCP snooping binding table | the MAC table | the routing table
The protocol that encrypts the whole packet | TACACS+ | RADIUS | LDAP
The Authenticator in 802.1X | the switch | the PC | the server
A stateful firewall allows | the reply to an outgoing request | everything | nothing
IPS versus IDS | IPS blocks | IDS blocks | the same
A VPN between two branches | site-to-site | remote access | GRE without IPsec`,
    task: 'Write an extended ACL named WEB that lets 192.168.1.0/24 reach 10.0.0.5 on ports 80 and 443 only, blocks the rest with log, and apply it in on Gi0/0.',
    answer: 'ip access-list extended WEB, permit tcp 192.168.1.0 0.0.0.255 host 10.0.0.5 eq 80, permit tcp 192.168.1.0 0.0.0.255 host 10.0.0.5 eq 443, deny ip any any log. interface g0/0 then ip access-group WEB in.',
  },
  'exam-16': {
    title: 'Exam 16: Network Management',
    q: `
CDP runs at | Layer 2 | Layer 3 | Layer 4
LLDP is a standard from | IEEE 802.1AB | Cisco | IETF RFC 1
To turn CDP off on the whole device | no cdp run | no cdp enable | cdp off
The NTP port | UDP 123 | TCP 123 | UDP 161
The most severe syslog level | 0 | 7 | 4
logging trap warnings sends | levels 0 to 4 | 4 to 7 | 4 only
The syslog port | UDP 514 | TCP 514 | UDP 123
Telnet sends the password | in plain text | encrypted | hashed
Before crypto key generate rsa you need | a hostname and ip domain-name | ip route | ospf
To block Telnet on the vty | transport input ssh | no telnet | login local
The startup-config is stored in | NVRAM | RAM | Flash
The IOS image is stored in | Flash | NVRAM | RAM
The normal config-register value | 0x2102 | 0x2142 | 0x0000
The value 0x2142 makes the router | ignore the startup-config | erase the IOS | shut down`,
    task: 'Turn on SSH on R1: the domain example.com, a 2048-bit key, a user admin with a secret password, and block Telnet on the vty.',
    answer: 'ip domain-name example.com, crypto key generate rsa modulus 2048, ip ssh version 2, username admin secret <password>. line vty 0 4, login local, transport input ssh.',
  },
  'exam-17': {
    title: 'Exam 17: Network Design, Automation and Cloud',
    q: `
The Access layer does | connects the users | the main routing | fast transport between buildings
Collapsed core means | core and distribution in one layer | access and core | no access layer
In spine-leaf a server connects to | a leaf | a spine | both
The control plane in SDN is | in a central controller | in every device | at the ISP
A REST API between an app and the controller | northbound | southbound | eastbound
The Cisco campus controller | DNA Center | APIC | OpenDaylight
An array in JSON | [ ] | { } | < >
NETCONF uses | XML over SSH | JSON over HTTP | YAML over TCP
To create a new resource in REST | POST | GET | DELETE
The code 404 means | not found | success | no permission
The tool that needs no agent | Ansible | Puppet | Chef
Gmail is a type of | SaaS | IaaS | PaaS
The lightest form of virtualization | container | VM | hypervisor
A direct line to the cloud, such as | Direct Connect | Internet VPN | Telnet`,
    task: 'Explain in two sentences the difference between a VM and a container, then say when you would use Ansible instead of Puppet. (Open question: answer in your own words.)',
    answer: 'A VM has a full OS and is heavy and isolated, while a container shares the kernel and is light and fast. Use Ansible when the devices have no agent and you want to push over SSH.',
  },
});
