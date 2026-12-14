// English text for content-h.js (Routing). Keyed by page id and section id.
module.exports = ({ P, TIP, L, OL, T, FIG, flow, CODE }) => {
  const DRILL = (question, answer) => P(`✏️ **Try it:** ${question}`) + `<details><summary>Answer</summary>${P(answer)}</details>`;
  const topo = FIG(flow(['H1 192.168.1.1', 'R1', 'R2', 'H2 192.168.2.2']), 'R1 and R2 share 192.168.12.0/24');

  return {
    'h-01': {
      title: 'Lesson 54: The Default Gateway',
      secs: {
        what: ['The idea', P('To send anything **outside** its own network, a host hands it to the `default gateway`: a router or a `multilayer switch`.')],
        how: ['How the host decides', P('It compares its own address and the destination using the `subnet mask` (`255.255.255.0`):') +
          T([['Destination', 'Compared with `192.168.1.1`', 'Sends ARP for'], ['`192.168.1.2`', 'same network', 'the destination itself'], ['`192.168.2.1`', 'another network', 'the gateway `192.168.1.254`']])],
        key: ['The key point', FIG(flow(['H1', 'gateway 192.168.1.254', 'destination 192.168.2.1']), 'leaving the network') +
          TIP('The frame carries the **router MAC**, but the IP packet inside is still addressed to `192.168.2.1`.')],
        ex: ['Exercise', DRILL('Host `10.1.1.20/26`. Is `10.1.1.70` in the same network?', 'No. This `/26` runs from `.0` to `.63`, so `.70` is in the next one. It goes to the gateway.')],
      },
      cards: [['Default gateway?', 'the router that leads out of the network'], ['Destination outside the network: ARP for whom?', 'the gateway'], ['Does the destination IP change at the gateway?', 'No']],
      quiz: [['How does a host know the destination is local?', ['Subnet mask', 'MAC address', 'DNS'], ''], ['Without a gateway a host can reach?', ['only its own network', 'anyone', 'nothing'], '']],
    },
    'h-02': {
      title: 'Lesson 55: Static Routes',
      secs: {
        why: ['The problem', P('A router only knows the networks **connected to it**. A packet for any other network is dropped, so we type the path in ourselves.') +
          FIG(flow(['HQ 192.168.12.1', 'Branch 192.168.12.2', 'network 2.2.2.0/24']), '')],
        cmd: ['The command', CODE('HQ# ping 2.2.2.2\n.....   Success rate is 0 percent\n\nHQ(config)# ip route 2.2.2.0 255.255.255.0 192.168.12.2\n\nHQ# show ip route\nS  2.2.2.0 [1/0] via 192.168.12.2') +
          T([['Part', 'Meaning'], ['`2.2.2.0`', 'the network you want'], ['`255.255.255.0`', 'its mask'], ['`192.168.12.2`', '`next hop`: who to send to']]) +
          TIP('Do not forget the **return** path. If the far side does not know your network, the ping fails.')],
        def: ['Default route', P('The Internet has far too many networks. One line says: send anything unknown to the `ISP`.') +
          CODE('HQ(config)# ip route 0.0.0.0 0.0.0.0 1.2.3.1') + P('It shows as `S*` and becomes the `gateway of last resort`.')],
        lpm: ['The most specific line wins', P('Destination `192.168.1.140`, covered by all three:') +
          T([['Route', 'via', 'Wins?'], ['`192.168.0.0/16`', '`10.1.1.2`', 'no'], ['`192.168.1.0/24`', '`10.2.2.2`', 'no'], ['`192.168.1.128/25`', '`10.3.3.2`', '✅ longest']]) +
          TIP('`longest prefix match`: the longest mask is used.')],
        bad: ['The downside', P('With many routers you type many routes, and nothing reroutes when a link fails. That is where `dynamic routing` comes in.') +
          DRILL('On `Branch`, write a route to `1.2.3.0/24` through `HQ`.', '`ip route 1.2.3.0 255.255.255.0 192.168.12.1`')],
      },
      cards: [['Static route command?', 'ip route network mask next-hop'], ['Default route?', 'ip route 0.0.0.0 0.0.0.0 next-hop'], ['S in the table?', 'static'], ['Longest prefix match?', 'the most specific mask wins']],
      quiz: [['A router finds no matching route. It will?', ['drop the packet', 'flood it', 'send to all neighbors'], 'Unlike a switch.'], ['10.1.1.5 matches a /8 and a /24. Which is used?', ['/24', '/8', 'both'], '']],
    },
    'h-03': {
      title: 'Lesson 56: Floating Static Route',
      secs: {
        idea: ['The idea', P('A `static route` has `AD` `1`, so it beats every routing protocol. To keep it as a **backup** only, raise its `AD`. This is a `floating static route`.') +
          T([['Path', 'Through', 'AD'], ['Primary (`RIP`)', '`R2`', '120'], ['Backup (static)', '`R3`', '121']])],
        cfg: ['Configuration', CODE('R1(config)# ip route 192.168.23.0 255.255.255.0 192.168.13.3 121') + P('The last number is the `AD`.')],
        see: ['In the routing table', CODE('! primary is up\nR 192.168.23.0/24 [120/1] via 192.168.12.2\n\n! primary failed\nS 192.168.23.0/24 [121/0] via 192.168.13.3') +
          TIP('While the primary exists, the backup stays **hidden** from `show ip route`. It leaves again when the primary returns.')],
        ex: ['Exercise', DRILL('The primary is `OSPF`. Write a backup to `10.5.0.0/16` through `10.0.0.9`.', 'Any `AD` above `110`, for example: `ip route 10.5.0.0 255.255.0.0 10.0.0.9 111`')],
      },
      cards: [['Floating static?', 'a backup static route with a high AD'], ['Backup AD for RIP?', 'above 120'], ['Backup AD for OSPF?', 'above 110']],
      quiz: [['Static with AD 1 and RIP for the same network?', ['static wins', 'RIP wins', 'both'], ''], ['Primary is EIGRP. Backup AD?', ['95', '1', '80'], 'Higher than 90.']],
    },
    'h-04': {
      title: 'Lesson 57: A Packet, Step by Step',
      secs: {
        top: ['The network', topo + P('`routing` here means **forwarding** a packet from interface to interface, not learning routes.')],
        h1: ['H1', OL(['Is the destination local? No, so use gateway `192.168.1.254`.', 'Find the gateway MAC in the `ARP table` (`arp -a`), or send an `ARP request`.', 'Send the frame.'])],
        r1: ['R1', OL(['Check the `FCS`. Wrong? Drop.', 'Is the destination MAC mine (or a broadcast or multicast I listen to)?', 'Remove the frame and discard it.', 'Check the `header checksum`.', 'Look up the `routing table`: `192.168.2.0/24 via 192.168.12.2`.', 'Look up `192.168.12.2` to find the exit port (`recursive lookup`).', 'Lower `TTL` by one and recalculate the checksum.', '`ARP` for `192.168.12.2`, build a **new frame** and send.'])],
        r2: ['R2 and H2', P('`R2` does the same, but the network is `connected`, so it uses `ARP` for `H2` itself. `H2` sees its own MAC and IP, then reads the `protocol field` (TCP or UDP).')],
        table: ['What changes', T([['', 'Source and destination `MAC`', 'Source and destination `IP`', '`TTL`'], ['each hop', '**change**', 'stay the same', 'minus 1']]) +
          TIP('A famous exam question. (IP addresses do change when `NAT` is used.)') +
          DRILL('Frame from `R1` to `R2`: which MAC and IP addresses?', 'MAC: from `R1` (port facing `R2`) to `R2`. IP: from `192.168.1.1` to `192.168.2.2`.')],
        codes: ['Table codes', T([['Code', 'Meaning'], ['`C`', 'connected network'], ['`L`', 'the router own address `/32`'], ['`S`', 'static'], ['`O` / `D` / `R`', 'OSPF / EIGRP / RIP']])],
      },
      cards: [['Changes every hop?', 'MAC and TTL'], ['Stays the same end to end?', 'source and destination IP'], ['L in the table?', 'local /32'], ['Recursive lookup?', 'finding a route to the next hop']],
      quiz: [['The FCS is wrong. What happens?', ['the frame is dropped', 'the router repairs it', 'it asks for a resend'], 'Ethernet does not repair.'], ['TTL is 128 at the host. After R1 and R2?', ['126', '128', '127'], '']],
    },
    'h-05': {
      title: 'Lesson 58: Router on a Stick',
      secs: {
        idea: ['The idea', P('Each `VLAN` is its own network and needs a router between them. Instead of one port per VLAN: **one `trunk` cable**, with `sub-interfaces` on the router.') +
          FIG(flow(['VLAN 10 and 20', 'SW1', 'trunk (802.1Q)', 'R1 fa0/0.10 and .20']), '')],
        sw: ['The switch', CODE('SW1(config)# interface fa0/3\nSW1(config-if)# switchport trunk encapsulation dot1q\nSW1(config-if)# switchport mode trunk\nSW1(config-if)# switchport trunk allowed vlan 10,20') +
          P('The `encapsulation` line is only needed on switches that also support `ISL`.')],
        r: ['The router', CODE('R1(config)# interface fa0/0\nR1(config-if)# no shutdown\nR1(config)# interface fa0/0.10\nR1(config-subif)# encapsulation dot1Q 10\nR1(config-subif)# ip address 192.168.10.254 255.255.255.0\nR1(config)# interface fa0/0.20\nR1(config-subif)# encapsulation dot1Q 20\nR1(config-subif)# ip address 192.168.20.254 255.255.255.0') +
          L(['`encapsulation dot1Q 10` is what ties the sub-interface to the VLAN. The `.10` is only a name.', 'Hosts in each VLAN use that sub-interface IP as their gateway.', 'Do not forget `no shutdown` on the physical port.'])],
        pro: ['Pros and cons', T([['Pro', 'Con'], ['cheap: any L2 switch works', 'the router is a `single point of failure`, and traffic goes up and down one cable']]) +
          DRILL('Add `VLAN 30` with network `192.168.30.0/24`.', '`interface fa0/0.30`, `encapsulation dot1Q 30`, `ip address 192.168.30.254 255.255.255.0`, and on the switch `switchport trunk allowed vlan add 30`.')],
      },
      cards: [['Router on a stick?', 'one trunk cable and sub-interfaces'], ['Command that binds the VLAN?', 'encapsulation dot1Q'], ['Host gateway?', 'the sub-interface IP']],
      quiz: [['The switch to router link is?', ['trunk', 'access', 'routed'], ''], ['You forgot encapsulation. Result?', ['the router does not know the VLAN', 'it works fine', 'the switch shuts down'], '']],
    },
    'h-06': {
      title: 'Lesson 59: InterVLAN Routing',
      secs: {
        opts: ['3 ways', T([['Method', 'Device', 'When'], ['`Router on a stick`', 'router + L2 switch', 'small network'], ['`SVI`', '`multilayer switch`', 'several ports in the VLAN'], ['`Routed port`', '`multilayer switch`', 'one port for that network']])],
        svi: ['SVI', CODE('SW1(config)# ip routing\nSW1(config)# interface vlan 10\nSW1(config-if)# ip address 192.168.10.254 255.255.255.0\nSW1(config-if)# no shutdown\nSW1(config)# interface vlan 20\nSW1(config-if)# ip address 192.168.20.254 255.255.255.0\nSW1(config-if)# no shutdown') +
          TIP('Without `ip routing` the switch builds no routing table.')],
        up: ['When an SVI is up/up', OL(['The VLAN exists and is active.', 'At least one access or trunk port carries the VLAN, is up and `forwarding`.']) +
          P('`switchport autostate exclude` on a port stops it affecting the SVI state.')],
        routed: ['Routed port', CODE('SW3(config)# interface fa0/16\nSW3(config-if)# no switchport\nSW3(config-if)# ip address 192.168.10.254 255.255.255.0') +
          L(['It belongs to no VLAN.', 'It does not support `sub-interfaces` like a router does.'])],
        rp: ['Routing protocols', P('A `multilayer switch` can run `OSPF` and `EIGRP` over an `SVI` or a `routed port`.')],
        ex: ['Exercise', DRILL('The VLAN 10 SVI is `up/down`. Why?', 'No working port in VLAN 10 (or the VLAN does not exist). Check with `show vlan brief`.')],
      },
      cards: [['SVI?', 'a virtual interface for a VLAN'], ['Command that enables routing?', 'ip routing'], ['Make a port Layer 3?', 'no switchport']],
      quiz: [['SVI is up/down. Most likely?', ['no active port in the VLAN', 'wrong IP', 'console cable'], ''], ['Does a switch routed port support sub-interfaces?', ['No', 'Yes', 'only in access mode'], '']],
    },
    'h-07': {
      title: 'Lesson 60: Traceroute',
      secs: {
        why: ['Why', P('`ping` tells you something is wrong. `traceroute` tells you **where**: every router on the path.')],
        ttl: ['The trick: TTL', P('Each router lowers `TTL` by one. At 0 it drops the packet and replies `TTL exceeded`.') +
          T([['Probe', 'Who replies', 'Reply'], ['`TTL=1`', '`R1`', '`TTL exceeded`'], ['`TTL=2`', '`R2`', '`TTL exceeded`'], ['`TTL=3`', '`R3`', '`TTL exceeded`'], ['`TTL=4`', 'destination', 'arrived']]) +
          P('Each value is sent 3 times to average the delay.')],
        os: ['By system', T([['System', 'Command', 'Sends'], ['Windows', '`tracert`', '`ICMP`'], ['Linux', '`traceroute`', '`UDP` (from port 33434)'], ['Cisco IOS', '`traceroute`', '`UDP`']]) +
          CODE('R1# traceroute 192.168.3.1 probe 1\n  1 192.168.12.2 0 msec\n  2 192.168.23.3 4 msec\n  3 192.168.3.1 0 msec') +
          P('Slow on Cisco because of DNS lookups: `no ip domain-lookup`. Cancel with `Ctrl+Shift+6`.')],
        read: ['Reading the output', T([['You see', 'Meaning'], ['`* * *`', 'no reply: no route, or a firewall or ACL'], ['`!H`', '`host unreachable`: that router does not know the destination']])],
        back: ['The return path', P('It can fail because routers do not know how to answer **your source**.') +
          CODE('R1# traceroute 192.168.3.1 source loopback 0') +
          DRILL('The trace stops after `R2`. Where do you look?', 'At `R3` and beyond: does it have a route to the destination and back to the source?')],
      },
      cards: [['Traceroute relies on?', 'TTL'], ['Windows sends?', 'ICMP'], ['Cisco sends?', 'UDP'], ['!H?', 'unreachable']],
      quiz: [['TTL of the first probe?', ['1', '255', '30'], ''], ['The Windows command?', ['tracert', 'traceroute', 'trace'], '']],
    },
    'h-08': {
      title: 'Lesson 61: Administrative Distance',
      secs: {
        q: ['The question', P('`OSPF` and `EIGRP` offer two paths to the **same network**. Which do we trust? The lower `AD`.')],
        tbl: ['The table (memorize it)', T([['Source', 'AD'], ['`Connected`', '0'], ['`Static`', '1'], ['`EIGRP`', '90'], ['`OSPF`', '110'], ['`RIP`', '120']]) + TIP('**Lower wins.**')],
        br: ['The brackets', CODE('R 2.2.2.0 [120/1] via 192.168.12.2\nS 3.3.3.0 [1/0]   via 192.168.13.3') + P('`[AD/metric]`. In `RIP` the metric is the `hop count`.')],
        order: ['Order of the decision', OL(['**Longest prefix** when forwarding a packet.', 'Same network and mask: **lowest AD**.', 'Same protocol: **lowest metric**.']) +
          DRILL('`10.0.0.0/24` from `RIP` and `10.0.0.0/16` from `EIGRP`. Destination `10.0.0.5`?', 'The `RIP` route, because `/24` is longer. AD only compares the same prefix.')],
      },
      cards: [['AD of connected?', '0'], ['AD of static?', '1'], ['AD of EIGRP / OSPF / RIP?', '90 / 110 / 120'], ['[120/1]?', 'AD / metric']],
      quiz: [['OSPF and EIGRP for the same network?', ['EIGRP', 'OSPF', 'both'], ''], ['Lowest AD after connected?', ['static', 'EIGRP', 'OSPF'], '']],
    },
    'h-09': {
      title: 'Lesson 62: Route Summarization, Pros and Cons',
      secs: {
        what: ['The idea', P('One line stands for many networks. Also called `aggregation` or `supernetting`. The math is in lesson 52.') +
          CODE('R1(config)# interface g0/1\nR1(config-if)# ip summary-address rip 172.16.0.0 255.255.0.0\n\nR2# show ip route rip\nR 172.16.0.0/16 [120/1] via 192.168.12.1')],
        good: ['Advantages', L(['Less `memory`: a smaller table.', 'Less `bandwidth` and `CPU`.', '**Stability**: if one network fails, the summary stays and no updates are sent.', 'The summary is removed only when **all** networks under it fail.'])],
        bad1: ['Downside 1: traffic for missing networks', P('`172.16.4.4` is inside the `/16` but does not exist. `R2` sends it to `R1`, and `R1` drops it.') +
          CODE('R2# ping 172.16.4.4\nU.U.U    ! U = unreachable')],
        bad2: ['Downside 2: sub-optimal routing', T([['`R2` has', 'Through'], ['`172.16.0.0/16` (summary)', '`R1` directly'], ['`172.16.1.0/24` (detailed)', '`R3` then `R1`']]) +
          P('It picks `R3` because `/24` is more specific, even though the path is longer.') +
          DRILL('A summary covers 4 networks and one fails. Will neighbors know?', 'No. The summary stays while one network is up.')],
      },
      cards: [['Another name for summarization?', 'supernetting'], ['U in ping?', 'unreachable'], ['When does a summary disappear?', 'when all networks under it fail']],
      quiz: [['Which is NOT a benefit of summarization?', ['traffic encryption', 'smaller table', 'stability'], ''], ['Summary /16 and detailed /24 match. Which is used?', ['the detailed /24', 'the summary', 'the older one'], '']],
    },
    'exam-10': {
      title: 'Exam 10: Routing',
      q: `
Destination is outside the network: the host sends ARP for | default gateway | the destination | DNS
The correct static route command | ip route 10.2.0.0 255.255.0.0 10.1.1.2 | route ip 10.2.0.0 10.1.1.2 | ip route 10.1.1.2 10.2.0.0
Default route | 0.0.0.0 0.0.0.0 | 255.255.255.255 0.0.0.0 | 0.0.0.0 255.255.255.255
A router with no route to the destination will | drop | flood | ARP for the destination
The most specific route has the | longest prefix | oldest age | lowest IP
AD of static | 1 | 0 | 90
AD of OSPF | 110 | 90 | 120
AD of EIGRP | 90 | 110 | 1
Floating static backup for OSPF | AD 115 | AD 1 | AD 100
Changes at every hop | MAC addresses | destination IP | source IP
A router decrements | TTL | FCS | port number
L route | /32 for the router address | connected network | LDP route
Router on a stick needs a | trunk | access port | routed port on the switch
Sub-interface command | encapsulation dot1Q 10 | switchport access vlan 10 | vlan 10 native
Enable routing on an L3 switch | ip routing | no switchport | router on
Routed port | no switchport | switchport mode trunk | interface vlan
An SVI is up when it has | a working port in the VLAN | a serial cable | a default route
Traceroute uses | TTL | TOS | checksum
tracert on Windows sends | ICMP | UDP | TCP
A downside of summarization | sub-optimal routing | bigger table | more bandwidth`,
      task: 'R1 and R2 connect over 192.168.12.0/24 (R1 = .1, R2 = .2). Behind R1 is 192.168.1.0/24 and behind R2 is 192.168.2.0/24. Write the static routes on both routers. Then, on R1, add a backup route to 192.168.2.0/24 through 192.168.13.3 that is used only if the primary fails.',
      answer: 'On R1: ip route 192.168.2.0 255.255.255.0 192.168.12.2. On R2: ip route 192.168.1.0 255.255.255.0 192.168.12.1. Backup on R1: ip route 192.168.2.0 255.255.255.0 192.168.13.3 2 (any AD above 1, since the primary is static).',
    },
  };
};
