// English for content-g.js (introduction and IPv4 subnetting) and exam 9.
module.exports = ({ P, TIP, L, OL, T, FIG, flow, CODE }) => {
  // same helpers as content-g.js
  const DRILL = (question, answer) => P(`✏️ **Try it:** ${question}`) + `<details><summary>Answer</summary>${P(answer)}</details>`;
  const bits = (vals) => T([['128', '64', '32', '16', '8', '4', '2', '1'], vals]);

  return {
    'g-01': {
      title: 'Lesson 41: The router and routing',
      secs: {
        why: ['Why not just switches', T([['', '`Switch`', '`Router`'], ['Reads', '`MAC address`', '`IP address`'], ['Layer', '2', '3'], ['Table', '`MAC address table`', '`Routing table`']]) +
          P('A switch needs to know **every** MAC. The Internet has billions of devices, so that is impossible. IP has a hierarchy: a router keeps a whole **network** in one line instead of hundreds of addresses.')],
        path: ['A packet\'s trip', FIG(flow(['H1 192.168.1.1', 'R1 Fa0/0 192.168.1.254', 'R1 Fa1/0 192.168.2.254', 'H2 192.168.2.2']), 'from network to network') +
          OL(['`H1` sends to `192.168.2.2`.', 'It compares with the subnet mask: the address is in another network.', 'It sends to the `default gateway` (`192.168.1.254`).', 'The router searches its `routing table` and finds `192.168.2.0/24`.', 'It sends out `Fa1/0` and it reaches `H2`.'])],
        cfg: ['Configuration', CODE('R1(config)# interface fa0/0\nR1(config-if)# ip address 192.168.1.254 255.255.255.0\nR1(config-if)# no shutdown\nR1(config)# interface fa1/0\nR1(config-if)# ip address 192.168.2.254 255.255.255.0\nR1(config-if)# no shutdown\n\nR1# show ip route\nC  192.168.1.0/24 is directly connected, FastEthernet0/0\nC  192.168.2.0/24 is directly connected, FastEthernet1/0') +
          P('`C` = `connected`. A new router knows only the networks attached to it. The rest comes from `static` or `dynamic routing`.')],
        trace: ['Tracing the path', CODE('C:\\> ping 192.168.2.2\nReply from 192.168.2.2: bytes=32 time<1ms TTL=127\n\nC:\\> tracert www.cisco.com') +
          P('`tracert` shows every router on the way. Windows uses `ICMP`; `traceroute` on Cisco and Linux sends `UDP` by default. If ping fails between two Windows PCs, check the firewall.')],
      },
      cards: [['What does a router decide by?', 'destination IP'], ['C in show ip route?', 'connected'], ['Where does a host send traffic for another network?', 'default gateway'], ['Windows command to trace a path?', 'tracert']],
      quiz: [['Why can MAC switching not run the Internet?', ['no hierarchy', 'MACs are short', 'MACs are encrypted'], 'Billions of lines.'], ['A new router with IPs configured knows?', ['only the connected networks', 'the whole Internet', 'nothing'], '']],
    },
    'g-02': {
      title: 'Lesson 42: Basic router configuration',
      secs: {
        hw: ['The router from outside', P('`ISR` routers (like 1800 and 2800) give routing plus extra services (wireless, voice). They have a `console port`, `AUX`, `FastEthernet` and `WIC` slots for cards (serial, DSL).') +
          P('To log in: a `console` cable and `PuTTY` on `Serial` at speed `9600`.')],
        boot: ['Booting and erasing', OL(['`ROMMON` runs (like a BIOS).', 'It decompresses and loads `IOS`.', 'With no `startup-config` it offers the `initial configuration dialog`: answer `no`.']) +
          CODE('Router> enable\nRouter# erase startup-config\nRouter# reload\nSave? [yes/no]: no') +
          TIP('⚠️ `erase startup-config` wipes the whole configuration. In the lab only, or after a backup.')],
        int: ['Interfaces', CODE('Router# show ip interface brief\nInterface        IP-Address   Status                  Protocol\nFastEthernet0/0  unassigned   administratively down   down\nSerial0/0/0      unassigned   administratively down   down') +
          L(['Router ports are **shut** by default: `administratively down`.', '`Status` = the link itself. `Protocol` = the layer 2 protocol.', 'Also: `show interfaces` and `show protocols`.'])],
        cfg: ['Setting the IP', CODE('Router(config)# interface fa0/0\nRouter(config-if)# ip address 192.168.1.254 255.255.255.0\nRouter(config-if)# no shutdown\n\nRouter# show controllers serial 0/0/0\n... V.35 DCE cable\n\nRouter(config)# interface serial 0/0/0\nRouter(config-if)# clock rate 128000\nRouter(config-if)# ip address 192.168.12.1 255.255.255.0\nRouter(config-if)# no shutdown') +
          P('In a `back-to-back` lab between two routers with a serial cable, only the `DCE` end gets `clock rate`.')],
      },
      cards: [['Console speed?', '9600'], ['administratively down?', 'shutdown is set'], ['clock rate goes on which end?', 'DCE'], ['Interface summary?', 'show ip interface brief']],
      quiz: [['A router port by default is?', ['shutdown', 'working', 'trunk'], ''], ['How to tell DCE from DTE?', ['show controllers', 'show ip route', 'show vlan'], '']],
    },
    'g-03a': {
      title: 'Lesson 43, part 1: WAN and its terms',
      secs: {
        what: ['LAN and WAN', P('A `LAN` is your own network in a building or campus. A `WAN` links far places, and you rent it from a company (`service provider`). Most WAN technologies describe layers 1 and 2.')],
        terms: ['Terms', T([['Term', 'Meaning'], ['`CPE`', 'equipment at the customer'], ['`Demarc`', 'the point where the provider\'s responsibility ends'], ['`DTE`', 'the customer device (router)'], ['`DCE`', 'receives from the DTE and sends on the line (modem), provides the clock'], ['`CSU/DSU`', 'converts the provider line signal to the router signal'], ['`Local loop`', 'the wire from customer to exchange (`last mile`)'], ['`CO`', 'central office']])],
        sw: ['Switching methods', T([['Type', 'Idea', 'Example'], ['`Circuit switching`', 'a circuit reserved for you for the whole call, even when silent', '`PSTN`, `ISDN` (64 kbps per channel)'], ['`Packet switching`', 'data in variable size packets, each may take its own path', 'the Internet'], ['`Cell switching`', 'like packets but a **fixed** size (53 bytes)', '`ATM`']]) +
          TIP('`Circuit` wastes capacity and may leave no room for a new call. `Packet` uses it better.')],
      },
      cards: [['demarc?', 'the responsibility boundary between customer and provider'], ['local loop?', 'the wire to the exchange'], ['ATM cell size?', '53 bytes'], ['Who provides the clock?', 'DCE']],
      quiz: [['A fully reserved circuit?', ['circuit switching', 'packet switching', 'cell switching'], ''], ['A router on a WAN serial link is usually?', ['DTE', 'DCE', 'CO'], '']],
    },
    'g-03b': {
      title: 'Lesson 43, part 2: WAN technologies',
      secs: {
        leased: ['Leased line', P('A `point-to-point` line rented only to you (`serial link`). Guaranteed and expensive. Layer 2 protocols on it: `HDLC` and `PPP`.') +
          T([['Line', 'Speed', 'Where'], ['`DS0` / `E0`', '64 kbps', 'America / Europe'], ['`T1`', '1.544 Mbps (24 × DS0)', 'America'], ['`E1`', '2.048 Mbps', 'Europe'], ['`T3`', '44.736 Mbps (28 × T1)', 'America'], ['`E3`', '34.368 Mbps', 'Europe']]) +
          P('Chain: provider line → `CSU/DSU` → serial cable → router.')],
        fr: ['Frame Relay', P('An older, cheaper alternative: a **shared** network giving `point-to-point` or `point-to-multipoint` circuits.')],
        home: ['DSL and cable', T([['', '`DSL`', '`Cable`'], ['Wire', 'the phone line', 'the cable TV `coaxial`'], ['Equipment', '`splitter` + modem, `DSLAM` at the provider', 'cable modem, `DOCSIS` standard'], ['Drawback', 'speed drops with distance from the exchange', 'capacity shared with neighbors']]) +
          P('Most `DSL` is asymmetric (`ADSL`): download faster than upload. There are also `SDSL` and `VDSL`.')],
        eth: ['Ethernet WAN', P('`Ethernet` fiber between sites. The provider\'s point is called a `POP`. It can run over `MPLS` (`EoMPLS`).')],
      },
      cards: [['T1 speed?', '1.544 Mbps'], ['E1?', '2.048 Mbps'], ['DSLAM?', 'the DSL device at the provider'], ['Leased line protocols?', 'HDLC and PPP']],
      quiz: [['Internet over the phone line?', ['DSL', 'Cable', 'Leased line'], ''], ['A line dedicated to you?', ['Leased line', 'Frame Relay', 'Cable'], '']],
    },
    'g-04': {
      title: 'Lesson 44: Metro Ethernet',
      secs: {
        why: ['The idea', P('`Ethernet` is cheap and everywhere, and over fiber it covers long distances. It started in cities (`MAN`), hence `Metro Ethernet`; over longer distances it is `Carrier Ethernet`.') +
          T([['Standard', 'Distance', 'Speed'], ['`100Base-LX10`', '10 km', '100 Mbps'], ['`1000Base-LX10`', '10 km', '1 Gbps'], ['`1000Base-ZX`', 'about 70 km or more', '1 Gbps'], ['`10GBase-ER`', '40 km', '10 Gbps'], ['`100GBase-ER4`', '40 km', '100 Gbps']]) +
          P('To you it is like being plugged into an ordinary switch. What happens inside the provider network (such as `MPLS`) is not your concern.')],
        svc: ['Services', P('The `MEF` (`Metro Ethernet Forum`) defines the services:') +
          T([['Service', 'Shape', 'Other name'], ['`E-Line`', 'two sites `point-to-point` (the connection is an `EVC`)', '`VPWS`'], ['`E-LAN`', 'all sites talk to each other (`full mesh`) as if one big switch', '`VPLS`'], ['`E-Tree`', 'a `root` and `leaves`; leaves talk through the root', '`hub and spoke`']]) +
          P('Want several `E-Line`s on one port? An `802.1Q trunk`, each on a `VLAN`.')],
      },
      cards: [['E-Line?', 'point-to-point'], ['E-LAN?', 'full mesh, like a switch'], ['E-Tree?', 'root and leaves'], ['MEF?', 'the organization that defines the services']],
      quiz: [['4 branches all talking directly?', ['E-LAN', 'E-Line', 'E-Tree'], ''], ['Two routers on an E-Line are?', ['in the same subnet', 'in different subnets', 'without IPs'], 'A layer 2 link.']],
    },
    'g-05': {
      title: 'Lesson 45: Binary numbers',
      secs: {
        bits: ['The positions', P('`binary` has only 0 (off) and 1 (on). A byte is 8 positions, each double the one on its right:') + bits(['bit 8', 'bit 7', 'bit 6', 'bit 5', 'bit 4', 'bit 3', 'bit 2', 'bit 1']) +
          P('The far left is the `MSB` (128), the far right the `LSB` (1). The largest 8-bit number is `255`.')],
        d2b: ['Decimal to binary', P('Go from the left: does the position fit? Write 1 and subtract. No? Write 0.') + P('Example `178`: 128 ✓ (50 left), 64 ✗, 32 ✓ (18), 16 ✓ (2), 2 ✓.') +
          bits(['1', '0', '1', '1', '0', '0', '1', '0']) + DRILL('Convert `31` and `100`.', '`31` = `00011111`. `100` = 64+32+4 = `01100100`.')],
        b2d: ['Binary to decimal', P('Add the value of every position holding a 1.') + bits(['1', '0', '1', '1', '1', '1', '1', '0']) + P('128+32+16+8+4+2 = `190`.') +
          DRILL('What are `00010110` and `11000000`?', '`22` and `192`.')],
      },
      cards: [['Position values of a byte?', '128 64 32 16 8 4 2 1'], ['Largest number in 8 bits?', '255'], ['MSB?', 'the position worth 128']],
      quiz: [['11100000 =', ['224', '192', '240'], ''], ['10 =', ['00001010', '00001100', '00001001'], '']],
    },
    'g-06': {
      title: 'Lesson 46: Hexadecimal',
      secs: {
        what: ['The system', P('`hex` runs from `0` to `F` (16 symbols). Used in `MAC` and `IPv6`. Written with `0x` in front.') +
          T([['Decimal', '10', '11', '12', '13', '14', '15'], ['`hex`', '`A`', '`B`', '`C`', '`D`', '`E`', '`F`']])],
        nib: ['The trick: nibble', P('Split the byte in two halves (each 4 bits = a `nibble`, values `8 4 2 1`); each half is one `hex` symbol.') +
          T([['Decimal', 'Binary', 'Halves', 'Hex'], ['255', '`11111111`', '15 and 15', '`0xFF`'], ['118', '`01110110`', '7 and 6', '`0x76`'], ['206', '`11001110`', '12 and 14', '`0xCE`']]) +
          DRILL('Convert `0xA9` to decimal and `60` to hex.', '`0xA9` = 10×16 + 9 = `169`. `60` = `00111100` = `0x3C`.')],
      },
      cards: [['nibble?', '4 bits'], ['F in decimal?', '15'], ['255 in hex?', '0xFF']],
      quiz: [['0x1A =', ['26', '17', '110'], '1×16 + 10.'], ['1011 =', ['B', 'D', 'A'], '8+2+1 = 11.']],
    },
    'g-07': {
      title: 'Lesson 47: What is subnetting',
      secs: {
        what: ['The idea', P('A `subnet` is part of a bigger network. `172.16.0.0/16` is a large class B network, and `172.16.1.0/24` is a piece of it.') +
          T([['Class', 'Number of addresses'], ['A', '16,777,216'], ['B', '65,536'], ['C', '256']])],
        why: ['Why', L(['A link between two routers needs only **two** addresses. A `/24` on it wastes 252.', 'There are only 256 private class C networks (`192.168.0.0` to `192.168.255.0`).', 'Public addresses are scarce and expensive.']) +
          P('Two jobs: **design** (how many networks and hosts) and **calculation** (without a calculator in the exam).')],
        design: ['Design questions', OL(['How many `VLAN`s? Each gets a subnet.', 'How many hosts in each?', 'Expected growth? (e.g. double)', 'New sites coming? Leave room.'])],
        ex: ['Two plans', P('Needed after growth: `R1` has 8 VLANs × 200, `R2` 4 × 60, `R3` 6 × 40, `R4` 4 × 20.') +
          T([['', 'One size (private LAN addresses)', 'Different sizes (public addresses)'], ['VLANs', '`/24` everywhere', '200→`/24`, 60 and 40→`/26`, 20→`/27`'], ['Router links', '`/30`', '`/30`'], ['Benefit', 'easier: first host `.1`, last `.254`', 'no waste']]) +
          TIP('Write the plan **before** configuring any device.')],
      },
      cards: [['subnet?', 'part of a bigger network'], ['Best mask for a router-to-router link?', '/30'], ['40 hosts need?', '/26']],
      quiz: [['60 hosts, smallest subnet?', ['/26', '/27', '/24'], '62 usable addresses.'], ['20 hosts?', ['/27', '/28', '/26'], '30 usable.']],
    },
    'g-08a': {
      title: 'Lesson 48, part 1: Subnetting in binary',
      secs: {
        mask: ['The mask', P('In the mask, `1` = network part and `0` = `host` part.') +
          CODE('192.168.1.0    11000000.10101000.00000001.00000000\n255.255.255.0  11111111.11111111.11111111.00000000\n               <------- network (24) -----> <host>') +
          T([['Address', 'Host bits', 'Usable for a device?'], ['`Network address`', 'all 0', 'no'], ['`Broadcast`', 'all 1', 'no']]) +
          P('8 bits = 256 addresses, minus 2 = **254 hosts**.')],
        one: ['Borrow one bit', P('Each bit borrowed from the hosts **doubles** the number of networks. One bit = two networks, mask `255.255.255.128`.') +
          T([['Subnet', 'Network', 'First host', 'Last host', 'Broadcast'], ['1', '`.0`', '`.1`', '`.126`', '`.127`'], ['2', '`.128`', '`.129`', '`.254`', '`.255`']])],
        two: ['Borrow 2', P('4 networks of 64 addresses each, mask `255.255.255.192`.') +
          T([['Subnet', 'Network', 'First', 'Last', 'Broadcast'], ['1', '`.0`', '`.1`', '`.62`', '`.63`'], ['2', '`.64`', '`.65`', '`.126`', '`.127`'], ['3', '`.128`', '`.129`', '`.190`', '`.191`'], ['4', '`.192`', '`.193`', '`.254`', '`.255`']]) +
          TIP('The smallest usual subnet is `255.255.255.252` (`/30`): 4 addresses, 2 for hosts. (`/31` for `point-to-point` links is a special case.)')],
      },
      cards: [['1 in the mask?', 'network bit'], ['broadcast?', 'all host bits = 1'], ['Borrowing 3 bits = how many networks?', '8'], ['Usable addresses in /30?', '2']],
      quiz: [['mask /26 =', ['255.255.255.192', '255.255.255.128', '255.255.255.224'], ''], ['broadcast of 192.168.1.64/26?', ['192.168.1.127', '192.168.1.128', '192.168.1.95'], '']],
    },
    'g-08b': {
      title: 'Lesson 48, part 2: Class B and A',
      secs: {
        b: ['Class B', P('Split `172.16.0.0/16` in 2: borrow a bit from the third octet, mask `255.255.128.0`. 15 bits remain = 32768 addresses (32766 usable).') +
          T([['Network', 'First', 'Last', 'Broadcast'], ['`172.16.0.0`', '`172.16.0.1`', '`172.16.127.254`', '`172.16.127.255`'], ['`172.16.128.0`', '`172.16.128.1`', '`172.16.255.254`', '`172.16.255.255`']])],
        a: ['Class A', P('`10.0.0.0/8`, we need **at least 12 networks**: 3 bits = 8 (not enough), 4 bits = 16. Mask `255.240.0.0`, each network has 2^20 = 1,048,576 addresses.') +
          T([['Network', 'First', 'Last', 'Broadcast'], ['`10.0.0.0`', '`10.0.0.1`', '`10.15.255.254`', '`10.15.255.255`'], ['`10.16.0.0`', '`10.16.0.1`', '`10.31.255.254`', '`10.31.255.255`'], ['`10.32.0.0`', '`10.32.0.1`', '`10.47.255.254`', '`10.47.255.255`']]) +
          DRILL('Give the fourth and fifth networks.', '`10.48.0.0` (broadcast `10.63.255.255`) and `10.64.0.0` (broadcast `10.79.255.255`).')],
        rule: ['The rule', L(['Number of networks = `2^(borrowed bits)`.', 'Number of hosts = `2^(remaining bits) - 2`.'])],
      },
      cards: [['Number of hosts?', '2^host bits - 2'], ['12 networks need how many bits?', '4']],
      quiz: [['10.0.0.0 with /12, the second network?', ['10.16.0.0', '10.12.0.0', '10.1.0.0'], ''], ['How many hosts in a /17?', ['32766', '65534', '16382'], '']],
    },
    'g-09': {
      title: 'Lesson 49: Fast subnetting in decimal',
      secs: {
        block: ['The block idea', P('An octet is a block of size **256**. Divide it; each part is a network.') +
          OL(['**Block size** = 256 ÷ number of networks.', '**Networks** = multiples of the size: 0, 64, 128...', '**Broadcast** = next network minus 1.', '**First host** = network + 1, **last host** = broadcast - 1.', '**Mask** = 256 - block size.'])],
        c: ['Class C example: 4 networks', P('Size 64, mask `255.255.255.192`.') +
          T([['Network', 'Hosts', 'Broadcast'], ['`192.168.1.0`', '`.1` – `.62`', '`.63`'], ['`192.168.1.64`', '`.65` – `.126`', '`.127`'], ['`192.168.1.128`', '`.129` – `.190`', '`.191`'], ['`192.168.1.192`', '`.193` – `.254`', '`.255`']])],
        b: ['Class B example: 8 networks', P('We work on the **third** octet: size 32, mask `255.255.224.0`.') +
          T([['Network', 'Hosts', 'Broadcast'], ['`172.16.0.0`', '`0.1` – `31.254`', '`172.16.31.255`'], ['`172.16.32.0`', '`32.1` – `63.254`', '`172.16.63.255`'], ['`172.16.64.0`', '`64.1` – `95.254`', '`172.16.95.255`'], ['`172.16.96.0`', '`96.1` – `127.254`', '`172.16.127.255`']])],
        a: ['Class A example: 4 networks', P('On the **second** octet: size 64, mask `255.192.0.0`. Networks `10.0.0.0`, `10.64.0.0`, `10.128.0.0`, `10.192.0.0`.')],
        hw: ['Homework', DRILL('Split `192.168.1.0` into 8 networks. Write the mask and the first 3 networks.', 'Size 32, mask `255.255.255.224`. `.0` (bc `.31`), `.32` (bc `.63`), `.64` (bc `.95`).') +
          DRILL('Split `172.16.0.0` into 4.', 'mask `255.255.192.0`. `.0.0`, `.64.0`, `.128.0`, `.192.0` in the third octet.') +
          DRILL('Split `192.168.1.0` into 16.', 'Size 16, mask `255.255.255.240`. 0, 16, 32 ... 240.')],
      },
      cards: [['Mask from block size?', '256 - size'], ['broadcast?', 'next network - 1'], ['Block size of /27?', '32']],
      quiz: [['192.168.1.100/26 is in which network?', ['192.168.1.64', '192.168.1.96', '192.168.1.0'], '64 to 127.'], ['172.16.70.5/19, the network?', ['172.16.64.0', '172.16.70.0', '172.16.32.0'], 'Size 32.'], ['Last host in 192.168.1.32/27?', ['192.168.1.62', '192.168.1.63', '192.168.1.64'], '']],
    },
    'g-10': {
      title: 'Lesson 50: CIDR',
      secs: {
        why: ['Why', P('There used to be only 3 sizes (`classful`): `/8`, `/16` and `/24`. Companies took more than they needed and addresses were wasted.') +
          P('The fix is `CIDR` (`Classless InterDomain Routing`): **any** mask. We write the number of bits: `255.255.255.0` = `/24`. Most devices still ask for the full mask.')],
        tbl: ['The table', T([['Last bits', 'Octet value', 'CIDR (octet 2 / 3 / 4)'], ['1', '128', '`/9` `/17` `/25`'], ['2', '192', '`/10` `/18` `/26`'], ['3', '224', '`/11` `/19` `/27`'], ['4', '240', '`/12` `/20` `/28`'], ['5', '248', '`/13` `/21` `/29`'], ['6', '252', '`/14` `/22` `/30`'], ['7', '254', '`/15` `/23`'], ['8', '255', '`/16` `/24`']]) +
          DRILL('What is `/20`? And `255.255.255.248` in CIDR?', '`255.255.240.0`. And `/29`.')],
      },
      cards: [['CIDR?', 'any mask length, no classes'], ['/27?', '255.255.255.224'], ['255.255.252.0?', '/22']],
      quiz: [['/28 =', ['255.255.255.240', '255.255.255.224', '255.255.255.248'], ''], ['255.255.254.0 =', ['/23', '/22', '/25'], '']],
    },
    'g-11': {
      title: 'Lesson 51: VLSM',
      secs: {
        what: ['The problem', P('When all networks are one size, a link needing two addresses takes 64 and wastes 62. `VLSM` (`Variable Length Subnet Mask`) = each network sized to its need.') +
          TIP('**Always start with the largest network**, or addresses overlap.')],
        how: ['Steps', OL(['Sort the needs from largest to smallest.', 'For each: the smallest block that fits (hosts + 2).', 'Place them one after another.', 'mask = 256 - block.'])],
        ex1: ['Example 1', P('`192.168.1.0/24`: needed 12, 44, 2 and 24 hosts.') +
          T([['Hosts', 'Block', 'Network', 'Mask', 'Range', 'Broadcast'], ['44', '64', '`.0`', '`/26`', '`.1`–`.62`', '`.63`'], ['24', '32', '`.64`', '`/27`', '`.65`–`.94`', '`.95`'], ['12', '16', '`.96`', '`/28`', '`.97`–`.110`', '`.111`'], ['2', '4', '`.112`', '`/30`', '`.113`–`.114`', '`.115`']]) +
          P('Free space starts at `.116`.')],
        ex2: ['Example 2', P('`172.16.0.0/16`: needed 340, 250, 31, 20 and 8.') +
          T([['Hosts', 'Block', 'Network', 'Mask', 'Broadcast'], ['340', '512', '`172.16.0.0`', '`/23`', '`172.16.1.255`'], ['250', '256', '`172.16.2.0`', '`/24`', '`172.16.2.255`'], ['31', '64', '`172.16.3.0`', '`/26`', '`172.16.3.63`'], ['20', '32', '`172.16.3.64`', '`/27`', '`172.16.3.95`'], ['8', '16', '`172.16.3.96`', '`/28`', '`172.16.3.111`']]) +
          TIP('31 hosts need a **64** block, since 32 has only 30 usable.')],
        hw: ['Homework', DRILL('`10.0.0.0/8`: needed 600, 250, 120, 30 and 2 hosts.', '600: `10.0.0.0/22`. 250: `10.0.4.0/24`. 120: `10.0.5.0/25`. 30: `10.0.5.128/27`. 2: `10.0.5.160/30`.')],
      },
      cards: [['VLSM?', 'subnets of different sizes'], ['Start with?', 'the largest'], ['31 hosts?', 'block 64 (/26)']],
      quiz: [['14 hosts, smallest subnet?', ['/28', '/29', '/27'], '14 usable.'], ['500 hosts?', ['/23', '/24', '/22'], '510 usable.']],
    },
    'g-12': {
      title: 'Lesson 52: Route summarization',
      secs: {
        what: ['The idea', P('Instead of advertising 4 networks, a router advertises **one line** covering them: a smaller table.')],
        bin: ['In binary', P('Find the bits **in common** from the left.') +
          CODE('192.168.0.0   11000000.10101000.000000|00.00000000\n192.168.1.0   11000000.10101000.000000|01.00000000\n192.168.2.0   11000000.10101000.000000|10.00000000\n192.168.3.0   11000000.10101000.000000|11.00000000') +
          P('8 + 8 + 6 = 22. The summary is `192.168.0.0/22` (`255.255.252.0`).')],
        fast: ['In decimal', P('4 networks: mask = 256 - 4 = `252` in the changing octet. Or: each doubling lowers `/` by one.') +
          T([['Summary', 'How many `/16`s'], ['`172.16.0.0/16`', '1'], ['`172.16.0.0/15`', '2'], ['`172.16.0.0/14`', '4'], ['`172.16.0.0/13`', '8 (16 to 23)']]) +
          TIP('The trick works when the count is 2, 4, 8 ... and the first network is a **multiple** of the count. `192.168.1.0` to `4.0` cannot be summarized in one `/22`.')],
        hw: ['Homework', DRILL('Summarize `10.1.8.0/24` to `10.1.15.0/24`.', '8 networks, and 8 is a multiple of 8: `10.1.8.0/21`.')],
      },
      cards: [['Benefit of summarization?', 'a smaller routing table'], ['4 × /24 networks = ?', '/22'], ['Condition for the trick?', 'count is a power of 2 and the start is a multiple of it']],
      quiz: [['Summary of 192.168.0.0 and 1.0 (/24)?', ['192.168.0.0/23', '192.168.0.0/22', '192.168.0.0/25'], ''], ['Summary of 172.16 to 172.23 (/16)?', ['172.16.0.0/13', '172.16.0.0/12', '172.16.0.0/14'], '']],
    },
    'g-13': {
      title: 'Lesson 53: The subnetting cheat sheet',
      secs: {
        why: ['The idea', P('The exam leaves no time for binary. Memorize how to **write** this sheet in the first minutes. Exam instructions change, so confirm with Cisco when writing is allowed.')],
        build: ['Steps', OL(['Write `128 64 32 16 8 4 2 1`.', 'Write `/8` to `/30`.', 'The mask of each.', 'Block size = 256 - octet value.', '`wildcard` (for ACLs) = size - 1.'])],
        sheet: ['The sheet', T([['CIDR', 'Octet value', 'Block', 'Wildcard'], ['`/8` `/16` `/24`', '0 in the next', '256', '255'], ['`/9` `/17` `/25`', '128', '128', '127'], ['`/10` `/18` `/26`', '192', '64', '63'], ['`/11` `/19` `/27`', '224', '32', '31'], ['`/12` `/20` `/28`', '240', '16', '15'], ['`/13` `/21` `/29`', '248', '8', '7'], ['`/14` `/22` `/30`', '252', '4', '3'], ['`/15` `/23`', '254', '2', '1']]) +
          P('Example `/26`: mask `255.255.255.192`, block `64`, wildcard `0.0.0.63`.')],
        use: ['Use it', DRILL('Are `10.10.10.96/23` and `10.10.10.140/23` in the same subnet?', 'Yes. `/23` changes the third octet with block 2: the network `10.10.10.0` runs to `10.10.11.255`.') +
          DRILL('How many addresses in `255.255.255.224`? And the wildcard of `/17`?', '32 addresses. And `0.0.127.255`.')],
      },
      cards: [['wildcard?', 'the inverse of the mask'], ['wildcard /28?', '0.0.0.15'], ['wildcard /30?', '0.0.0.3']],
      quiz: [['Wildcard of 255.255.255.192?', ['0.0.0.63', '0.0.0.64', '0.0.0.192'], ''], ['Block size of /21 in the third octet?', ['8', '4', '21'], '']],
    },
    'exam-9': {
      title: 'Exam 9: Routing, WAN and subnetting',
      q: `
A router decides by | destination IP | destination MAC | source MAC
A router port by default | shutdown | working | access
clock rate goes on | DCE | DTE | the switch
T1 | 1.544 Mbps | 2.048 Mbps | 64 kbps
E-LAN | full mesh | point-to-point | hub and spoke
11001000 = | 200 | 196 | 208
0x2F = | 47 | 31 | 215
/27 | 255.255.255.224 | 255.255.255.240 | 255.255.255.192
Hosts in a /28 | 14 | 16 | 30
Network of 192.168.5.77/28 | 192.168.5.64 | 192.168.5.72 | 192.168.5.76
Broadcast of 10.1.1.0/30 | 10.1.1.3 | 10.1.1.4 | 10.1.1.2
Network of 172.16.45.14/20 | 172.16.32.0 | 172.16.40.0 | 172.16.48.0
100 hosts, smallest subnet | /25 | /26 | /24
First step in VLSM | the largest network | the smallest network | the router links
Summary of 10.0.0.0/24 to 10.0.3.0/24 | 10.0.0.0/22 | 10.0.0.0/23 | 10.0.0.0/21
wildcard /27 | 0.0.0.31 | 0.0.0.32 | 0.0.0.224
12 subnets from class A need | 4 bits | 3 bits | 12 bits
First host in 192.168.1.128/26 | 192.168.1.129 | 192.168.1.128 | 192.168.1.130`,
      task: 'You have 192.168.10.0/24. Using VLSM: Sales has 60 hosts, IT 28, HR 12, plus one link between two routers. For each write the network, mask, first and last host and broadcast.',
      answer: 'Sales: 192.168.10.0/26, .1 to .62, bc .63. IT: 192.168.10.64/27, .65 to .94, bc .95. HR: 192.168.10.96/28, .97 to .110, bc .111. Link: 192.168.10.112/30, .113 and .114, bc .115.',
    },
  };
};
