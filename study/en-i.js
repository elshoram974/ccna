// English text for content-i.js (OSPF). Keyed by page id and section id.
module.exports = ({ P, TIP, L, OL, T, FIG, flow, CODE }) => {
  const DRILL = (question, answer) => P(`✏️ **Try it:** ${question}`) + `<details><summary>Answer</summary>${P(answer)}</details>`;

  return {
    'i-01': {
      title: 'Lesson 63: Introduction to OSPF',
      secs: {
        what: ['What is OSPF', P('`OSPF` (`Open Shortest Path First`) is a `link-state` protocol. Every router draws a **complete map** of the network, then calculates the shortest path to every destination, just like a GPS.') +
          T([['', 'RIP (distance vector)', 'OSPF (link-state)'], ['A router knows', 'only its neighbors', 'the whole map'], ['Calculation', 'light', 'heavier on the CPU'], ['Loops', 'possible', 'very hard'], ['AD', '120', '110']])],
        lsa: ['LSA and LSDB', P('Each router sends information about its links, called an `LSA` (`Link-State Advertisement`). Every router collects all the LSAs in a database called the `LSDB`. When the LSDB is identical everywhere, each router runs the `SPF` algorithm and puts the **best** path in its routing table.') +
          FIG(flow(['Routers become neighbors (Hello)', 'LSAs are exchanged', 'each router builds the LSDB', 'SPF finds the shortest path', 'routing table']), 'OSPF steps')],
        area: ['Areas', P('A big network is split into `areas` so the LSDB stays small. `area 0` is the **backbone**, and every other area must connect to it.') +
          L(['`ABR`: a router between an area and area 0.', '`ASBR`: a router that connects OSPF to another network (like the Internet).', 'Any trip from area 1 to area 2 must pass through area 0.'])],
        cost: ['Cost and load balancing', P('The OSPF metric is called `cost`:') + CODE('cost = reference bandwidth / interface bandwidth\ndefault reference bandwidth = 100 Mbps') +
          P('The path with the lowest total cost wins. If two paths have the same cost the router uses both (`load balancing`), up to 4 by default.') +
          TIP('OSPF supports authentication: `clear text` or `MD5`.')],
      },
      cards: [['What type is OSPF?', 'link-state'], ['Its AD?', '110'], ['Its metric?', 'cost'], ['area 0?', 'the backbone'], ['ABR?', 'a router between areas'], ['LSDB?', 'the database of all LSAs']],
      quiz: [['What does OSPF use to find the path?', ['SPF', 'Hop count', 'Bellman-Ford'], 'Each router has the full map and runs SPF.'], ['Every area must connect to?', ['area 0', 'area 1', 'the ISP'], 'The backbone is the meeting point.'], ['Two paths with the same cost?', ['load balancing', 'the router drops one', 'an error'], 'Both go into the table.']],
    },
    'i-02': {
      title: 'Lesson 64: Basic OSPF Configuration',
      secs: {
        cmd: ['The commands', P('Two steps: enter the process, then say which networks take part.') +
          CODE('R2(config)# router ospf 1\nR2(config-router)# network 192.168.23.0 0.0.0.255 area 0') +
          T([['Part', 'Meaning'], ['`ospf 1`', 'the process number. Local only, no need to match the neighbors.'], ['`192.168.23.0`', 'the network'], ['`0.0.0.255`', 'the `wildcard mask` (the reverse of a subnet mask)'], ['`area 0`', 'the area number']]) +
          TIP('`network` does two things: it turns OSPF on for any interface inside that range, and it advertises the network.')],
        verify: ['Verifying', CODE('R3# show ip ospf neighbor\nNeighbor ID  Pri  State     Dead Time  Address        Interface\n192.168.23.2   1  FULL/BDR  00:00:36   192.168.23.2   Fa0/0\n\nR2# show ip route ospf\nO  192.168.13.0/24 [110/2] via 192.168.23.3, Fa1/0') +
          P('`FULL` means the routers finished exchanging information. `O` means learned from OSPF, `110` is the AD and `2` is the cost.') +
          L(['`show ip ospf neighbor`', '`show ip protocols`', '`show ip ospf interface`'])],
        cost: ['How the cost is calculated', P('`FastEthernet` has a cost of `1`, `Ethernet` has `10`. The router adds up the cost of every interface on the path.') +
          T([['Path', 'Calculation', 'Total'], ['R2 via R3', '1 + 1', '2'], ['R2 via R1', '10 + 1', '11']]) +
          P('To change the path without shutting a link:') + CODE('R2(config)# interface fa1/0\nR2(config-if)# ip ospf cost 50')],
        lab: ['Exercise', DRILL('A router has `10.1.1.0/24` on `Gi0/0` and wants to advertise it in area 0. Write the command.', '`router ospf 1`, then `network 10.1.1.0 0.0.0.255 area 0`.')],
      },
      cards: [['Command to start OSPF?', 'router ospf <id>'], ['Wildcard for /24?', '0.0.0.255'], ['The state you want?', 'FULL'], ['Change the cost?', 'ip ospf cost'], ['OSPF code in the table?', 'O']],
      quiz: [['Must the process id match the neighbors?', ['No', 'Yes', 'Only in area 0'], 'It is a local number.'], ['network 10.0.0.0 0.0.0.255 uses a?', ['wildcard', 'subnet mask', 'AD'], '0.0.0.255 is the reverse of 255.255.255.0.'], ['The AD of OSPF?', ['110', '90', '120'], 'That is where O [110/cost] comes from.']],
    },
    'i-03': {
      title: 'Lesson 65: The OSPF Router ID',
      secs: {
        what: ['The Router ID', P('Every OSPF router needs a unique `router ID`, written like an IPv4 address. It identifies the router in the `LSA`s and in `show ip ospf neighbor`.')],
        order: ['How the router picks it', OL(['The `router-id` you typed by hand.', 'The highest IP on any active `loopback`.', 'The highest IP on any active physical interface.']) +
          TIP('A loopback beats every physical interface even if its IP is smaller, because a loopback never goes down.')],
        cfg: ['Configuration', CODE('R3(config)# router ospf 1\nR3(config-router)# router-id 3.3.3.3\n\nR3# clear ip ospf process\nReset ALL OSPF processes? [no]: yes\n\nR3# show ip protocols') +
          P('A new ID only takes effect after `clear ip ospf process` or a reload.')],
        dup: ['If it repeats', P('Two routers with the same router ID will not become proper neighbors and the routes break. It is a common cause of trouble, so make sure each ID is unique.') +
          DRILL('A router has `Gi0/0 = 10.1.1.1`, `Loopback0 = 1.1.1.1` and `Gi0/1 = 192.168.1.1`. What is the router ID?', '`1.1.1.1`. The loopback wins even though it is smaller.')],
      },
      cards: [['Order for picking the ID?', 'manual, loopback, interface'], ['To apply a new ID?', 'clear ip ospf process'], ['What does the ID look like?', 'like an IPv4 address'], ['Duplicate ID?', 'adjacency problems']],
      quiz: [['Loopback 1.1.1.1 and interface 192.168.1.1: the ID?', ['1.1.1.1', '192.168.1.1', 'none'], 'The loopback comes before interfaces.'], ['Highest priority for the ID?', ['the manual router-id', 'the loopback', 'the highest interface'], 'What you typed wins.'], ['After changing the ID?', ['clear ip ospf process', 'nothing', 'shutdown'], 'So it takes effect.']],
    },
    'i-04': {
      title: 'Lesson 66: Hello and Dead Interval',
      secs: {
        hello: ['The Hello', P('Every OSPF router sends a `Hello` regularly to the multicast address `224.0.0.5` to say: I am here. The `Dead interval` is how long the router waits without a Hello before it decides the neighbor is gone.') +
          T([['Network type', 'Hello', 'Dead'], ['Ethernet / point-to-point', '10 seconds', '40 seconds'], ['NBMA (like Frame Relay)', '30 seconds', '120 seconds']]) +
          TIP('The Dead interval is **4 times** the Hello by default.')],
        match: ['They must match', P('Two routers will not become neighbors if their `hello` or `dead` values differ. The timers are set on the interface:') +
          CODE('R2(config-if)# ip ospf hello-interval 5\nR2(config-if)# ip ospf dead-interval 15\n\nR2# show ip ospf interface fa1/0')],
        why: ['Why change them', P('To detect failures faster: a short Hello means a dead neighbor is noticed sooner. The price is more traffic and more CPU load.') +
          DRILL('R1 has hello 10 and dead 40, R2 has hello 5 and dead 15. Will they become neighbors?', 'No. The timers must match on both ends.')],
      },
      cards: [['Default Hello?', '10 seconds'], ['Default Dead?', '40 seconds'], ['OSPF multicast?', '224.0.0.5'], ['Different timers?', 'no neighbor']],
      quiz: [['The default Dead interval?', ['4x the Hello', '2x the Hello', 'same as the Hello'], '10 x 4 = 40.'], ['Different hello between two routers?', ['no adjacency', 'works normally', 'works but no routes'], 'They must match.'], ['The Hello goes to?', ['224.0.0.5', '224.0.0.6', '255.255.255.255'], 'All OSPF routers.']],
    },
    'i-05': {
      title: 'Lesson 67: OSPF Packets and Neighbors',
      secs: {
        types: ['Five packet types', T([['Type', 'Name', 'What it does'], ['1', '`Hello`', 'finds neighbors and keeps them'], ['2', '`DBD`', 'a summary of the LSDB'], ['3', '`LSR`', 'asks for a missing LSA'], ['4', '`LSU`', 'sends the full LSAs'], ['5', '`LSAck`', 'confirms receipt']])],
        states: ['Neighbor states', FIG(flow(['Down', 'Init: a Hello arrived from it', '2-Way: I saw myself in its Hello', 'ExStart: decide who is Master', 'Exchange: swap DBDs', 'Loading: LSR and LSU', 'Full: LSDBs are identical']), '') +
          TIP('On Ethernet, DROther routers stay in `2-Way` with each other, and that is **normal**.')],
        must: ['What must match in the Hello', L(['the `area ID`', 'the `hello` and `dead` timers', 'the `subnet` and `mask`', 'the `authentication`', 'the `router ID` must be different', 'the area type (stub flag)'])],
        stuck: ['If it hangs', T([['State', 'Usual cause'], ['`Init`', 'it hears me but I do not hear it: an ACL or filter'], ['`ExStart`/`Exchange`', 'a different `MTU`'], ['`2-Way` on point-to-point', 'a network type problem']])],
      },
      cards: [['OSPF packets?', 'Hello, DBD, LSR, LSU, LSAck'], ['The final state?', 'Full'], ['Init means?', 'I got a Hello only'], ['Different MTU?', 'hangs in ExStart']],
      quiz: [['Which packet carries the full LSAs?', ['LSU', 'LSR', 'DBD'], 'The LSU carries the details.'], ['2-Way between DROthers?', ['normal', 'a fault', 'needs a reboot'], 'Full is only with the DR and BDR.'], ['Stuck in ExStart, first suspect?', ['MTU', 'the hello', 'the AD'], 'A wrong MTU breaks the DBD exchange.']],
    },
    'i-06': {
      title: 'Lesson 68: DR and BDR Election',
      secs: {
        why: ['Why a DR', P('On an Ethernet segment with 8 routers, if every router formed an adjacency with every other one it would be crowded. The fix: one router is the `DR` (`Designated Router`), it receives from everyone and distributes, and another is the `BDR` as backup. The rest are `DROther` and go `Full` with those two only.') +
          P('Multicast: `224.0.0.6` talks to the DR and BDR, `224.0.0.5` talks to everyone.')],
        elect: ['The election', OL(['The highest `priority` on the interface (default `1`).', 'If tied: the highest `router ID`.']) +
          P('A priority of `0` means the router **does not take part** in the election at all.') +
          CODE('R1(config-if)# ip ospf priority 100\n\nR1# show ip ospf neighbor\n2.2.2.2  1  FULL/DR   ...\n3.3.3.3  1  FULL/BDR  ...')],
        nopre: ['No preempt', TIP('The DR does **not** change if a router with a higher priority shows up after the election. A change happens when the DR fails, or when you run `clear ip ospf process`.') +
          P('Also, the election only happens on `multi-access` networks like Ethernet. On `point-to-point` there is no DR.')],
        lab: ['Exercise', DRILL('R1 has priority 1 and ID `1.1.1.1`, R2 has priority 1 and ID `2.2.2.2`, R3 has priority 0. Who is DR and who is BDR?', 'R2 is the DR (highest ID), R1 is the BDR. R3 does not take part.')],
      },
      cards: [['How is the DR chosen?', 'highest priority, then router ID'], ['Priority 0?', 'leaves the election'], ['DR multicast?', '224.0.0.6'], ['Preempt?', 'no']],
      quiz: [['The default priority?', ['1', '0', '100'], 'And at zero the router does not take part.'], ['A router with a higher priority arrives after the election?', ['the old DR stays', 'it becomes DR at once', 'the network goes down'], 'There is no preemption.'], ['The election happens on?', ['Ethernet', 'point-to-point', 'loopback'], 'multi-access only.']],
    },
    'i-07': {
      title: 'Lesson 69: Passive Interface',
      secs: {
        why: ['The problem', P('An interface facing a LAN has only PCs, no routers. If OSPF sends Hellos on it, bandwidth is wasted, and it is a **security hole** because someone could plug in a router and become a neighbor.')],
        cmd: ['The fix', CODE('R1(config)# router ospf 1\nR1(config-router)# passive-interface gigabitEthernet 0/0') +
          P('That interface is still **advertised** in OSPF (the others can see the LAN), but it neither sends nor receives Hellos, so no neighbors form on it.')],
        default: ['The safer way', CODE('R1(config-router)# passive-interface default\nR1(config-router)# no passive-interface gigabitEthernet 0/1') +
          P('Everything is passive, and you open only the interfaces that face another router.') +
          TIP('If you forget to open the uplink, the neighbor disappears and everything goes down.')],
        lab: ['Exercise', DRILL('Why does passive-interface stop neighbors but the LAN is still reachable?', 'It only stops the Hellos. The network itself is still advertised by the `network` command.')],
      },
      cards: [['What does passive-interface do?', 'stops Hellos on the interface'], ['Is the network still advertised?', 'yes'], ['Make everything passive?', 'passive-interface default'], ['Open an interface?', 'no passive-interface']],
      quiz: [['Passive stops?', ['the Hello', 'advertising the network', 'the routing table'], 'The network stays advertised.'], ['A LAN with only PCs: the best choice?', ['passive', 'hello 1', 'priority 255'], 'There are no neighbors there.'], ['Passive set on the uplink by mistake?', ['the neighbor drops', 'no change', 'the cost goes up'], 'No Hello means no adjacency.']],
    },
    'i-08': {
      title: 'Lesson 70: The Reference Bandwidth',
      secs: {
        prob: ['The problem', P('The cost is `100 Mbps / interface speed`. So `FastEthernet` = 1. But `GigabitEthernet` and `10G` also give 1 (the lowest value is 1), so the router cannot tell them apart.') +
          T([['Speed', 'Cost (100M ref)', 'Cost (10000M ref)'], ['10 Mbps', '10', '1000'], ['100 Mbps', '1', '100'], ['1 Gbps', '1', '10'], ['10 Gbps', '1', '1']])],
        fix: ['The fix', CODE('R1(config)# router ospf 1\nR1(config-router)# auto-cost reference-bandwidth 10000') +
          P('The value is in Mbps. It must match on **every** router, or the calculations will clash.')],
        other: ['Changing the cost without touching the reference', L(['`ip ospf cost 50` on the interface: sets the value directly.', '`bandwidth 1000` (Kbps) on the interface: changes the calculation, not the real speed.']) +
          DRILL('Reference 10000 and a 1 Gbps interface. The cost?', '10000 / 1000 = 10.')],
      },
      cards: [['The default reference?', '100 Mbps'], ['Command to change it?', 'auto-cost reference-bandwidth'], ['Gigabit by default?', 'cost 1'], ['Must it match?', 'on every router']],
      quiz: [['Gigabit and FastEthernet with the default reference?', ['cost 1 for both', 'Gig is lower', 'Fast is lower'], 'The minimum is 1.'], ['reference-bandwidth is written in?', ['Mbps', 'Kbps', 'Gbps'], 'For example 10000.'], ['A different reference between routers?', ['clashing calculations', 'no problem', 'the neighbor drops'], 'Set it the same everywhere.']],
    },
    'i-09': {
      title: 'Lesson 71: The Default Route in OSPF',
      secs: {
        why: ['The idea', P('The router connected to the Internet (`ISP`) has a default route. Instead of typing it on every router, let OSPF distribute it.') +
          FIG(flow(['the Internet router (ASBR) has a static default', 'it advertises it in OSPF', 'the other routers learn it']), '')],
        cfg: ['Configuration', CODE('R2(config)# ip route 0.0.0.0 0.0.0.0 203.0.113.1\nR2(config)# router ospf 1\nR2(config-router)# default-information originate') +
          P('If you have no default route at all, add `always` so it is advertised anyway:') + CODE('R2(config-router)# default-information originate always')],
        see: ['How it looks', CODE('R1# show ip route ospf\nO*E2  0.0.0.0/0 [110/1] via 192.168.13.3') +
          T([['Part', 'Meaning'], ['`O`', 'learned from OSPF'], ['`*`', 'candidate default'], ['`E2`', '`external type 2`: it comes from outside OSPF']])],
        lab: ['Exercise', DRILL('A router has no default route but wants to advertise one. What changes in the command?', 'Add `always`: `default-information originate always`.')],
      },
      cards: [['Command to advertise the default?', 'default-information originate'], ['If I have no default?', 'always'], ['The code?', 'O*E2'], ['E2?', 'external type 2']],
      quiz: [['What makes OSPF advertise a default?', ['default-information originate', 'passive-interface', 'network 0.0.0.0'], 'That is the command.'], ['Without a local default route?', ['you need always', 'no problem', 'it will not work'], 'always forces it.'], ['O*E2 means?', ['an external default', 'a route inside the area', 'a static'], 'It comes from outside OSPF.']],
    },
    'i-10': {
      title: 'Lesson 72: OSPF Multi-Area',
      secs: {
        why: ['Why areas', P('In a big network each router holds a huge LSDB and every change triggers SPF everywhere. With areas, each router knows the details of its own area only, plus a summary of the rest.') +
          FIG(flow(['Area 1', 'ABR', 'Area 0 (backbone)', 'ABR', 'Area 2']), 'All areas must pass through area 0')],
        roles: ['The roles', T([['Router', 'What it is'], ['`Internal`', 'all interfaces in one area'], ['`Backbone`', 'has an interface in area 0'], ['`ABR`', 'interfaces in more than one area'], ['`ASBR`', 'connects OSPF to an external network']])],
        cfg: ['Configuration', CODE('R1(config)# router ospf 1\nR1(config-router)# network 192.168.12.0 0.0.0.255 area 0\nR1(config-router)# network 192.168.13.0 0.0.0.255 area 1') +
          P('The first `network` is for area 0, the second for area 1. So this router is an `ABR`.') +
          CODE('R3# show ip route ospf\nO IA  192.168.12.0/24 [110/2] via ...') +
          P('`O IA` means `inter-area`: a route from another area.')],
        lsa: ['LSA types for the CCNA', T([['Type', 'Made by', 'What it does'], ['1', 'every router', 'describes its links inside the area'], ['2', 'the DR', 'describes the multi-access segment'], ['3', 'the ABR', 'summarizes the area routes for other areas'], ['5', 'the ASBR', 'routes from outside OSPF']])],
      },
      cards: [['area 0?', 'the backbone'], ['ABR?', 'connects areas'], ['O IA?', 'a route from another area'], ['LSA 3?', 'a summary from the ABR']],
      quiz: [['Area 1 talking to area 2?', ['through area 0', 'directly', 'through the ISP'], 'Everything passes the backbone.'], ['The ABR is?', ['a router in more than one area', 'a router with a DR', 'a router without an area'], 'It is the border between areas.'], ['IA in the table?', ['inter-area', 'internal area', 'IPv4 area'], 'A route from another area.']],
    },
    'i-11': {
      title: 'Lesson 73: Troubleshooting OSPF Neighbors',
      secs: {
        tools: ['Where to start', CODE('show ip ospf neighbor\nshow ip ospf interface brief\nshow ip protocols\nshow ip ospf interface gi0/0') +
          P('If the neighbor does not show up at all, the problem is before `Init`. If it shows up but is not `Full`, look at the state it is stuck in.')],
        checklist: ['The ready checklist', T([['Check', 'Expect'], ['the IP and subnet mask on both ends', 'the same network'], ['the `area` on the interface', 'the same number'], ['the `hello` and `dead`', 'matching'], ['the `authentication`', 'same type and key'], ['the `router ID`', 'unique'], ['the `passive-interface`', 'not on this link'], ['the `ACL`', 'not blocking Hello (`224.0.0.5`)'], ['the `MTU`', 'matching'], ['the network type', 'matching']])],
        debug: ['Tracing with debug', CODE('R1# debug ip ospf adj\nR1# debug ip ospf hello\nR1# undebug all') +
          P('The debug tells you the exact reason: `mismatched hello parameters`, `mismatched area` or `mismatch in authentication`.') +
          TIP('Turn the debug off when you are done: it loads the router.')],
        lab: ['Exercise', DRILL('R1 and R2 share a link and the state is `Init` on R1 only. What do you suspect?', 'R1 hears the Hello from R2, but R2 does not hear R1. Usually an ACL or a one-way problem.')],
      },
      cards: [['The neighbor command?', 'show ip ospf neighbor'], ['mismatched area?', 'different areas'], ['Stuck in ExStart?', 'MTU'], ['The debug command?', 'debug ip ospf adj']],
      quiz: [['First command when no neighbor shows up?', ['show ip ospf neighbor', 'reload', 'shutdown'], 'Check the state.'], ['Init that will not move?', ['the neighbor does not hear me', 'the MTU', 'the cost'], 'The Hello goes in one direction only.'], ['A duplicate ID?', ['a broken adjacency', 'no problem', 'the cost goes up'], 'Every router ID must be unique.']],
    },
  };
};
