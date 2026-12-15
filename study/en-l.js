// English text for content-l.js (IPv6). Keyed by page id and section id.
module.exports = ({ P, TIP, L, OL, T, FIG, flow, CODE }) => {
  const DRILL = (question, answer) => P(`✏️ **Try it:** ${question}`) + `<details><summary>Answer</summary>${P(answer)}</details>`;

  return {
    'l-01': {
      title: 'Lesson 95: Introduction to IPv6',
      secs: {
        why: ['Why IPv6', P('An `IPv4` address is 32 bits, about 4 billion addresses, and they ran out. An `IPv6` address is **128 bits**: so large that every device in the world can have its own public address without `NAT`.') +
          T([['', 'IPv4', 'IPv6'], ['Length', '32 bit', '128 bit'], ['Looks like', '`192.168.1.1`', '`2001:db8::1`'], ['Written in', 'decimal', 'hex, 8 groups separated by `:`'], ['Broadcast', 'yes', 'none (multicast instead)']])],
        look: ['What it looks like', CODE('2001:0db8:0000:0000:0000:0000:0000:0001\n^^^^ ^^^^ ^^^^ ^^^^ ^^^^ ^^^^ ^^^^ ^^^^\n 8 groups x 16 bit = 128 bit') +
          P('Each group is called a `hextet` (four hex digits).')],
        move: ['Moving from IPv4', T([['Method', 'The idea'], ['`Dual stack`', 'the device runs IPv4 and IPv6 together'], ['`Tunneling`', 'carry IPv6 inside IPv4'], ['`Translation`', 'translate between them (NAT64)']])],
        cfg: ['Turning it on in a router', CODE('R1(config)# ipv6 unicast-routing\nR1(config)# interface g0/0\nR1(config-if)# ipv6 address 2001:db8:1::1/64\nR1(config-if)# no shutdown\n\nR1# show ipv6 interface brief') +
          TIP('Without `ipv6 unicast-routing` the router acts like a host: it does no IPv6 routing.')],
      },
      cards: [['The length of IPv6?', '128 bit'], ['The number of groups?', '8 hextets'], ['Dual stack?', 'IPv4 and IPv6 together'], ['Turn on routing?', 'ipv6 unicast-routing']],
      quiz: [['The length of IPv6?', ['128 bit', '64 bit', '32 bit'], 'Eight hextets.'], ['What does IPv6 not have?', ['broadcast', 'multicast', 'unicast'], 'Multicast replaced it.'], ['To turn on routing?', ['ipv6 unicast-routing', 'ip routing', 'ipv6 enable'], 'The router must be told.']],
    },
    'l-02': {
      title: 'Lesson 96: Shortening IPv6 Addresses',
      secs: {
        r1: ['Rule 1: drop the leading zeros', P('In each hextet, the zeros on the left can be removed:') +
          CODE('2001:0db8:0000:0010:0000:0000:0000:0001\n2001:db8:0:10:0:0:0:1')],
        r2: ['Rule 2: `::` once', P('The longest run of all-zero groups becomes `::`:') +
          CODE('2001:db8:0:10:0:0:0:1\n2001:db8:0:10::1') +
          TIP('Use `::` **only once** in an address, or we could not tell how many zero groups each one stands for. If two runs are equal in length, the first one is replaced.')],
        back: ['Going back to the long form', P('The address `2001:db8::1` shows 3 hextets, so 5 are missing. The `::` stands for 5 all-zero hextets:') + CODE('2001:0db8:0000:0000:0000:0000:0000:0001')],
        lab: ['Exercise', DRILL('Shorten `2001:0DB8:0000:0000:0000:0000:0000:0001`.', '`2001:db8::1`')],
      },
      cards: [['Leading zeros?', 'are removed'], ['Using ::?', 'once only'], [':: stands for?', 'groups of zeros']],
      quiz: [['2001:0db8:0:0:0:0:0:1 shortened?', ['2001:db8::1', '2001:db8:1', '2001::db8:1'], 'One run of zeros.'], ['How many times ::?', ['once', 'twice', 'unlimited'], 'Once only.'], ['0010 after shortening?', ['10', '1', '0010'], 'Only the leading zero goes.']],
    },
    'l-03': {
      title: 'Lesson 97: IPv6 Address Types',
      secs: {
        types: ['The types', T([['Type', 'Range', 'Like in IPv4'], ['`Global unicast`', '`2000::/3`', 'a public address'], ['`Unique local`', '`FC00::/7` (in practice `FD..`)', 'a private address'], ['`Link-local`', '`FE80::/10`', 'same link only'], ['`Multicast`', '`FF00::/8`', 'multicast'], ['`Loopback`', '`::1`', '127.0.0.1'], ['`Unspecified`', '`::`', '0.0.0.0']])],
        ll: ['Link-local', P('Every interface gets a `link-local` address **automatically**, starting with `FE80`. It never crosses a router. Routing protocols and NDP use it, and the default gateway is one.')],
        mc: ['Important multicast', T([['Address', 'Meaning'], ['`FF02::1`', 'all devices on the link'], ['`FF02::2`', 'all routers'], ['`FF02::5`', 'OSPFv3 routers'], ['`FF02::1:FFxx:xxxx`', 'solicited-node']])],
        any: ['Anycast', P('The same address on more than one device, and the message goes to the nearest one. It is taken from the unicast range.') +
          DRILL('Which type is the address `FE80::1`?', '`link-local`: it starts with `FE80`.')],
      },
      cards: [['Global unicast?', '2000::/3'], ['Link-local?', 'FE80::/10'], ['All devices?', 'FF02::1'], ['All routers?', 'FF02::2'], ['Loopback?', '::1']],
      quiz: [['FE80 means?', ['link-local', 'global', 'multicast'], 'It never crosses the router.'], ['FF02::2?', ['all routers', 'all devices', 'OSPF'], 'All routers.'], ['A public address?', ['2001:db8::1', 'FE80::1', 'FF02::1'], 'Part of 2000::/3.']],
    },
    'l-04': {
      title: 'Lesson 98: Finding the Prefix',
      secs: {
        what: ['The prefix', P('`/64` means the first 64 bits are the **network** and the last 64 are the device. Almost every LAN is a `/64`.') +
          CODE('2001:db8:abcd:12:3456:789a:bcde:f012 /64\n|---- network (64) ----|---- host (64) ----|')],
        find: ['Your steps', OL(['Write the full address.', 'Take the first `n` bits (each hextet is 16 bits).', 'Zero the rest.']) +
          P('For a `/64` you keep the first 4 hextets and zero the rest:') + CODE('2001:db8:abcd:12::/64')],
        sub: ['Splitting into subnets', P('A company gets a `/48` from the ISP. The remaining 16 bits (the fourth hextet) are the **Subnet ID**: that is 65,536 networks of `/64`.') +
          T([['Network', 'The prefix'], ['subnet 1', '`2001:db8:acad:1::/64`'], ['subnet 2', '`2001:db8:acad:2::/64`'], ['subnet 10', '`2001:db8:acad:a::/64`']]) +
          TIP('The hextet is in hex, so subnet number 10 is `a`, not `10`.')],
        lab: ['Exercise', DRILL('The prefix of `2001:db8:1:5:aaaa:bbbb:cccc:dddd/64`?', '`2001:db8:1:5::/64`')],
      },
      cards: [['Every LAN is usually?', '/64'], ['The ISP usually gives?', '/48'], ['The subnet ID in a /48?', 'the fourth hextet']],
      quiz: [['/64 means?', ['64 bits for the network', '64 devices', '64 subnets'], 'The rest is the device.'], ['How many /64 in a /48?', ['65,536', '256', '16'], '16 bits of subnets.'], ['Zero the rest in?', ['finding the prefix', 'shortening', 'EUI'], 'After the bits you need.']],
    },
    'l-05': {
      title: 'Lesson 99: EUI-64',
      secs: {
        what: ['The idea', P('The device builds the last 64 bits from the **MAC address** automatically. That is `EUI-64`.')],
        steps: ['The steps', OL(['Split the MAC in two halves.', 'Put `FF:FE` in the middle.', 'Flip the seventh bit (the `U/L bit`) of the first byte.']) +
          CODE('MAC:   0050.56AB.CDEF\n1) 00:50:56 | AB:CD:EF\n2) 00:50:56:FF:FE:AB:CD:EF\n3) 00 = 0000 0000  ->  0000 0010 = 02\n   => 0250:56FF:FEAB:CDEF')],
        cfg: ['Configuration', CODE('R1(config-if)# ipv6 address 2001:db8:1::/64 eui-64\n\nR1# show ipv6 interface g0/0') +
          P('The router combines the prefix with the EUI-64 made from the interface MAC.') +
          TIP('The seventh bit is flipped: `00` becomes `02`, and `02` becomes `00`.')],
        lab: ['Exercise', DRILL('The EUI-64 for MAC `AABB.CCDD.EEFF`?', 'The first byte `AA` = `1010 1010`, flip the seventh bit: `1010 1000` = `A8`. So the result is `A8BB:CCFF:FEDD:EEFF`.')],
      },
      cards: [['EUI-64?', 'build the host part from the MAC'], ['What goes in the middle?', 'FFFE'], ['What is flipped?', 'the seventh bit'], ['The command?', 'ipv6 address .../64 eui-64']],
      quiz: [['What goes in the middle of the MAC?', ['FFFE', 'FE80', '0000'], 'And the seventh bit is flipped.'], ['A MAC starting with 00 becomes?', ['02', '00', 'FF'], 'The seventh bit flips.'], ['EUI-64 builds?', ['the last 64 bits', 'the prefix', 'the gateway'], 'The interface ID.']],
    },
    'l-06': {
      title: 'Lesson 100: Solicited-Node Multicast',
      secs: {
        why: ['Why', P('In IPv4 we asked with an `ARP` broadcast: every device was disturbed. IPv6 has no broadcast. It asks a small **multicast** group that only the relevant devices belong to.')],
        how: ['How the address is built', P('Take `FF02::1:FF` and add the **last 24 bits** (6 hex digits) of the unicast address:') +
          CODE('unicast:          2001:db8::1234:5678:9abc\nlast 24 bits:     78:9abc\nsolicited-node:   FF02::1:FF78:9ABC') +
          T([['Part', 'Meaning'], ['`FF02::1:FF`', 'fixed'], ['the last 6 digits', 'from the device address']])],
        mac: ['And the MAC', P('That multicast maps to a MAC starting with `33:33` (for IPv6 multicast) followed by the last 32 bits of the address. The switch delivers it only to the interested devices.') +
          DRILL('The solicited-node address for `2001:db8::5:abcd:ef12`?', 'The last 24 bits are `cd:ef12`. So the result is `FF02::1:FFCD:EF12`.')],
      },
      cards: [['solicited-node?', 'FF02::1:FF + the last 24 bits'], ['It replaces?', 'the ARP broadcast'], ['The IPv6 multicast MAC?', 'starts with 33:33']],
      quiz: [['The solicited-node takes?', ['the last 24 bits', 'the first 24 bits', 'the whole MAC'], 'From the unicast address.'], ['IPv6 does not have?', ['broadcast', 'multicast', 'unicast'], 'It was replaced.'], ['It starts with?', ['FF02::1:FF', 'FE80::', '2001::'], 'Fixed.']],
    },
    'l-07': {
      title: 'Lesson 101: IPv6 Neighbor Discovery',
      secs: {
        what: ['The idea', P('`NDP` replaces `ARP` in IPv6, and uses `ICMPv6` messages. It finds the neighbor MAC, finds the router, and detects duplicate addresses.')],
        msgs: ['The messages', T([['Message', 'Type', 'What it does'], ['`NS` Neighbor Solicitation', '135', 'who has this address? (instead of ARP request)'], ['`NA` Neighbor Advertisement', '136', 'I do, and this is the MAC (instead of ARP reply)'], ['`RS` Router Solicitation', '133', 'is there a router here?'], ['`RA` Router Advertisement', '134', 'I am a router, and this is the prefix'], ['`Redirect`', '137', 'there is a better path']])],
        dad: ['DAD', P('Before using an address, the device sends an `NS` for that very address. If someone answers, the address is a duplicate. This is `Duplicate Address Detection`.') +
          CODE('R1# show ipv6 neighbors') +
          TIP('The router sends an `RA` periodically, and at once when someone sends an `RS`.')],
      },
      cards: [['NDP replaces?', 'ARP'], ['NS?', 'who has this address?'], ['NA?', 'me, and this is the MAC'], ['RA?', 'the router announces the prefix'], ['DAD?', 'duplicate address detection']],
      quiz: [['NS replaces?', ['ARP request', 'ARP reply', 'DNS'], 'It asks.'], ['Who sends the RA?', ['the router', 'the PC', 'the switch'], 'So devices learn the prefix.'], ['NDP runs on?', ['ICMPv6', 'TCP', 'UDP'], 'ICMPv6 messages.']],
    },
    'l-08': {
      title: 'Lesson 102: SLAAC',
      secs: {
        what: ['The idea', P('`SLAAC` (`Stateless Address Autoconfiguration`) lets a device **build its own address** with no DHCP server.')],
        steps: ['The steps', OL(['The device sends an `RS`.', 'The router answers with an `RA` carrying the prefix (`/64`).', 'The device adds an interface ID: `EUI-64` or random.', 'It runs `DAD` and uses the address.']) +
          FIG(flow(['PC: RS (is there a router?)', 'Router: RA (the prefix 2001:db8:1::/64)', 'PC builds: prefix + interface ID', 'DAD, then it uses it']), '')],
        gw: ['The gateway', P('The default gateway is the **link-local address of the router** that sent the `RA`.') +
          TIP('SLAAC only gives the prefix. DNS needs `DHCPv6 stateless` or another setting.')],
      },
      cards: [['SLAAC?', 'the device builds its own address'], ['The prefix comes from?', 'the RA from the router'], ['The gateway?', 'the router link-local']],
      quiz: [['SLAAC needs?', ['a router sending RA', 'a DHCP server', 'DNS'], 'No DHCP.'], ['The interface ID is built from?', ['EUI-64 or random', 'the DHCP', 'the router'], 'The device itself.'], ['The gateway?', ['the router link-local', 'FF02::2', '::1'], 'The source address of the RA.']],
    },
    'l-09': {
      title: 'Lesson 103: DHCPv6 Configuration',
      secs: {
        modes: ['Three cases', T([['Case', 'The address from', 'The rest (DNS)'], ['`SLAAC`', 'the device itself', 'none'], ['`Stateless DHCPv6`', 'SLAAC', 'DHCPv6 (flag O)'], ['`Stateful DHCPv6`', 'the DHCPv6 server', 'DHCPv6 (flag M)']]) +
          P('The router announces the case in the `RA` with flags: `M` (Managed) and `O` (Other).')],
        cfg: ['Server configuration', CODE('R1(config)# ipv6 dhcp pool LAN6\nR1(config-dhcpv6)# address prefix 2001:db8:1::/64\nR1(config-dhcpv6)# dns-server 2001:4860:4860::8888\nR1(config-dhcpv6)# domain-name example.com\nR1(config)# interface g0/0\nR1(config-if)# ipv6 dhcp server LAN6\nR1(config-if)# ipv6 nd managed-config-flag') +
          L(['`ipv6 nd managed-config-flag`: sets `M`: take the address from DHCPv6.', '`ipv6 nd other-config-flag`: sets `O`: the address is SLAAC and the rest is DHCPv6.'])],
        relay: ['Relay', CODE('R1(config-if)# ipv6 dhcp relay destination 2001:db8:9::5') +
          P('Like `ip helper-address`: for a server on another network. The DHCPv6 ports are `UDP 546` (client) and `547` (server).')],
      },
      cards: [['The M flag?', 'take the address from DHCPv6'], ['The O flag?', 'only DNS and the like from DHCPv6'], ['Relay?', 'ipv6 dhcp relay destination'], ['Ports?', 'UDP 546 and 547']],
      quiz: [['Stateless DHCPv6 gives?', ['DNS only', 'the address', 'the gateway'], 'The address comes from SLAAC.'], ['The M flag means?', ['the address from DHCPv6', 'DNS only', 'SLAAC'], 'Managed.'], ['Applying the pool to an interface?', ['ipv6 dhcp server', 'ip dhcp pool', 'ipv6 nd'], 'Under the interface.']],
    },
    'l-10': {
      title: 'Lesson 104: An IPv6 Addressing Example',
      secs: {
        plan: ['The scenario', P('A company has `2001:db8:acad::/48`. We split it so each LAN gets a `/64`.') +
          T([['Network', 'The prefix'], ['Sales LAN', '`2001:db8:acad:1::/64`'], ['Support LAN', '`2001:db8:acad:2::/64`'], ['The link between R1 and R2', '`2001:db8:acad:12::/64`']])],
        cfg: ['Configuration on R1', CODE('R1(config)# ipv6 unicast-routing\nR1(config)# interface g0/0\nR1(config-if)# ipv6 address 2001:db8:acad:1::1/64\nR1(config)# interface g0/1\nR1(config-if)# ipv6 address 2001:db8:acad:12::1/64\nR1(config-if)# no shutdown')],
        verify: ['Verifying', CODE('R1# show ipv6 interface brief\nGigabitEthernet0/0 [up/up]\n    FE80::1\n    2001:DB8:ACAD:1::1') +
          P('Each interface has two addresses: the `link-local` (`FE80`) and the global one you typed.') +
          DRILL('Which address goes on a PC in the Sales LAN as the gateway?', '`2001:db8:acad:1::1` or the link-local `FE80::1`.')],
      },
      cards: [['Each LAN gets?', '/64'], ['Each interface has?', 'link-local + global'], ['The check command?', 'show ipv6 interface brief']],
      quiz: [['The prefix for each LAN?', ['/64', '/48', '/128'], 'The usual one.'], ['The link-local is written?', ['automatically', 'always by hand', 'not there'], 'FE80 appears by itself.'], ['The link between two routers?', ['/64 as well', '/48', '/32'], 'Simplest (or /127).']],
    },
    'l-11': {
      title: 'Lesson 105: IPv6 Summarization',
      secs: {
        why: ['The idea', P('Like IPv4: instead of advertising many networks, advertise **one prefix** that covers them. The table gets smaller.')],
        how: ['The steps', OL(['Write the prefixes.', 'Find the hextet that changes.', 'Write it in binary and find the longest common part.', 'The new prefix is the part that stays the same.'])],
        ex: ['An example', P('Four networks:') + CODE('2001:db8:0:0::/64\n2001:db8:0:1::/64\n2001:db8:0:2::/64\n2001:db8:0:3::/64') +
          P('The fourth hextet is `0`, `1`, `2`, `3`, which is `0000`, `0001`, `0010`, `0011`. Only the last **2 bits** change. So 14 of the 16 bits are shared and the prefix is:') +
          CODE('48 + 16 - 2 = 62\n2001:db8::/62') +
          DRILL('Summarize `2001:db8:0:4::/64` to `2001:db8:0:7::/64`.', 'The fourth: 4 to 7 = `0100` to `0111`: the last 2 bits change. `2001:db8:0:4::/62`.')],
      },
      cards: [['summarization?', 'one prefix for many'], ['Four consecutive /64?', 'become a /62'], ['We look at?', 'the shared bits']],
      quiz: [['Four consecutive /64 networks summarize to?', ['/62', '/60', '/63'], '2 bits change.'], ['Eight /64 networks?', ['/61', '/62', '/60'], '3 bits.'], ['The benefit?', ['a smaller routing table', 'more speed', 'security'], 'Fewer routes.']],
    },
    'l-12': {
      title: 'Lesson 106: IPv6 Static Routes',
      secs: {
        cmd: ['The command', CODE('R1(config)# ipv6 unicast-routing\nR1(config)# ipv6 route 2001:db8:2::/64 2001:db8:12::2\nR1(config)# ipv6 route ::/0 2001:db8:12::2') +
          T([['Part', 'Meaning'], ['`2001:db8:2::/64`', 'the network you want'], ['`2001:db8:12::2`', 'the next hop'], ['`::/0`', 'the default route (like 0.0.0.0/0)']]) +
          TIP('Exactly like IPv4, but it uses `ipv6 route` and the prefix length instead of a mask.')],
        ll: ['If the next hop is link-local', P('A link-local address repeats on every interface, so you must say **which interface**:') +
          CODE('R1(config)# ipv6 route 2001:db8:2::/64 g0/1 FE80::2') +
          P('Static routes show as `S` in `show ipv6 route`.')],
        float: ['Floating', CODE('R1(config)# ipv6 route 2001:db8:2::/64 2001:db8:13::3 5') +
          P('The last number is the `AD`. This route is a backup: it is used only if the main one fails.') +
          DRILL('Write a default route through `2001:db8:12::2`.', '`ipv6 route ::/0 2001:db8:12::2`')],
      },
      cards: [['The static route command?', 'ipv6 route'], ['The default?', '::/0'], ['A link-local next hop?', 'you must name the interface'], ['floating?', 'a higher AD']],
      quiz: [['The default route in IPv6?', ['::/0', '0.0.0.0/0', '::1'], 'The shortest.'], ['The command?', ['ipv6 route', 'ip route', 'route ipv6'], 'ipv6 route.'], ['FE80 as a next hop?', ['needs an interface', 'does not work', 'needs ::'], 'Because it repeats.']],
    },
  };
};
